/** *****************************************************************************
 *  Bonus/malus: cumulative per-turn summary with decumulation on Play_BM,
 *  plus fatigue BM refresh at TurnStart for the profile/Kastar mode.
 *******************************************************************************/

const BM_FATIGUE_KEY = 'bm.fatigue';
const BM_DETAIL_KEY = 'bm.detail';
const BM_HIDE_LIST_KEY = 'bm.hide_list';
const BM_CARAC_ORDER = Object.freeze([
    'ATT', 'ESQ', 'DEG', 'REG', 'Vue', 'TOUR', 'PV', 'Armure', 'RM', 'MM',
    'Concentration', 'Fatigue', "Dés d'attaque", 'Dés de dégâts',
]);

function bmAff(value) {
    return value >= 0 ? `+${value}` : `${value}`;
}

/** v1 `decumul`: repeated effects lose value by count, but keep at least ±1. */
function bmDecumul(base, count) {
    let reduced;
    if (!count || count < 2) reduced = base;
    else if (count === 2) reduced = Math.trunc(0.67 * base);
    else if (count === 3) reduced = Math.trunc(0.40 * base);
    else if (count === 4) reduced = Math.trunc(0.25 * base);
    else if (count === 5) reduced = Math.trunc(0.15 * base);
    else reduced = Math.trunc(0.1 * base);
    return base < 0 ? Math.min(-1, reduced) : Math.max(1, reduced);
}

/** Known caracs first in v1's display order, unknown ones after them. */
function bmCompareCaracs(a, b) {
    const rank = (carac) => {
        const index = BM_CARAC_ORDER.indexOf(carac);
        return index === -1 ? BM_CARAC_ORDER.length : index;
    };
    return rank(a) - rank(b);
}

/** Parse "CARAC : -6" or "DEG : +0\-5"; the value after a backslash wins. */
function bmEffectValue(part) {
    const match = part.match(/(-?\d+)(\\([+-]?\d+))?/);
    if (!match) return undefined;
    return Number(match[2] === undefined ? match[1] : match[3]);
}

/** Normalise parsed rows into v1's effect shape, including duration grouping. */
function bmEffects(listEffets) {
    const effects = [];
    const durees = new Set();
    for (const source of listEffets) {
        const duree = source.duree == null ? 1 : Number(source.duree);
        let nom = `${source.nom ?? ''}${source.phymag ?? ''}`;
        // Amnesia is a capacity but must not be decumulated.
        if (nom.includes('Amnésie')) nom = 'pasdedecumul';

        const effect = { duree, nom, type: undefined, caracs: {} };
        for (const part of source.effets ?? []) {
            const colon = part.indexOf(':');
            if (colon === -1) continue;
            const carac = part.substring(0, colon).trim();
            if (!carac) continue;
            if (carac === 'ATT' || carac === 'DEG' || carac === 'Armure') {
                effect.type = source.phymag;
            }
            const value = bmEffectValue(part);
            if (value === undefined) continue;
            effect.caracs[carac] = value;
            durees.add(duree);
        }
        effects.push(effect);
    }
    return { effects, durees: [...durees].sort((a, b) => b - a) };
}

