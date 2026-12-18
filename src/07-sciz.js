/** *****************************************************************************
 *  SCIZ: fetch the view data (trolls, bestiaire, treasures, mushrooms, traps,
 *  portals) and merge it into the shared row model. No rendering yet.
 *******************************************************************************/

const SCIZ_URL = 'https://www.sciz.fr/api';

function scizPost(jwt, path, key, body) {
    return app.http.postJson(`${SCIZ_URL}/${path}`, {
        headers: { Authorization: jwt, 'Content-Type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
        cache: { store: app.cache.troll, key, ttlMinutes: 5 },
    });
}

/** Monster name and age, the pair SCIZ's bestiaire matches on. */
function scizMonsterName(nom) {
    const match = String(nom ?? '').match(/(?:une*\s*)*([^<>]+?)\s*\[\s*([^\]]+)/);
    return match ? { name: match[1], age: match[2] } : undefined;
}

/** Troll position and view size from the view page's `#position` data. */
function scizPosition() {
    const raw = document.getElementById('position')?.getAttribute('data-position');
    if (!raw) return undefined;
    try { return JSON.parse(raw); } catch { return undefined; }
}

function scizRows(model, type) {
    return [...model.values()].filter((row) => row.type === type);
}

async function scizTrolls(model, jwt, selfId, includeSelf) {
    const data = await scizPost(jwt, 'hook/trolls', 'sciz.trolls');
    for (const troll of data.trolls ?? []) {
        if (!includeSelf && String(troll.id) === String(selfId)) continue;
        // Missing trolls are added with SCIZ's values; known rows keep MH's base.
        const row = vueUpsert(model, 'trolls', troll.id, {
            nom: troll.nom,
            x: troll.pos_x,
            y: troll.pos_y,
            n: troll.pos_n,
            guilde: troll.guilde_nom,
            niveau: troll.niv,
            race: troll.race,
        });
        row.enrich.caracs = troll;
    }
}

async function scizBestiaire(model, jwt) {
    const monsters = scizRows(model, 'monstres');
    const mobs = monsters.map((row) => scizMonsterName(row.base.nom)).filter(Boolean);
    if (mobs.length === 0) return;
    const data = await scizPost(jwt, 'bestiaire/check', `sciz.bestiaire${location.search}`, { mobs });
    const found = new Set(data.bestiaire ?? []);
    for (const row of monsters) {
        const parsed = scizMonsterName(row.base.nom);
        row.enrich.bestiaire = parsed ? found.has(`${parsed.name} ${parsed.age}`) : false;
    }
}

async function scizTreasures(model, jwt) {
    const rows = scizRows(model, 'tresors');
    if (rows.length === 0) return;
    const data = await scizPost(jwt, 'hook/treasures', 'sciz.treasures', {
        ids: rows.map((row) => row.id),
    });
    const byId = new Map((data.treasures ?? []).map((tresor) => [tresor.id, tresor]));
    for (const row of rows) {
        const tresor = byId.get(row.id);
        if (tresor) row.enrich.caracs = tresor;
    }
}

async function scizMushrooms(model, jwt) {
    const rows = scizRows(model, 'champignons');
    if (rows.length === 0) return;
    const data = await scizPost(jwt, 'hook/mushrooms', 'sciz.mushrooms', {
        ids: rows.map((row) => row.id),
    });
    const byId = new Map((data.mushrooms ?? []).map((champignon) => [champignon.id, champignon]));
    for (const row of rows) {
        const champignon = byId.get(row.id);
        if (champignon) row.enrich.caracs = champignon;
    }
}

async function scizTraps(model, jwt) {
    const pos = scizPosition();
    if (!pos) return;
    const data = await scizPost(jwt, 'hook/traps', 'sciz.traps', {
        pos_x: pos.x,
        pos_y: pos.y,
        pos_n: pos.n,
        view_h: pos.vueH,
        view_v: pos.vueV,
    });
    for (const piege of data.traps ?? []) {
        const row = vueUpsert(model, 'lieux', piege.id, {
            nom: `Piège à ${piege.type}`,
            x: piege.pos_x,
            y: piege.pos_y,
            n: piege.pos_n,
        });
        row.enrich.caracs = piege;
    }
}

async function scizPortals(model, jwt) {
    const rows = scizRows(model, 'lieux').filter((row) => String(row.base.nom ?? '').includes('Portail'));
    if (rows.length === 0) return;
    const data = await scizPost(jwt, 'hook/portals', 'sciz.portals', {
        // SCIZ only accepts portal ids as strings.
        ids: rows.map((row) => String(row.id)),
    });
    const byId = new Map((data.portals ?? []).map((portail) => [portail.id, portail]));
    for (const row of rows) {
        const portail = byId.get(row.id);
        if (portail) row.enrich.caracs = portail;
    }
}

app.register({
    id: 'sciz',
    group: 'sciz',
    handlers: [{
        id: 'sciz/vue',
        match: (page) => page.is('MH_Play/Play_vue'),
        phase: PHASE.fetch,
        order: 10,
        guards: ['troll'],
        async run(ctx) {
            const jwt = app.options.get('sciz', 'jwt');
            if (!jwt) {
                ctx.log.debug('SCIZ : jeton absent, données non demandées');
                return;
            }
            if (!ctx.state.vueReady) return;
            const model = await ctx.state.vueReady;

            const enabled = (key) => app.options.get('sciz', key);
            const tasks = [
                enabled('trolls') && ['trolls', () => scizTrolls(model, jwt, ctx.numTroll, enabled('self'))],
                enabled('bestiaire') && ['bestiaire', () => scizBestiaire(model, jwt)],
                enabled('treasures') && ['trésors', () => scizTreasures(model, jwt)],
                enabled('mushrooms') && ['champignons', () => scizMushrooms(model, jwt)],
                enabled('traps') && ['pièges', () => scizTraps(model, jwt)],
                enabled('portals') && ['portails', () => scizPortals(model, jwt)],
            ].filter(Boolean);
            const results = await Promise.allSettled(tasks.map(([, task]) => task(model, jwt)));
            results.forEach((result, index) => {
                if (result.status === 'rejected') {
                    ctx.log.warn(`SCIZ : ${tasks[index][0]} en échec`, result.reason);
                }
            });

            const rows = [...model.values()];
            const caracs = rows.filter((row) => row.enrich.caracs).length;
            const bestiaire = rows.filter((row) => row.enrich.bestiaire).length;
            ctx.log.info(`SCIZ : ${caracs} fiche(s) de vue, ${bestiaire} monstre(s) au bestiaire`);
            vueExpose(model);
        },
    }],
    options: {
        jwt: {
            type: 'password',
            label: 'Jeton SCIZ (JWT)',
            scope: 'troll',
        },
        // shortcut: SCIZ events are not ported yet; wire this option when they are.
        events: {
            type: 'bool',
            label: 'Surcharger les événements',
            default: true,
            scope: 'troll',
        },
        bestiaire: {
            type: 'bool',
            label: 'Afficher les données du bestiaire',
            default: true,
            scope: 'troll',
        },
        treasures: {
            type: 'bool',
            label: 'Afficher les trésors identifiés',
            default: true,
            scope: 'troll',
        },
        mushrooms: {
            type: 'bool',
            label: 'Afficher les champignons identifiés',
            default: true,
            scope: 'troll',
        },
        trolls: {
            type: 'bool',
            label: 'Afficher les données des trolls',
            default: true,
            scope: 'troll',
        },
        self: {
            type: 'bool',
            label: "S'afficher soi-même",
            default: true,
            scope: 'troll',
        },
        traps: {
            type: 'bool',
            label: 'Afficher les pièges',
            default: true,
            scope: 'troll',
        },
        portals: {
            type: 'bool',
            label: 'Afficher les destinations de portails',
            default: true,
            scope: 'troll',
        },
    },
});
