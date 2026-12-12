/** *****************************************************************************
 *  Profil: one caracs/position snapshot per troll, read on the profile page.
 *  Caracs are scraped once here and later read back by the tactical analysis,
 *  which is why they are kept whole in a single key instead of one key per field.
 *******************************************************************************/

// [snapshot field, MH selector]; base value plus its bonus and malus parts.
const PROFIL_CARACS_FIELDS = [
    ['attaque', '#carac #att'],
    ['attaqueBmp', '#carac #att_p'],
    ['attaqueBmm', '#carac #att_m'],
    ['esquive', '#carac #esq'],
    ['esquiveBmp', '#carac #esq_p'],
    ['esquiveBmm', '#carac #esq_m'],
    ['esquiveTour', '#carac #esq_tour_d'],
    ['degats', '#carac #deg'],
    ['degatsBmp', '#carac #deg_p'],
    ['degatsBmm', '#carac #deg_m'],
    ['armure', '#carac #arm'],
    ['armureBmp', '#carac #arm_p'],
    ['armureBmm', '#carac #arm_m'],
    ['vue', '#carac #vue_unit'],
    ['vueBmp', '#carac #vue_p'],
    ['vueBmm', '#carac #vue_m'],
    ['regeneration', '#carac #reg'],
    ['regenerationBmp', '#carac #reg_p'],
    ['regenerationBmm', '#carac #reg_m'],
    ['rm', '#carac #rm'],
    ['rmBmp', '#carac #rm_p'],
    ['rmBmm', '#carac #rm_m'],
    ['mm', '#carac #mm'],
    ['mmBmp', '#carac #mm_p'],
    ['mmBmm', '#carac #mm_m'],
    ['pvBase', '#carac #pv'],
    ['pvMax', '#carac #pv_tot'],
    ['pv', '#pos #pv_courant'],
];

// Current and max PV are display facts; the analysis only needs the base.
// The per-turn dodge malus is absent when there is none, so it defaults to 0.
const PROFIL_CARACS_REQUIRED = PROFIL_CARACS_FIELDS
    .map(([name]) => name)
    .filter((name) => name !== 'pv' && name !== 'pvMax' && name !== 'esquiveTour');

function profilInt(doc, selector) {
    const node = doc.querySelector(selector);
    if (!node) return undefined;
    const value = Number.parseInt(node.textContent, 10);
    // v1 read an empty cell as 0; only an absent cell means the page is not understood.
    return Number.isNaN(value) ? 0 : value;
}

function profilText(doc, selector) {
    const text = doc.querySelector(selector)?.textContent.trim();
    return text || undefined;
}

/** Highest mastery percentage per talent, as MH stores it in `data-json`. */
function profilTalents(doc) {
    const talents = {};
    let count = 0;
    for (const row of doc.querySelectorAll('#comp table#competences>tbody>tr, #sort table#sortileges>tbody>tr')) {
        const raw = row.getAttribute('data-json');
        if (!raw) continue;
        let info;
        try { info = JSON.parse(raw); } catch { continue; }
        const levels = info?.maitrise;
        // A single level means the talent is not actually learnt.
        if (!Array.isArray(levels) || levels.length < 2) continue;
        const percent = Number(levels[levels.length - 1]);
        if (!Number.isFinite(percent)) continue;
        talents[info.nom] = percent + (Number(info.bonus) || 0);
        count++;
    }
    // An empty list means the page could not be read, not that talents were lost.
    return count > 0 ? talents : undefined;
}

/** Base values plus bonus and malus; `missing` lists what the page did not provide. */
function profilCaracs(doc) {
    const caracs = {};
    for (const [name, selector] of PROFIL_CARACS_FIELDS) {
        const value = profilInt(doc, selector);
        if (value !== undefined) caracs[name] = value;
    }
    // MH omits the cell when the current-turn modifier is zero.
    if (caracs.esquiveTour === undefined) caracs.esquiveTour = 0;
    const missing = PROFIL_CARACS_REQUIRED.filter((name) => caracs[name] === undefined);
    return { caracs, missing };
}

function profilPosition(doc, extractionDate) {
    const x = profilInt(doc, '#pos #x');
    const y = profilInt(doc, '#pos #y');
    const n = profilInt(doc, '#pos #n');
    if (x === undefined || y === undefined || n === undefined) return undefined;
    return { x, y, n, extractionDate };
}

function profilSave(ctx) {
    const store = app.storage.troll;
    const extractionDate = Date.now();

    // Position is independent: save it even when the caracs cannot be read.
    const position = profilPosition(document, extractionDate);
    if (position) store.set('position', position);

    const { caracs, missing } = profilCaracs(document);
    if (missing.length > 0) {
        // Keep the previous snapshot: a partial page must not erase known caracs.
        ctx.log.warn(`Profil : caractéristiques incomplètes (${missing.join(', ')}), instantané non enregistré`);
        return;
    }

    const previous = store.get('profil');
    const talents = profilTalents(document) ?? previous?.talents;
    store.set('profil', {
        extractionDate,
        race: profilText(document, '#descr #race'),
        niveau: profilInt(document, '#exp #niv'),
        caracs,
        ...(talents ? { talents } : {}),
    });
    ctx.log.info(`Profil : instantané enregistré (${Object.keys(caracs).length} caractéristiques, ${talents ? Object.keys(talents).length : 0} talents)`);
}

app.register({
    id: 'profil',
    group: 'profil',
    handlers: [{
        id: 'profil/caracs',
        // Prefix match: covers Play_profil and Play_profil2.
        match: (page) => page.is('MH_Play/Play_profil'),
        phase: PHASE.parse,
        guards: ['troll'],
        run: profilSave,
    }],
});