/** Compute each duration's detail/summary rows and the fatigue BM string. */
function bmAnalyze(listEffets) {
    const { effects, durees } = bmEffects(listEffets);
    const rows = [];
    let fatigue = '';

    for (const tour of durees) {
        const effectsThisTurn = {};
        const decumuls = {};
        for (const effect of effects) {
            if (effect.duree < tour) continue;
            const nom = effect.nom;
            if (nom !== 'pasdedecumul') {
                decumuls[nom] = (decumuls[nom] ?? 0) + 1;
            }
            for (const [carac, value] of Object.entries(effect.caracs)) {
                if (carac === 'ATT' || carac === 'DEG' || carac === 'Armure') {
                    if (!effectsThisTurn[carac]) effectsThisTurn[carac] = { Physique: 0, Magique: 0 };
                    const bm = nom === 'pasdedecumul' ? value : bmDecumul(value, decumuls[nom]);
                    const type = effect.type;
                    effectsThisTurn[carac][type] = (effectsThisTurn[carac][type] ?? 0) + bm;
                } else {
                    if (!effectsThisTurn[carac]) effectsThisTurn[carac] = 0;
                    let bm;
                    if (nom === 'pasdedecumul' || carac === 'Fatigue') {
                        bm = value;
                    } else if (carac === 'TOUR') {
                        // MH durations are stored in half-minutes.
                        bm = bmDecumul(2 * value, decumuls[nom]) / 2;
                    } else {
                        bm = bmDecumul(value, decumuls[nom]);
                    }
                    effectsThisTurn[carac] += bm;
                }
            }
        }

        let detail = '';
        let summary = '';
        for (const carac of Object.keys(effectsThisTurn).sort(bmCompareCaracs)) {
            let text = '';
            switch (carac) {
                case 'ATT':
                case 'DEG':
                case 'Armure': {
                    const phy = effectsThisTurn[carac].Physique;
                    const mag = effectsThisTurn[carac].Magique;
                    if (phy || mag) detail += ` | ${carac} : ${bmAff(phy)}\\${bmAff(mag)}`;
                    if (phy + mag) summary += ` | ${carac} : ${bmAff(phy + mag)}`;
                    break;
                }
                case 'TOUR':
                    text = effectsThisTurn[carac] ? ` | TOUR : ${bmAff(effectsThisTurn[carac])} min` : '';
                    break;
                case 'Fatigue':
                    fatigue += `${tour}-${effectsThisTurn[carac]};`;
                    // fall through: fatigue is part of the displayed summary too
                case 'PV':
                case 'PVMax':
                case 'ESQ':
                case 'REG':
                case 'Vue':
                case 'VUE':
                case 'Voir le Caché':
                    text = effectsThisTurn[carac] ? ` | ${carac} : ${bmAff(effectsThisTurn[carac])}` : '';
                    break;
                default:
                    text = effectsThisTurn[carac] ? ` | ${carac} : ${bmAff(effectsThisTurn[carac])} %` : '';
            }
            if (text) {
                detail += text;
                summary += text;
            }
        }
        if (!detail) continue;
        rows.push({
            tour,
            detail: detail.substring(3),
            summary: summary ? summary.substring(3) : 'Aucun effet',
            label: tour > 1 ? `${tour} Tours` : `${tour} Tour`,
        });
    }
    return { rows, fatigue };
}

function bmSaveFatigue(fatigue) {
    if (fatigue) app.storage.troll.set(BM_FATIGUE_KEY, fatigue);
    else app.storage.troll.remove(BM_FATIGUE_KEY);
}

/** v1 `MZ_traiteMalus`: parse the `#bmm` table body for `bmAnalyze`. */
function bmParseRow(tr) {
    if (!tr.cells || tr.cells.length < 5) return undefined;
    const duree = (tr.cells[4].textContent ?? '').match(/\d+/);
    return {
        nom: (tr.cells[0].textContent ?? '').trim(),
        effets: (tr.cells[1].textContent ?? '').split(' | '),
        phymag: (tr.cells[3].textContent ?? '').trim(),
        duree: duree ? Number(duree[0]) : undefined,
    };
}

function bmHelpRow(tfoot) {
    for (const tr of tfoot.rows ?? []) {
        for (const td of tr.cells ?? []) {
            for (const node of td.childNodes ?? []) {
                if (node.nodeType === 3 && node.nodeValue.includes('décumul')) return tr;
            }
        }
    }
    return undefined;
}

/** Re-read `childNodes[2]` per row to keep v1's reversed, earliest-fade-first order. */
function bmInsertFooterRow(tfoot, tr) {
    const before = tfoot.childNodes[2];
    if (before) tfoot.insertBefore(tr, before);
    else tfoot.append(tr);
}

