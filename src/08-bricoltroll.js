/** *****************************************************************************
 *  Bricol'Troll: fetch the configured tactical systems' troll data into the
 *  shared view row model and render the inline troll info from canonical fields.
 *******************************************************************************/

const BRICOL_URL = location.protocol === 'https:' ? 'https://it.mh.raistlin.fr/' : 'http://trolls.ratibus.net/';

/** Configured sources with the fields required for a request, in option order. */
function bricolSources() {
    const sources = app.options.get('bricol', 'sources');
    if (!Array.isArray(sources)) return [];
    return sources
        .filter((source) => typeof source?.system === 'string' && source.system.trim() !== ''
            && typeof source.login === 'string' && source.login !== ''
            && typeof source.password === 'string' && source.password !== '')
        .map((source) => ({ ...source, system: source.system.trim() }));
}

function bricolUrl(source) {
    const system = encodeURIComponent(source.system);
    const login = encodeURIComponent(source.login);
    const password = encodeURIComponent(source.password);
    return `${BRICOL_URL}${system}/mz_json.php?login=${login}&password=${password}`;
}

async function bricolFetch(source) {
    const data = await app.http.getJson(bricolUrl(source));
    if (data?.error) return { source, error: String(data.error) };
    const trolls = data?.data?.trolls;
    if (!trolls || typeof trolls !== 'object') {
        return { source, error: 'réponse sans données de trolls' };
    }
    return { source, trolls };
}

function bricolInt(value) {
    const parsed = Number.parseInt(value, 10);
    return Number.isNaN(parsed) ? undefined : parsed;
}

/** Base row for a troll only Bricol'Troll knows (off-view troll). */
function bricolBase(infos) {
    return {
        nom: infos.nom ?? '',
        x: bricolInt(infos.x),
        y: bricolInt(infos.y),
        n: bricolInt(infos.n),
        guilde: infos.guilde ?? '',
        niveau: bricolInt(infos.niveau),
        race: infos.race ?? '',
    };
}

/** Store one source's payload and merge its canonical fields by timestamp. */
function bricolApplyRow(row, infos, source) {
    const sourceKey = `bt:${source.system}`;
    vueSetDetail(row, sourceKey, infos);
    vueMergeEnrich(row, {
        source: sourceKey,
        updatedAt: infos.updated_at,
        values: {
            pv: infos.pv,
            pvMax: infos.pv_max,
            pa: infos.pa,
            dla: infos.dla,
            camoufle: infos.camoufle === undefined ? undefined : Boolean(infos.camoufle),
            invisible: infos.invisible === undefined ? undefined : Boolean(infos.invisible),
        },
    });
}

function bricolApply(model, results) {
    let matched = 0;
    let added = 0;
    for (const { source, trolls } of results) {
        for (const [key, infos] of Object.entries(trolls)) {
            if (!infos || typeof infos !== 'object') continue;
            const id = bricolInt(infos.id ?? key);
            if (id === undefined) continue;
            let row = model.get(`trolls:${id}`);
            if (!row) {
                if (!source.showOffView) continue;
                row = vueUpsert(model, 'trolls', id, bricolBase(infos));
                added++;
            }
            matched++;
            bricolApplyRow(row, infos, source);
        }
    }
    return { matched, added };
}

async function bricolView(ctx) {
    const sources = bricolSources();
    if (sources.length === 0) {
        ctx.log.debug("Bricol'Troll : aucune source configurée");
        return;
    }
    if (!ctx.state.vueReady) return;
    const model = await ctx.state.vueReady;

    const settled = await Promise.allSettled(sources.map((source) => bricolFetch(source)));
    const results = [];
    settled.forEach((result, index) => {
        const source = sources[index];
        if (result.status === 'rejected') {
            ctx.log.warn(`Bricol'Troll (${source.system}) en échec`, result.reason);
            return;
        }
        if (result.value.error) {
            ctx.log.warn(`Bricol'Troll (${source.system}) : ${result.value.error}`);
            return;
        }
        results.push(result.value);
    });

    const { matched, added } = bricolApply(model, results);
    vueRenderTrolls(model);
    ctx.log.info(`Bricol'Troll : ${results.length}/${sources.length} source(s), `
        + `${matched} info(s) troll, ${added} troll(s) hors vue ajouté(s)`);
    vueExpose(model);
}

app.register({
    id: 'bricol',
    group: 'tactique',
    options: {
        sources: {
            type: 'records',
            label: "Systèmes tactiques Bricol'Troll",
            default: [],
            scope: 'troll',
            fields: {
                system: {
                    type: 'text',
                    label: 'Nom du système',
                },
                login: {
                    type: 'text',
                    label: 'Login du compte',
                },
                password: {
                    type: 'password',
                    label: 'Mot de passe du compte',
                    // v1-compatible MD5, like the other Bricol'Troll / v1 credentials.
                    hash: 'md5',
                },
                showOffView: {
                    type: 'bool',
                    label: 'Afficher les Trõlls hors vue',
                    default: false,
                },
            },
        },
    },
    handlers: [{
        id: 'bricol/vue',
        match: (page) => page.is('MH_Play/Play_vue'),
        phase: PHASE.fetch,
        order: 20,
        guards: ['troll'],
        run: bricolView,
    }],
});
