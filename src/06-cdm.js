/** *****************************************************************************
 *  CdM: fetch monster caracs for the view rows and fill their `caracs` slot.
 *  No rendering yet: the model is only logged for validation.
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
            const monsters = [...model.values()].filter((row) => row.type === 'monstres');
            if (monsters.length === 0) {
                ctx.log.info('CdM : aucun monstre dans la vue');
                return;
            }

            const request = monsters.map((row, index) => ({ index, id: row.id, nom: row.base.nom }));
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
            vueExpose(model);
        },
    }],
});