function bmRenderRows(table, rows, detailVisible) {
    const tfoot = table.tFoot ?? document.getElementsByTagName('tfoot')[0];
    if (!tfoot) return { tfoot: undefined, detailRows: [], summaryRows: [] };

    const thead = table.tHead ?? document.getElementsByTagName('thead')[0];
    const hiddenHeaders = [...(thead?.querySelectorAll?.('th') ?? [])]
        .filter((th) => th.style?.display === 'none').length;
    const colSpan = 4 - hiddenHeaders;
    const detailRows = [];
    const summaryRows = [];

    for (const row of rows) {
        const detail = app.ui.el('tr', {
            class: 'mh_tdpage BilanDetail',
            style: detailVisible ? undefined : { display: 'none' },
        });
        const detailTd = app.ui.el('td', { text: row.detail });
        detailTd.colSpan = colSpan;
        detail.append(detailTd, app.ui.el('td', { text: row.label, style: { textAlign: 'right' } }));
        bmInsertFooterRow(tfoot, detail);
        detailRows.push(detail);

        const summary = app.ui.el('tr', {
            class: 'mh_tdpage BilanSomme',
            style: detailVisible ? { display: 'none' } : undefined,
        });
        const summaryTd = app.ui.el('td', { text: row.summary });
        summaryTd.colSpan = colSpan;
        summary.append(summaryTd, app.ui.el('td', { text: row.label, style: { textAlign: 'right' } }));
        bmInsertFooterRow(tfoot, summary);
        summaryRows.push(summary);
    }
    return { tfoot, detailRows, summaryRows };
}

function bmWireList(table, tbody, tfoot, store) {
    const thead = table.tHead ?? document.getElementsByTagName('thead')[0];
    const rows = [...tbody.rows];
    const helpRow = tfoot ? bmHelpRow(tfoot) : undefined;
    if (helpRow) helpRow.id = 'trhelp';

    let hidden = store.get(BM_HIDE_LIST_KEY) === true;
    const apply = (next, persist) => {
        hidden = next;
        for (const tr of rows) tr.style.display = hidden ? 'none' : '';
        if (thead) thead.style.display = hidden ? 'none' : '';
        if (helpRow) helpRow.style.display = hidden ? 'none' : '';
        if (persist) store.set(BM_HIDE_LIST_KEY, hidden);
    };

    const title = document.getElementById('MHTitreH2');
    if (title) {
        title.style.cursor = 'pointer';
        title.addEventListener('click', () => apply(!hidden, true));
    }
    apply(hidden, false);
}

function runBmPage(ctx) {
    const table = document.getElementById('bmm');
    const tbody = table?.tBodies?.[0];
    if (!table || !tbody) {
        ctx.log.info('Bonus/Malus : table #bmm introuvable');
        return;
    }

    const listEffets = [...tbody.rows].map(bmParseRow).filter(Boolean);
    const { rows, fatigue } = bmAnalyze(listEffets);
    bmSaveFatigue(fatigue);

    const store = app.storage.troll;
    let detailVisible = store.get(BM_DETAIL_KEY) !== false;
    const { tfoot, detailRows, summaryRows } = bmRenderRows(table, rows, detailVisible);

    const applyDetail = (visible, persist) => {
        detailVisible = visible;
        for (const tr of detailRows) tr.style.display = visible ? '' : 'none';
        for (const tr of summaryRows) tr.style.display = visible ? 'none' : '';
        if (persist) store.set(BM_DETAIL_KEY, visible);
    };
    if (tfoot) {
        tfoot.style.cursor = 'pointer';
        tfoot.addEventListener('click', () => applyDetail(!detailVisible, true));
    }
    bmWireList(table, tbody, tfoot, store);
}

/** v1 `MZ_loadBMFatigueTurnstart`: refresh `bm.fatigue` from TurnStart's active effects. */
function runBmTurnStart() {
    const title = document.getElementById('BMEncours');
    if (!title) return;

    const listEffets = [];
    for (const li of title.parentNode?.querySelectorAll?.('li') ?? []) {
        const text = typeof li.innerText === 'string' ? li.innerText : li.textContent ?? '';
        const match = text.match(/(.*) *\([^\)]*(Fatigue *:* *[\-\+]*\d+)[ :\)]+(\d+) *tour/i);
        if (!match) continue;
        listEffets.push({
            effets: [match[2]],
            phymag: 'Physique', // fake: fatigue effects have no physical/magic type
            duree: Number.parseInt(match[3], 10),
            nom: match[1].trim(),
        });
    }
    const { fatigue } = bmAnalyze(listEffets);
    bmSaveFatigue(fatigue);
}

app.register({
    id: 'bm',
    group: 'malus',
    handlers: [
        {
            id: 'bm/page',
            match: (page) => page.is('MH_Play/Play_BM'),
            phase: PHASE.render,
            guards: ['troll'],
            run: runBmPage,
        },
        {
            id: 'bm/turn-start',
            match: (page) => page.is('MH_Play/TurnStart'),
            phase: PHASE.parse,
            guards: ['troll'],
            run: runBmTurnStart,
        },
    ],
});
