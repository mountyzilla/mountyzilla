/** *****************************************************************************
 *  Profil: one caracs/position snapshot per troll, plus the additions shown on
 *  the profile page (averages, age, nearby places, experience, Anatrolliseur
 *  link, fatigue, wound time and tour margin). Caracs are scraped once here and
 *  later read back by the tactical analysis, which is why they are kept whole
 *  in a single key instead of one key per field.
 *  Display-only cells (current-turn deltas, DLA durations, ratios) are read from
 *  the page at render time and never stored.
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

/**
 * Mastery percentage per talent level, indexed by level, as MH stores it in `data-json`.
 * Multi-level talents keep every level: the analysis weights each level's bonus by its own
 * percentage, so collapsing to the last level would lose it.
 */
function profilTalents(doc) {
    const talents = {};
    let count = 0;
    for (const row of doc.querySelectorAll('#comp table#competences>tbody>tr, #sort table#sortileges>tbody>tr')) {
        const raw = row.getAttribute('data-json');
        if (!raw) continue;
        let info;
        try { info = JSON.parse(raw); } catch { continue; }
        const levels = info?.maitrise;
        // A single entry means the talent has no learnt level (e.g. an inactive Ogham).
        if (!Array.isArray(levels) || levels.length < 2) continue;
        const bonus = Number(info.bonus) || 0;
        // Index 0 is the unused level sentinel MH sends; v1 added the bonus to every level.
        const values = levels.map((percent, level) => level === 0 ? 0 : Number(percent) + bonus);
        if (!values.every(Number.isFinite)) continue;
        talents[info.nom] = values;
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

/* -[ Page renderings ]------------------------------------------------------- */

/** Minutes in a duration cell ("9 h 18 m", "- 2 h 30 m"); absent or unreadable → 0. */
function profilMinutes(doc, selector) {
    const text = doc.querySelector(selector)?.textContent;
    const [heures = 0, minutes = 0] = (text?.match(/\d+/g) ?? []).map(Number);
    const total = heures * 60 + minutes;
    return text?.includes('-') ? -total : total;
}

/** "+ 1 h 22 m", "- 1 h 22 m", "0 m": v1 `MZ_FormatHeureMinute(marge, true)`. */
function profilHeureMinute(minutes) {
    const signe = minutes < 0 ? '- ' : minutes > 0 ? '+ ' : '';
    const heures = Math.floor(Math.abs(minutes) / 60);
    return `${signe}${heures ? `${heures} h ` : ''}${Math.abs(minutes) % 60} m`;
}

/** Insert a `<tr class="detail">` after `row` (the mobile detail shape) and return it. */
function profilDetailRow(row, label, text, tdAttr, pre = false) {
    const cell = app.ui.el('td', { ...(pre ? {} : { text }), ...(tdAttr ? { attr: tdAttr } : {}) });
    if (pre) cell.append(app.ui.el('pre', { text }));
    const detail = app.ui.el('tr', { class: 'detail' }, [
        app.ui.el('th', { text: label }),
        cell,
    ]);
    // FooTable moves a row's hidden cells into a sibling detail row and hides the
    // other rows at mobile breakpoints: join that nested table when it exists.
    const footable = row.nextElementSibling?.matches('tr.footable-detail-row')
        ? row.nextElementSibling.querySelector('table.footable-details > tbody')
        : null;
    if (footable) footable.append(detail);
    else row.after(detail);
    return detail;
}

/** Replace a "Total" cell with the die average, plus the current-turn value when it differs. */
function profilMoyenne(cell, moyenne, moyenneTour) {
    if (!cell) return false;
    cell.replaceChildren(app.ui.el('i', { text: moyenne }));
    if (moyenneTour === undefined || moyenneTour === moyenne) return false;
    cell.append(` (${moyenneTour})`);
    return true;
}

/** v1 `setInfosCaracteristiques`: averages in the characteristics "Total" column. */
function profilRenderCaracs(doc) {
    const header = doc.querySelector('#carac table#caracs thead th:nth-child(6)');
    if (!header) return;

    const read = (selector) => profilInt(doc, selector) ?? 0;
    const total = (selector) => doc.querySelector(selector)?.closest('tr')?.cells[5];
    // The header only mentions the current turn when a row actually shows it.
    const perTour = [];

    // Attaque: 3.5 per die; the AdA percentage applies to the current-turn base.
    const att = read('#carac #att');
    const attP = read('#carac #att_p');
    const attM = read('#carac #att_m');
    const attBonus = Math.floor((att + read('#carac #att_tour_d')) * read('#carac #att_tour') / 100);
    perTour.push(profilMoyenne(total('#carac #att'),
        3.5 * att + attP + attM,
        3.5 * (att + attBonus) + attP + attM));

    // Esquive: the signed current-turn malus applies to the base before averaging.
    const esq = read('#carac #esq');
    const esqP = read('#carac #esq_p');
    const esqM = read('#carac #esq_m');
    perTour.push(profilMoyenne(total('#carac #esq'),
        3.5 * esq + esqP + esqM,
        3.5 * (esq + read('#carac #esq_tour_d')) + esqP + esqM));

    // Dégâts: 2 per die, the critical half of the roll doubles again.
    const deg = read('#carac #deg');
    const degP = read('#carac #deg_p');
    const degM = read('#carac #deg_m');
    const degMoy = 2 * deg + degP + degM;
    const degCrit = 2 * (deg + Math.floor(deg / 2)) + degP + degM;
    const degMoyTour = 2 * (deg + Math.floor(deg * read('#carac #deg_tour') / 100)) + degP + degM;
    perTour.push(profilMoyenne(total('#carac #deg'),
        `${degMoy}/${degCrit}`,
        `${degMoyTour}/${degMoyTour + 2 * Math.floor(deg / 2)}`));

    // Régénération: 2 per die.
    perTour.push(profilMoyenne(total('#carac #reg'),
        2 * read('#carac #reg') + read('#carac #reg_p') + read('#carac #reg_m')));

    // Armure: 2 per die; the current-turn malus cannot take the base below 0.
    const arm = read('#carac #arm');
    const armP = read('#carac #arm_p');
    const armM = read('#carac #arm_m');
    perTour.push(profilMoyenne(total('#carac #arm'),
        2 * arm + armP + armM,
        2 * Math.max(arm + read('#carac #arm_tour_d'), 0) + armP + armM));

    header.textContent = perTour.some(Boolean) ? 'Moyenne (ce tour)' : 'Moyenne';
}

// v1 `MZ_BMfat.fatOptimaleTxt`: the fatigue levels worth sacrificing PV for.
const PROFIL_FATIGUE_OPTIMALE = '29 / 23 / 18 / 14 / 11 / 8 / 6 / 4';

/** v1 `setInfosFatiguesOptimiales`; a detail row on both views, no mouseover. */
function profilRenderFatigue(doc) {
    const row = doc.querySelector('#pos #fatigue')?.closest('tr');
    if (!row) return;
    profilDetailRow(row, '[MZ] Fat. optimale', PROFIL_FATIGUE_OPTIMALE);
}

/** v1 `setInfosEtatPV`: time lost per wound, compensation headroom, and the tour margin. */
function profilRenderVie(doc) {
    const pv = profilInt(doc, '#pos #pv_courant');
    const pvMax = profilInt(doc, '#carac #pv_tot');
    const vie = doc.querySelector('#pos #pv_courant')?.closest('tr');
    if (pv === undefined || !pvMax || !vie) return;

    // Trõll time is 250 minutes for a full bar of PV.
    const sec = Math.floor(15000 / pvMax) % 60;
    const blessure = `1 PV de perdu = +${Math.floor(250 / pvMax)} min${sec ? ` ${sec} sec` : ''}`;
    const derniere = profilDetailRow(vie, '[MZ] Durée de blessure', blessure);

    if (pv <= 0) return;

    // Time already spent outside wounds: reserve, equipment weight and flies.
    const horsBlessure = profilMinutes(doc, '#dla #bm')
        + profilMinutes(doc, '#dla #reserve')
        + profilMinutes(doc, '#dla #poids')
        + profilMinutes(doc, '#dla #bmequipement')
        + profilMinutes(doc, '#dla #mouche');
    const disponible = pv - pvMax - Math.ceil(horsBlessure * pvMax / 250);
    let texte;
    if (horsBlessure >= 0) texte = 'Vous ne pouvez compenser aucune blessure actuellement.';
    else if (disponible > 0) texte = `Vous pouvez encore perdre ${Math.min(disponible, pv)} PV sans malus de temps.`;
    else if (disponible < 0) texte = `Il vous manque ${-disponible} PV pour ne plus avoir de malus de temps.`;
    else texte = "Vous êtes à l'équilibre en temps (±30 sec).";
    profilDetailRow(derniere, '[MZ] Compensation', texte);

    // Tour margin: positive means the next tour starts later than the nominal duration.
    const marge = horsBlessure + profilMinutes(doc, '#dla #blessure');
    const tbody = doc.querySelector('#dla #duree')?.closest('tbody');
    if (!tbody) return;
    tbody.append(app.ui.el('tr', {
        class: 'detail',
        ...(marge > 0 ? { style: { color: 'red' } } : {}),
    }, [
        app.ui.el('th', { text: marge <= 0 ? '[MZ] Marge' : '[MZ] Augmentation' }),
        app.ui.el('td', { text: profilHeureMinute(marge) }),
    ]));
}

/* -[ Mode accéléré Kastar ]-------------------------------------------------- */

/** MH date ("14/12/2026 à 18:48:00") → Date; undefined when unreadable. */
function profilDate(texte) {
    const match = texte?.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]*(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (!match) return undefined;
    const [, jour, mois, annee, heure = '0', minute = '0', seconde = '0'] = match;
    const date = new Date(Number(annee), Number(mois) - 1, Number(jour),
        Number(heure), Number(minute), Number(seconde));
    // Date() rolls invalid days over (31/02 → March); reject instead.
    if (date.getDate() !== Number(jour) || date.getMonth() !== Number(mois) - 1) return undefined;
    return date;
}

/** "14/12/2026 18:48:00", the shape v1 displayed and stored. */
function profilDateTexte(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} `
        + `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

/** v1 `dureeHM`: "1h05min", "30min", "-" for zero. */
function profilDureeHM(minutes) {
    const total = Math.floor(minutes);
    if (total <= 0) return '-';
    const heures = Math.floor(total / 60);
    const mins = total % 60;
    if (!heures) return `${mins}min`;
    return `${heures}h${mins ? `${String(mins).padStart(2, '0')}min` : ''}`;
}

/** v1 `retourAZero`: number of turns before fatigue reaches zero. */
function profilRetourAZero(fatigue) {
    let tours = 0;
    for (let fat = fatigue; fat > 0; fat = Math.floor(fat / 1.25)) tours++;
    return tours;
}

/** v1 `minParPVsac`: [base, with fatigue BM] minutes gained per PV sacrificed. */
function profilMinParPV(fatigue, bm) {
    const minutes = (fat) => fat > 4 ? Math.floor(120 / (fat * (1 + Math.floor(fat / 10)))) : 30;
    const out = [minutes(fatigue) || 1];
    if (bm > 0) out[1] = minutes(fatigue + bm);
    return out;
}

/** First value from the v2 store, else the v1 key of a v1/v2 side-by-side install. */
function profilStored(numTroll, key, legacyKey) {
    if (numTroll === undefined) return undefined;
    try {
        const value = app.storage.troll.get(key);
        if (value !== undefined) return value;
    } catch { /* troll id unknown */ }
    try {
        return window.localStorage.getItem(`${numTroll}.${legacyKey}`) ?? undefined;
    } catch {
        return undefined;
    }
}

/** v1 `MZ_BMfat`: the stored fatigue BM per turn, or the worst-case guess. */
function profilBmFatigue(bmFatigue, numTroll) {
    const list = [];
    let fresh = false;
    if (bmFatigue > 0) {
        // shortcut: the malus page is not ported yet; read the v1 "tour-fatigue;" string.
        const entries = String(profilStored(numTroll, 'bm.fatigue', 'bm.fatigue') ?? '')
            .split(';')
            .filter(Boolean)
            .map((part) => (part.match(/\d+/g) ?? []).map(Number))
            .filter(([tour, fatigue]) => Number.isInteger(tour) && Number.isInteger(fatigue))
            .sort((a, b) => a[0] - b[0]);
        let tour = 0;
        for (const [index, fatigue] of entries) {
            while (tour <= index) list[tour++] = fatigue;
        }
        fresh = list[0] === bmFatigue;
    } else {
        fresh = true;
    }
    if (!fresh) return { fresh, list: bmFatigue === 15 ? [15, 15, 15] : [30, 30, 15] };
    return { fresh, list };
}

/** Stored date, or the v1 key of a v1/v2 side-by-side install; undefined when unreadable. */
function profilReadDate(numTroll, key, legacyKey) {
    const raw = profilStored(numTroll, key, legacyKey);
    if (raw === undefined || raw === null) return undefined;
    const french = profilDate(String(raw));
    if (french) return french;
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? undefined : date;
}

function profilStoreDate(numTroll, key, date) {
    if (numTroll === undefined) return;
    try {
        app.storage.troll.set(key, date.toISOString());
    } catch { /* best effort: the page keeps its value */ }
}

/** v1 `updateData`: when the DLA moves forward, the previous one becomes the last started turn. */
function profilTrackDla(dla, numTroll) {
    if (!dla || numTroll === undefined) return;
    const enCours = profilReadDate(numTroll, 'dla.courante', 'DLA.encours');
    if (enCours && dla.getTime() > enCours.getTime()) {
        profilStoreDate(numTroll, 'dla.ancienne', enCours);
    }
    profilStoreDate(numTroll, 'dla.courante', dla);
}

/** v1 `setAccel` + `refreshAccel`: DLA and PV acceleration, Kastar only unless dev mode. */
function profilRenderAccel(doc, ctx) {
    const race = profilText(doc, '#descr #race');
    if (race !== 'Kastar' && !app.dev.enabled) return;

    const dla = profilDate(doc.querySelector('#dla #dla>b')?.textContent);
    if (!dla) {
        ctx.log.warn('Kastar : DLA introuvable, mode accéléré ignoré');
        return;
    }
    const next = profilDate(doc.querySelector('#dla #dla_next')?.textContent);
    const serverTime = profilDate(doc.querySelector('#hserveur')?.textContent) ?? new Date();
    const fatigue = profilInt(doc, '#pos #fatigue') ?? 0;
    const bmFatigue = profilInt(doc, '#pos #fatiguebm') ?? 0;
    const pv = profilInt(doc, '#pos #pv_courant') ?? 0;
    const pvMax = profilInt(doc, '#carac #pv_tot') ?? 0;
    const reg = 2 * (profilInt(doc, '#carac #reg') ?? 0)
        + (profilInt(doc, '#carac #reg_p') ?? 0)
        + (profilInt(doc, '#carac #reg_m') ?? 0);

    // Over-DLA: the page still shows the previous turn; estimate from the next DLA.
    const overDla = serverTime.getTime() > dla.getTime() + 300000;
    if (!overDla) profilTrackDla(dla, ctx.numTroll);
    let fat = overDla ? Math.floor(fatigue / 1.25) : fatigue;
    const accelDla = overDla ? (next ?? dla) : dla;
    let lastDla = overDla ? dla : profilReadDate(ctx.numTroll, 'dla.ancienne', 'DLA.ancienne');
    const pvActuel = overDla ? Math.min(pv + reg, pvMax) : pv;
    const bm = profilBmFatigue(bmFatigue, ctx.numTroll);
    if (overDla) bm.list.shift();
    let minPpv = profilMinParPV(fat, bm.list[0]);
    // v1 used the BM value even when it was 0; clamp so the divisions stay finite.
    const minParPV = bm.list[0] === undefined
        ? minPpv[0]
        : Math.max(1, minPpv[1] ?? minPpv[0]);

    const tbody = doc.querySelector('#pos table > tbody');
    if (!tbody) return;
    const insertPt = app.ui.el('td');
    const row = app.ui.el('tr', {}, [
        app.ui.el('th', { text: '[MZ] Fatigue et AM' }),
        insertPt,
    ]);
    tbody.append(row);

    if (overDla) {
        insertPt.append(app.ui.el('b', {
            text: 'Votre DLA est dépassée, calculs basés sur des estimations.',
            style: { color: 'red' },
        }), app.ui.el('br'));
        profilStoreDate(ctx.numTroll, 'dla.ancienne', dla);
    }

    let skip = false;
    if (pv <= 0) {
        insertPt.append('Aucun calcul possible : vous êtes mort voyons !');
        skip = true;
    }

    let lastZone;
    let lastLabel;
    let maxZone;
    let cumulZone;

    function refresh() {
        let pvsmax;
        if (lastDla) {
            pvsmax = Math.min(pvActuel - 1,
                Math.ceil(Math.floor((accelDla - lastDla) / 60000) / minParPV));
            maxZone.textContent = `${pvsmax} PV`;
        } else {
            pvsmax = pvActuel - 1;
            maxZone.textContent = 'inconnue';
        }
        const pvs = Math.ceil(Math.ceil((accelDla - serverTime) / 60000) / minParPV);
        cumulZone.replaceChildren();
        if (pvs <= pvsmax) {
            cumulZone.append("Vous devez accélérer d'au moins ",
                app.ui.el('b', { text: `${pvs} PV` }),
                ' pour activer immédiatement un nouveau tour.');
            if (pvs !== 1) {
                const gainSec = Math.floor((accelDla - serverTime) / 1000) - (pvs - 1) * 60 * minParPV;
                cumulZone.append(` (${pvs - 1} PV dans ${Math.floor(gainSec / 60)}min`
                    + `${String(gainSec % 60).padStart(2, '0')}s)`);
            }
        } else {
            const avant = accelDla - serverTime - pvsmax * minParPV * 60000;
            cumulZone.append('Après votre accélération maximale, il vous faudra encore attendre '
                + `${profilDureeHM(avant / 60000)} avant de réactiver.`);
        }
    }

    function inputMode() {
        const base = lastDla ?? accelDla;
        const field = (value, size, maxLength) => app.ui.el('input', {
            class: 'TextboxV2',
            style: { width: `${size + 2}ch` },
            attr: {
                type: 'text',
                inputmode: 'numeric',
                size: String(size),
                maxlength: String(maxLength),
                value: String(value),
            },
        });
        const day = field(base.getDate(), 2, 2);
        const month = field(base.getMonth() + 1, 2, 2);
        const year = field(base.getFullYear(), 4, 4);
        const hour = field(base.getHours(), 2, 2);
        const minute = field(base.getMinutes(), 2, 2);
        const second = field(base.getSeconds(), 2, 2);
        const save = app.ui.el('input', {
            class: 'mh_form_submit',
            style: { cursor: 'pointer' },
            attr: { type: 'button', value: 'Enregistrer' },
            on: {
                click: () => {
                    const [j, m, a, h, min, s] = [day, month, year, hour, minute, second]
                        .map((input) => Number.parseInt(input.value, 10));
                    const date = new Date(a, m - 1, j, h, min, s);
                    if ([j, m, a, h, min, s].some(Number.isNaN)
                        || date.getDate() !== j || date.getMonth() !== m - 1) {
                        ctx.log.notify('Kastar : date de DLA invalide');
                        return;
                    }
                    lastDla = date;
                    profilStoreDate(ctx.numTroll, 'dla.ancienne', date);
                    lastLabel.textContent = profilDateTexte(date);
                    lastZone.replaceChildren(lastLabel);
                    refresh();
                },
            },
        });
        lastZone.replaceChildren(day, '/', month, '/', year, ' - ',
            hour, ':', minute, ':', second, ' - ', save);
    }

    if (!skip) {
        insertPt.append('Dernière DLA enregistrée : ');
        lastZone = app.ui.el('span', { style: { cursor: 'pointer' } });
        lastLabel = app.ui.el('b', { text: lastDla ? profilDateTexte(lastDla) : 'aucune' });
        lastLabel.addEventListener('click', inputMode);
        lastZone.append(lastLabel);
        insertPt.append(lastZone, app.ui.el('br'));

        insertPt.append('Accélération maximale possible : ');
        maxZone = app.ui.el('b');
        insertPt.append(maxZone, app.ui.el('br'));
        cumulZone = app.ui.el('span');
        insertPt.append(cumulZone);
        refresh();
    }

    if (!(fat > 0 || bm.list[0] > 0)) return;

    const errorNode = app.ui.el('div');
    insertPt.append(errorNode);

    const desktop = app.ui.isDesktop;
    let tourRow;
    let fatRow;
    let minRow;
    let detailCursor = row;
    const nbsp = '\u00A0';
    const labelCell = (line, text, className) => line.append(app.ui.el('td', {
        class: className,
        text,
        style: { fontWeight: 'bold', textAlign: 'left' },
    }));

    if (desktop) {
        const table = app.ui.el('table', {
            class: 'mh_tdborder',
            style: { textAlign: 'center' },
            attr: { border: '0', cellspacing: '1', cellpadding: '1' },
        });
        const tableBody = app.ui.el('tbody');
        table.append(tableBody);
        tourRow = app.ui.el('tr', { class: 'mh_tdtitre', style: { fontWeight: 'bold' } });
        fatRow = app.ui.el('tr', { class: 'mh_tdpage' });
        minRow = app.ui.el('tr', { class: 'mh_tdpage' });
        labelCell(tourRow, 'Tour :');
        labelCell(fatRow, 'Fatigue :', 'mh_tdtitre');
        labelCell(minRow, '1 PV =', 'mh_tdtitre');
        tableBody.append(tourRow, fatRow, minRow);
        // Under the deduced characteristics: the position table has no room for it.
        const target = doc.querySelector('#carac .collapsible-content-inner') ?? doc.querySelector('#pos');
        target?.append(app.ui.el('p'), app.ui.el('h3', { class: 'mh_tdtitre', text: '[MZ] Fatigue et AM' }), table);
    } else {
        detailCursor = profilDetailRow(row, '[MZ] Tour',
            `${'Fatigue'.padEnd(12, nbsp)}|${'1 PV ='.padStart(12, nbsp)}`, undefined, true);
    }

    let column = 0;
    while (column < 9 && (fat > 0 || bm.list[column])) {
        const tourText = column === 0 ? 'En cours' : `${nbsp}${nbsp}+${column}${nbsp}${nbsp}`;
        let fatText;
        let minText;
        if (bm.list[column]) {
            const known = bm.fresh || (!overDla && column === 0);
            const bmMinutes = Math.max(1, minPpv[1] ?? minPpv[0]);
            fatText = known ? `${fat}+${bm.list[column]}` : `${fat}+${bm.list[column]} (?)`;
            minText = known ? `${bmMinutes}'` : `${minPpv[1] ?? minPpv[0]}' (${minPpv[0]}')`;
        } else {
            fatText = `${fat}`;
            minText = `${minPpv[0]}'`;
        }
        if (desktop) {
            if (overDla && column === 0) {
                tourRow.append(app.ui.el('td', {}, [app.ui.el('i', { text: 'A activer' })]));
            } else {
                tourRow.append(app.ui.el('td', { text: tourText }));
            }
            fatRow.append(app.ui.el('td', { text: fatText }));
            minRow.append(app.ui.el('td', { text: minText }));
        } else {
            detailCursor = profilDetailRow(detailCursor, `[MZ] ${tourText}`,
                `${fatText.padEnd(12, nbsp)}|${minText.padStart(12, nbsp)}`, undefined, true);
        }
        column++;
        fat = Math.floor(fat / 1.25);
        minPpv = profilMinParPV(fat, bm.list[column]);
    }

    if (fat > 1 || (fat === 1 && !overDla)) {
        if (desktop) {
            tourRow.append(app.ui.el('td', { text: `${nbsp}${nbsp}...${nbsp}${nbsp}`, style: { fontWeight: 'bold' } }));
            fatRow.append(app.ui.el('td', { text: '-' }));
            minRow.append(app.ui.el('td', { text: '-' }));
        }
    }

    column = overDla
        ? Math.max(profilRetourAZero(fatigue) - 1, column)
        : Math.max(profilRetourAZero(fatigue), column);
    const finalTour = `${nbsp}${nbsp}+${column}${nbsp}${nbsp}`;
    if (desktop) {
        tourRow.append(app.ui.el('td', { text: finalTour }));
        fatRow.append(app.ui.el('td', { text: '0' }));
        minRow.append(app.ui.el('td', { text: "30'" }));
    } else {
        profilDetailRow(detailCursor, `[MZ] ${finalTour}`,
            `${'0'.padEnd(12, nbsp)}|${"30'".padStart(12, nbsp)}`, undefined, true);
    }

    if (!bm.fresh && bmFatigue) {
        errorNode.append(app.ui.el('b', {
            text: 'Attention, ce tableau est probablement faux. Visitez la page des Bonus/Malus '
                + 'pour mettre à jour votre fatigue.',
            style: { color: 'red' },
        }));
    }
}

/** Days since the troll was created, v1 `NBjours`; undefined when the date is unreadable. */
function profilJoursDansHall(doc) {
    const texte = doc.querySelector('#descr td#crea>span')?.textContent;
    const date = texte?.match(/\d{1,2}\/\d{1,2}\/\d{4}/)?.[0];
    if (!date) return undefined;
    // MH dates are dd/mm/yyyy, Date() reads mm/dd/yyyy.
    const creation = new Date(date.replace(/^(\d+)\/(\d+)/, '$2/$1'));
    if (Number.isNaN(creation.getTime())) return undefined;
    return Math.floor((Date.now() - creation) / 86400000) + 1;
}

/** v1 `setInfoDescription`: age of the troll after its creation date. */
function profilRenderDescription(doc) {
    const crea = doc.querySelector('#descr td#crea');
    const jours = profilJoursDansHall(doc);
    if (!crea || jours === undefined) return;
    crea.append(jours === 1
        ? ' (Bienvenue à toi pour ton premier jour dans le hall)'
        : ` (${jours} jours dans le hall)`);
}

// Bricol'Troll is served directly or through the HTTPS relay, as in v1.
const PROFIL_BRICOL_URL = location.protocol === 'https:' ? 'https://it.mh.raistlin.fr/' : 'http://trolls.ratibus.net/';

/** v1 `setInfosEtatLieux`: nearby places of the Bricol'Troll IT. */
function profilRenderLieux(doc) {
    const cellule = doc.querySelector('#pos #x')?.closest('td');
    const x = profilInt(doc, '#pos #x');
    const y = profilInt(doc, '#pos #y');
    const n = profilInt(doc, '#pos #n');
    if (!cellule || x === undefined || y === undefined || n === undefined) return;
    cellule.append(app.ui.el('br'), app.ui.el('a', {
        text: 'Lieux à proximité',
        attr: {
            href: `${PROFIL_BRICOL_URL}mountyhall/lieux.php?search=position&orderBy=distance&posx=${x}&posy=${y}&posn=${n}&typeLieu=3`,
            target: '_blank',
        },
    }));
    cellule.append(' - ', app.ui.el('a', {
        text: 'MappyTroll',
        attr: {
            href: `${PROFIL_BRICOL_URL}mountyhall/itineraireBis.php?x1=${x}&y1=${y}&n1=${n}`,
            target: '_blank',
        },
    }));
}

// v1 `arrayTalents`: MH talent name (accents removed) → Anatrolliseur code.
const PROFIL_TALENT_CODES = Object.freeze({
    'Acceleration du Metabolisme': 'AM',
    'Attaque Precise': 'AP',
    'Balayage': 'Balayage',
    'Baroufle': 'Baroufle',
    'Bidouille': 'Bidouille',
    'Botte Secrete': 'BS',
    'Camouflage': 'Camou',
    'Charger': 'Charger',
    'Connaissance des Monstres': 'CdM',
    'Construire un Piege': 'Piege',
    'Piege a Feu': 'PiegeFeu',
    'Piege a Glue': 'PiegeGlue',
    'Contre-Attaquer': 'CA',
    'Coup de Butoir': 'CdB',
    'Course': 'Course',
    'Deplacement Eclair': 'DE',
    'Dressage': 'Dressage',
    'Ecriture Magique': 'EM',
    'Frenesie': 'Frenesie',
    'Golemologie': 'Golemo',
    'Golem de cuir': 'GolemCuir',
    'Golem de metal': 'GolemMetal',
    'Golem de mithril': 'GolemMithril',
    'Golem de papier': 'GolemPapier',
    'Grattage': 'Grattage',
    'Hurlement Effrayant': 'HE',
    'Identification des Champignons': 'IdC',
    'Insultes': 'Insultes',
    'Lancer de Potions': 'LdP',
    'Marquage': 'Marquage',
    'Melange Magique': 'Melange',
    'Miner': 'Miner',
    'Travail de la Pierre': 'Pierre',
    'Necromancie': 'Necro',
    'Painthure de Guerre': 'PG',
    'Parer': 'Parer',
    'Pistage': 'Pistage',
    'Planter un Champignon': 'PuC',
    'Regeneration Accrue': 'RA',
    'Reparation': 'Reparation',
    'Retraite': 'Retraite',
    'RotoBaffe': 'RB',
    'Shamaner': 'Shamaner',
    "S'interposer": 'SInterposer',
    'Tailler': 'Tailler',
    'Analyse Anatomique': 'AA',
    'Armure Etheree': 'AE',
    'Augmentation de l´Attaque': 'AdA',
    "Augmentation de l'Attaque": 'AdA',
    'Augmentation de l´Esquive': 'AdE',
    'Augmentation des Degats': 'AdD',
    'Bulle Anti-Magie': 'BAM',
    'Bulle Magique': 'BuM',
    'Explosion': 'Explo',
    'Faiblesse Passagere': 'FP',
    'Flash Aveuglant': 'FA',
    'Glue': 'Glue',
    'Griffe du Sorcier': 'GdS',
    'Hypnotisme': 'Hypno',
    'Identification des Tresors': 'IdT',
    'Invisibilite': 'Invi',
    'Levitation': 'Levitation',
    'Precision Magique': 'PreM',
    'Projectile Magique': 'Projo',
    'Projection': 'Proj',
    'Puissance Magique': 'PuM',
    'Rafale Psychique': 'Rafale',
    'Sacrifice': 'Sacro',
    'Siphon des ames': 'Siphon',
    'Telekinesie': 'Telek',
    'Teleportation': 'TP',
    'Vampirisme': 'Vampi',
    'Vision Accrue': 'VA',
    'Vision lointaine': 'VL',
    'Voir le Cache': 'VlC',
    'Vue Troublee': 'VT',
});

// v1 `arrayModifAnatroll`: codes the tool lists under another name.
const PROFIL_TALENT_TOOL_NAMES = Object.freeze({
    Glue: 'Glu',
    PuM: 'PuiM',
    HE: 'Hurlement',
    Pistage: 'Pist',
    PuC: 'Planter',
    Golemo: 'Golem',
});

// v1 `setTalent`: these codes name each level ("CdM2", "Parer1").
const PROFIL_TALENT_LEVEL_CODES = new Set(['AP', 'CdB', 'CdM', 'Parer', 'Retraite', 'RB', 'SInterposer']);

/** v1 `epure`: drop the accents the talent table keys do not have. */
function profilEpure(texte) {
    return texte
        .replace(/[àâä]/g, 'a')
        .replace(/Â/g, 'A')
        .replace(/ç/g, 'c')
        .replace(/[éêèë]/g, 'e')
        .replace(/[ïî]/g, 'i')
        .replace(/[ôöõ]/g, 'o')
        .replace(/[ùûü]/g, 'u');
}

/**
 * v1 `setTalent`: the talent tokens the tool checks, in page order and one per level.
 * Without them the tool keeps its own "Connaissance des Monstres 1" default and
 * undercounts the spent PI, so the level in its summary is wrong.
 */
function profilTalentTokens(doc) {
    const tokens = [];
    for (const row of doc.querySelectorAll('#comp table#competences>tbody>tr, #sort table#sortileges>tbody>tr')) {
        const raw = row.getAttribute('data-json');
        if (!raw) continue;
        let info;
        try { info = JSON.parse(raw); } catch { continue; }
        const levels = info?.maitrise;
        // A single entry means the talent has no learnt level (e.g. an inactive Ogham).
        if (!Array.isArray(levels) || levels.length < 2) continue;
        const code = PROFIL_TALENT_CODES[profilEpure(info.nom ?? '')];
        if (!code) continue;
        for (let niveau = 1; niveau < levels.length; niveau++) {
            if (code === 'Insultes') {
                tokens.push(`Insu${niveau}`);
            } else if (code === 'Piege') {
                // The tool wants the picked traps, not the talent itself.
                const sous = info.peintures || info.pieges || info.notes;
                if (!Array.isArray(sous)) continue;
                for (const competence of sous) tokens.push(PROFIL_TALENT_TOOL_NAMES[competence] ?? competence);
            } else {
                const nom = PROFIL_TALENT_LEVEL_CODES.has(code) ? code + niveau : code;
                tokens.push(PROFIL_TALENT_TOOL_NAMES[nom] ?? nom);
            }
        }
    }
    return [...new Set(tokens)];
}

const PROFIL_ANATROLL_URL = 'http://mountyhall.dispas.net/dynamic/outils_anatrolliseur.php?anatrolliseur=v8';

/** v1 `setLienAnatrolliseur`: the full carac and talent URL of the Anatrolliseur. */
function profilRenderAnatrolliseur(doc) {
    const paragraphe = doc.querySelector('#carac>div>p, #carac>div>div>p, #carac>div>div>div>p');
    const race = profilText(doc, '#descr #race')?.toLowerCase();
    const dtb = profilMinutes(doc, '#dla #tour');
    // Read the page rather than the snapshot: it is the same table just scraped and always
    // current, while `pv_p_m`, `rm_tot` and `mm_tot` have no stored equivalent.
    const ids = ['att', 'att_p', 'att_m', 'esq', 'esq_p', 'esq_m', 'deg', 'deg_p', 'deg_m',
        'reg', 'reg_p', 'reg_m', 'arm', 'arm_p', 'arm_m', 'vue_unit', 'vue_p', 'vue_m',
        'pv', 'pv_p_m', 'rm_tot', 'mm_tot'];
    const valeurs = ids.map((id) => profilInt(doc, `#carac #${id}`));
    if (!paragraphe || !race || dtb <= 0 || valeurs.includes(undefined)) return;

    const [att, attP, attM, esq, esqP, esqM, deg, degP, degM, reg, regP, regM,
        arm, armP, armM, vue, vueP, vueM, pv, pvPm, rmTotal, mmTotal] = valeurs;

    // v1 budgets the troll's build from the base caracs; each race has one off-by-one.
    const amelioDtb = dtb > 555
        ? Math.floor((21 - Math.sqrt(8 * dtb / 3 - 1479)) / 2)
        : 10 + Math.ceil((555 - dtb) / 2.5);
    let amelioPv = Math.floor(pv / 10) - 3;
    let amelioVue = vue - 3;
    let amelioAtt = att - 3;
    let amelioEsq = esq - 3;
    let amelioDeg = deg - 3;
    let amelioReg = reg - 1;
    let amelioArm = arm - 1;
    if (race === 'darkling') amelioReg--;
    if (race === 'durakuir') amelioPv--;
    if (race === 'kastar') amelioDeg--;
    if (race === 'skrim') amelioAtt--;
    if (race === 'tomawak') amelioVue--;

    const url = `${PROFIL_ANATROLL_URL}|r=${race}|dla=${amelioDtb}|pv=${amelioPv},${pvPm},0`
        + `|vue=${amelioVue},${vueP},${vueM}|att=${amelioAtt},${attP},${attM}|esq=${amelioEsq},${esqP},${esqM}`
        + `|deg=${amelioDeg},${degP},${degM}|reg=${amelioReg},${regP},${regM}|arm=${amelioArm},${armP},${armM}`
        + `|mm=${mmTotal}|rm=${rmTotal}|`
        + profilTalentTokens(doc).map((token) => `${token}|`).join('');
    paragraphe.append(' - ', app.ui.el('a', {
        text: 'Anatrolliser',
        attr: { href: url, target: '_blank' },
    }));
}

/** v1 `setInfosExp`: target level and remaining PX in one small line, per-day figures in parentheses. */
function profilRenderExp(doc) {
    const niveau = profilInt(doc, '#exp #niv');
    const ligne = doc.querySelector('#exp #niv')?.closest('tr');
    if (niveau !== undefined && ligne) {
        const px = (profilInt(doc, '#exp #px') ?? 0)
            + (profilInt(doc, '#exp #px_perso') ?? 0)
            - 2 * niveau;
        profilDetailRow(ligne, '[MZ] Cibles',
            `Niveau ${Math.ceil((2 * niveau - 10) / 3)} minimum pour gagner des PX.`,
            { colspan: '2' });
        if (px >= 0) doc.querySelector('#msgentrainer')?.append(`\u00a0Il vous restera ${px} PX.`);
    }

    const jours = profilJoursDansHall(doc);
    if (jours === undefined) return;

    const pi = (profilInt(doc, '#exp #pitot') ?? 0)
        + (profilInt(doc, '#exp #px') ?? 0)
        + (profilInt(doc, '#exp #px_perso') ?? 0);
    doc.querySelector('#exp #pitot')?.append(` (${Math.round(10 * pi / jours) / 10} PI/jour)`);

    for (const [selector, libelle] of [['#exp #kill', 'kill'], ['#exp #mort', 'mort']]) {
        const nombre = profilInt(doc, selector);
        // Zero kills or deaths would show an infinite ratio.
        if (nombre === undefined || nombre === 0) continue;
        doc.querySelector(selector)?.append(` (${Math.round(10 * jours / nombre) / 10} jours/${libelle})`);
    }
}

/** Page additions only; the storage snapshot above is independent, so failing here loses nothing. */
function profilRender(ctx) {
    profilRenderCaracs(document);
    profilRenderDescription(document);
    profilRenderLieux(document);
    profilRenderExp(document);
    profilRenderAnatrolliseur(document);
    profilRenderFatigue(document);
    profilRenderVie(document);
    profilRenderTalents(document);
    // v1 also ran the accelerated mode last: it adds a lot of DOM.
    profilRenderAccel(document, ctx);
}

app.register({
    id: 'profil',
    group: 'profil',
    handlers: [
        {
            id: 'profil/caracs',
            // Prefix match: covers Play_profil and Play_profil2.
            match: (page) => page.is('MH_Play/Play_profil'),
            phase: PHASE.parse,
            guards: ['troll'],
            run: profilSave,
        },
        {
            id: 'profil/render',
            match: (page) => page.is('MH_Play/Play_profil'),
            phase: PHASE.render,
            guards: [],
            run: profilRender,
        },
        {
            // v1 `do_menu` → `updateData`: the menu carries the current DLA on every page,
            // so a turn change is seen even when the profile is never opened.
            id: 'profil/dla',
            match: (page) => page.is('MH_Play/Play_menu'),
            phase: PHASE.parse,
            guards: [],
            run: (ctx) => profilTrackDla(
                profilDate(document.querySelector('#DLA_xyn')?.textContent),
                ctx.numTroll ?? storedNumTroll(app.storage)),
        },
    ],
});
