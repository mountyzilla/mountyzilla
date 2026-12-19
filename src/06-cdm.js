/** *****************************************************************************
 *  CdM: fetch monster caracs for the view rows and fill their `cdm` slot,
 *  and insert the collapsible CdM block on MonsterView.
 *******************************************************************************/

const CDM_URL = 'https://mz.mh.raistlin.fr/mz/getCaracMonstre.php';

/** Merge a CDM response into the cached one: fresh entries win, metadata goes last. */
function cdmMerge(newData, cacheData) {
    const metadata = [];
    const byId = new Map();
    for (const fiche of cacheData) {
        if ('id' in fiche) byId.set(fiche.id, fiche);
    }
    for (const fiche of newData) {
        if (!('id' in fiche)) { metadata.push(fiche); continue; }
        byId.set(fiche.id, fiche);
    }
    return [[...byId.values(), ...metadata], [...byId.keys()]];
}

/** Gowaps and hidden monsters have no CdM entry, like v1's `nivMZ_no`. */
const CDM_SKIPPED = /^[^\[]*(Gowap|Flou)/i;

/** Monster name and id from MonsterView's title, with v1's dead-monster fallback. */
function cdmMonsterTitle() {
    const node = document.evaluate(
        "//div[@class='view']//thead//h2", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null,
    ).singleNodeValue;
    let texte = node?.firstChild?.nodeValue ?? '';
    if (texte !== '' && !texte.includes('existe pas')) return texte;
    for (const event of document.getElementsByClassName('mh_tdpage MORT')) {
        const monstreMort = event.getElementsByClassName('monstre');
        if (monstreMort.length === 0) continue;
        const eltNom = monstreMort[0];
        texte = eltNom.textContent;
        let current = eltNom;
        while ((current = current.parentNode)) {
            const sibling = current.nextSibling;
            if (!sibling || sibling.nodeType !== Node.TEXT_NODE) continue;
            texte = `${texte} ${sibling.textContent.replace(/[ .]/g, '')}`;
            break;
        }
    }
    return texte;
}

/** v1 `traiteMonstre`: insert the CdM block (collapsed) before the MonsterView h3. */
async function cdmMonsterView(ctx) {
    let texte;
    try {
        texte = cdmMonsterTitle();
    } catch (exc) {
        ctx.log.warn('Impossible de lire le nom du monstre', exc);
        return;
    }
    if (!texte) {
        ctx.log.warn('Impossible de trouver le nom du monstre');
        return;
    }
    let nom = texte.slice(0, texte.indexOf('(') - 1);
    if (nom.includes(']')) nom = nom.slice(0, nom.indexOf(']') + 1);
    const match = texte.match(/[^\]]\].*\((\d+)\)/) || texte.match(/\((\d+)\)/);
    if (!match) {
        ctx.log.warn(`Impossible de trouver l'id du monstre dans le nom ${texte}`);
        return;
    }
    const id = Number(match[1]);

    let fiche = (app.cache.get('cdm') ?? [])
        .find((entry) => 'id' in entry && Number(entry.id) === id);
    if (!fiche) {
        // shortcut: a cache miss is not written back to the CdM cache; add it if MonsterView becomes common.
        const data = await app.http.postJson(CDM_URL, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `l=${JSON.stringify([{ index: 0, id, nom }])}`,
        });
        fiche = (Array.isArray(data) ? data : [])
            .find((entry) => 'id' in entry && Number(entry.id) === id);
    }
    if (!fiche) {
        ctx.log.info('CdM : aucune fiche pour ce monstre');
        return;
    }

    const nodeInsert = document.evaluate(
        "//div[@class='view']//h3", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null,
    ).singleNodeValue;
    if (!nodeInsert?.parentNode) {
        ctx.log.warn("CdM : point d'insertion introuvable");
        return;
    }
    const body = app.ui.el('div', { style: { display: 'none' } }, vueMonsterPopupBody(fiche));
    const block = app.ui.el('div', {
        attr: { id: 'mz-cdm-monster' },
        class: 'mh_tdpage',
        style: { width: '350px', maxWidth: '100%', margin: '5px auto', border: '1px solid var(--color-dark)' },
    }, [
        app.ui.el('div', {
            class: 'mh_tdtitre',
            text: `CdM de ${nom} (N° ${id})`,
            style: { cursor: 'pointer', padding: '5px' },
            on: {
                click: () => {
                    body.style.display = body.style.display === 'none' ? '' : 'none';
                },
            },
        }),
        body,
    ]);
    nodeInsert.parentNode.insertBefore(block, nodeInsert);
}

app.register({
    id: 'cdm',
    group: 'vue',
    handlers: [{
        id: 'cdm/caracs',
        match: (page) => page.is('MH_Play/Play_vue'),
        phase: PHASE.fetch,
        guards: ['troll'],
        async run(ctx) {
            if (!ctx.state.vueReady) return;
            const model = await ctx.state.vueReady;
            const monsters = [...model.values()]
                .filter((row) => row.type === 'monstres' && !CDM_SKIPPED.test(row.base.nom ?? ''));
            if (monsters.length === 0) {
                ctx.log.info('CdM : aucun monstre demandable dans la vue');
                return;
            }

            const seen = new Set();
            const request = [];
            for (const [index, row] of monsters.entries()) {
                if (seen.has(row.id)) continue; // duplicates (Nvoitdouble)
                seen.add(row.id);
                request.push({ index, id: row.id, nom: row.base.nom });
            }
            const data = await app.http.postJson(CDM_URL, {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `l=${JSON.stringify(request)}`,
                cache: { store: app.cache, key: 'cdm', ttlMinutes: 5, merge: cdmMerge },
            });

            const fiches = new Map();
            for (const fiche of data) if ('id' in fiche) fiches.set(fiche.id, fiche);
            let found = 0;
            for (const row of monsters) {
                row.enrich.cdm = fiches.get(row.id) ?? null;
                if (row.enrich.cdm !== null) found++;
            }
            ctx.log.info(`CdM : ${found}/${monsters.length} fiche(s) associée(s)`);
            vueRenderMonsters(model);
            vueExpose(model);
        },
    }, {
        id: 'cdm/monster-view',
        match: (page) => page.is('View/MonsterView'),
        phase: PHASE.fetch,
        order: 1,
        run: cdmMonsterView,
    }],
});
