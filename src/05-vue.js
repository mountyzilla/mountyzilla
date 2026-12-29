/** *****************************************************************************
 *  Vue: extract the MH view tables into one plain snapshot per troll
 *  (`v2.<troll>.vue`) so other pages can use view data. No rendering yet:
 *  CDM, tactical, SCIZ and the rest build on this model.
 *******************************************************************************/

const VUE_TYPES = ['monstres', 'trolls', 'tresors', 'champignons', 'lieux', 'cenotaphes'];
const VUE_SNAPSHOT_KEY = 'vue';
const VUE_SOURCE_SCIZ = 'sciz';
const VUE_SOURCE_CDM = 'mz:cdm';
const VUE_LIFEBAR_STYLE_ID = 'mz-vue-lifebar-style';
const VUE_RACES = { t: 'Tomawak', k: 'Kastar', d: 'Durakuir', s: 'Skrim', n: 'Nkrwapu', g: 'Darkling' };

/** MH's JSON globals, when the userscript shares the page context. */
function vueMhJson(type) {
    switch (type) {
        case 'monstres': return typeof json_monstres !== 'undefined' ? json_monstres : undefined;
        case 'trolls': return typeof json_trolls !== 'undefined' ? json_trolls : undefined;
        case 'tresors': return typeof json_tresors !== 'undefined' ? json_tresors : undefined;
        case 'champignons': return typeof json_champignons !== 'undefined' ? json_champignons : undefined;
        case 'lieux': return typeof json_lieux !== 'undefined' ? json_lieux : undefined;
        case 'cenotaphes': return typeof json_cenotaphes !== 'undefined' ? json_cenotaphes : undefined;
    }
}

function vueCellText(cell) {
    if (!cell) return '';
    return (typeof cell.innerText === 'string' ? cell.innerText : cell.textContent ?? '').trim();
}

/** Map MH column headers to cell indexes; hidden duplicates (e.g. Dist.) are skipped. */
function vueColumns(table) {
    const head = table.tHead?.rows?.[0];
    if (!head) return undefined;
    const columns = {};
    for (let i = 0; i < head.cells.length; i++) {
        const cell = head.cells[i];
        if (cell.style?.display === 'none') continue;
        const label = vueCellText(cell).toLowerCase().replace(/\s+/g, ' ').replace(/\.$/, '');
        switch (label) {
            case 'dist': if (columns.dist === undefined) columns.dist = i; break;
            case 'actions': if (columns.actions === undefined) columns.actions = i; break;
            case 'réf':
            case 'ref': if (columns.ref === undefined) columns.ref = i; break;
            case 'nom': if (columns.nom === undefined) columns.nom = i; break;
            case 'guilde': if (columns.guilde === undefined) columns.guilde = i; break;
            case 'x': if (columns.x === undefined) columns.x = i; break;
            case 'y': if (columns.y === undefined) columns.y = i; break;
            case 'n': if (columns.n === undefined) columns.n = i; break;
            case 'niv': if (columns.niv === undefined) columns.niv = i; break;
            case 'race': if (columns.race === undefined) columns.race = i; break;
        }
    }
    return columns;
}

function vueInt(text) {
    const match = String(text ?? '').match(/-?\d+/);
    return match ? Number.parseInt(match[0], 10) : undefined;
}

function vueRow(type, tr, columns, mhEntry) {
    const cell = (index) => (index === undefined ? undefined : tr.cells[index]);
    const id = vueInt(mhEntry?.value?.id ?? vueCellText(cell(columns.ref)));
    if (id === undefined) return undefined;

    let x;
    let y;
    let n;
    const xyn = tr.getAttribute?.('data-xyn');
    if (xyn) {
        [x, y, n] = xyn.split(';').map(vueInt);
    }
    if (x === undefined) x = vueInt(vueCellText(cell(columns.x)));
    if (y === undefined) y = vueInt(vueCellText(cell(columns.y)));
    if (n === undefined) n = vueInt(vueCellText(cell(columns.n)));

    const row = {
        id,
        nom: vueCellText(cell(columns.nom)),
        x,
        y,
        n,
    };

    if (type === 'trolls') {
        const niveauText = vueCellText(cell(columns.niv));
        let niveau = Number.parseInt(niveauText, 10);
        if (Number.isNaN(niveau)) niveau = Number.parseInt(niveauText.slice(1), 10);
        row.guilde = vueCellText(cell(columns.guilde));
        row.niveau = Number.isNaN(niveau) ? undefined : niveau;
        row.race = vueCellText(cell(columns.race))
            || VUE_RACES[niveauText.slice(0, 1).toLowerCase()];
    }
    return row;
}

/** Plain rows of one MH table; `ready` is false while MH's AJAX has not filled it yet. */
function vueExtractBlock(type) {
    const table = document.getElementById(`VUE_${type}`);
    if (!table) return { present: false, ready: true, rows: [], nodes: new Map() };
    const tbody = table.tBodies?.[0];
    if (!tbody) return { present: true, ready: false, rows: [], nodes: new Map() };
    const mhJson = vueMhJson(type);
    const ready = tbody.rows.length > 0 || Array.isArray(mhJson);
    if (!ready) return { present: true, ready: false, rows: [], nodes: new Map() };

    const columns = vueColumns(table);
    if (!columns) return { present: true, ready: false, rows: [], nodes: new Map() };
    const rows = [];
    const nodes = new Map();
    let index = 0;
    for (const tr of tbody.rows) {
        if (tr.cells.length < 5) continue; // empty-result or footable detail rows
        const row = vueRow(type, tr, columns, Array.isArray(mhJson) ? mhJson[index] : undefined);
        index++;
        if (row) {
            rows.push(row);
            nodes.set(`${type}:${row.id}`, tr);
        }
    }
    return { present: true, ready: true, rows, nodes };
}

/** Extract every present block; absent blocks are left out so they can be merged. */
function vueExtract() {
    const rows = {};
    const nodes = new Map();
    let present = false;
    let ready = true;
    for (const type of VUE_TYPES) {
        const block = vueExtractBlock(type);
        if (block.present) {
            present = true;
            rows[type] = block.rows;
            for (const [key, tr] of block.nodes) nodes.set(key, tr);
        }
        if (!block.ready) ready = false;
    }
    return { present, ready, rows, nodes };
}

function vueSnapshotSave(ctx) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => vueSnapshotTrack(ctx), { once: true });
        return;
    }
    vueSnapshotTrack(ctx);
}

/** Find or create one row so enrichers compose on the same object. */
function vueUpsert(model, type, id, base) {
    const key = `${type}:${id}`;
    let row = model.get(key);
    if (!row) {
        row = { id, type, base: base ?? {}, enrich: {}, detail: {} };
        model.set(key, row);
    }
    if (!row.enrich) row.enrich = {};
    if (!row.detail) row.detail = {};
    return row;
}

/** MH SQL dates are local time, like v1's SQLDateToObject; ISO offsets are honored. */
function vueTimestamp(value) {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value !== 'string' || value === '') return undefined;
    const sql = value.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})$/);
    if (sql) {
        const [, year, month, day, hours, minutes, seconds] = sql;
        const time = new Date(
            Number(year), Number(month) - 1, Number(day),
            Number(hours), Number(minutes), Number(seconds),
        ).getTime();
        return Number.isNaN(time) ? undefined : time;
    }
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? undefined : parsed;
}

/** A newer source wins; equal timestamps prefer SCIZ, otherwise keep the first writer. */
function vueEnrichWins(next, current) {
    if (!current) return true;
    if (next.updatedAt !== undefined || current.updatedAt !== undefined) {
        if (next.updatedAt === undefined) return false;
        if (current.updatedAt === undefined) return true;
        if (next.updatedAt !== current.updatedAt) return next.updatedAt > current.updatedAt;
    }
    return next.source === VUE_SOURCE_SCIZ && current.source !== VUE_SOURCE_SCIZ;
}

/** Resolve enrichment fields on write into canonical `{ value, updatedAt, source }` cells. */
function vueMergeEnrich(row, { source, updatedAt, values }) {
    if (!row.enrich) row.enrich = {};
    const at = vueTimestamp(updatedAt);
    for (const [key, value] of Object.entries(values ?? {})) {
        if (value === undefined || value === null) continue;
        const current = row.enrich[key];
        if (!vueEnrichWins({ source, updatedAt: at }, current)) continue;
        row.enrich[key] = { value, updatedAt: at, source };
    }
}

function vueEnrichValue(row, key) {
    return row.enrich?.[key]?.value;
}

/** Keep raw source payloads out of `enrich`; they are looked up by detail key. */
function vueSetDetail(row, source, payload) {
    if (!row.detail) row.detail = {};
    if (payload === undefined || payload === null) delete row.detail[source];
    else row.detail[source] = payload;
}

/** In-memory row model: MH's plain values, resolved enrich fields, and raw source details. */
function vueRowsUpdate(model, extractedRows, nodes) {
    for (const type of VUE_TYPES) {
        for (const { id, ...base } of extractedRows[type] ?? []) {
            const key = `${type}:${id}`;
            const row = vueUpsert(model, type, id, base);
            row.base = base;
            const tr = nodes?.get(key);
            if (tr) row.tr = tr;
        }
    }
}

const VUE_CDM_COLORS = { cdm: 'blue', stat: 'purple', statV1: 'orange' };
const VUE_POPUP_ID = 'mz-vue-popup';

/** Same display as v1's mkMinMaxHTML, without the HTML span. */
function vueMinMax(value) {
    if (!value) return '';
    if (value.min === undefined) return value.max === undefined ? '' : `\u2A7D${value.max}`;
    if (value.max === undefined) return `\u2A7E${value.min}`;
    if (value.min === value.max) return String(value.min);
    return `${value.min}-${value.max}`;
}

function vueHeaderLabel(cell) {
    return vueCellText(cell).toLowerCase().replace(/\s+/g, ' ').replace(/\.$/, '');
}

/** Insert "Niv." before Ref once; MH may re-render the header, so this is idempotent. */
function vueEnsureMonsterLevelHeader(table) {
    const head = table.tHead?.rows?.[0];
    if (!head || head.querySelector('th.mz-vue-niv')) return;
    const cells = [...head.cells];
    const ref = cells.findIndex((cell) => ['réf', 'ref'].includes(vueHeaderLabel(cell)));
    if (ref === -1) return;
    const th = app.ui.el('th', {
        class: 'mz-vue-niv',
        text: 'Niv.',
        style: { display: 'table-cell', width: '15px', fontWeight: 'normal' },
    });
    if (cells[ref].className) th.className += ` ${cells[ref].className}`;
    head.insertBefore(th, cells[ref]);
}

/** Ref cell index for this row, allowing for a row that has not received the level cell yet. */
function vueMonsterRefCellIndex(table, tr) {
    const head = table.tHead?.rows?.[0];
    if (!head) return undefined;
    const headCells = [...head.cells];
    const ref = headCells.findIndex((cell) => ['réf', 'ref'].includes(vueHeaderLabel(cell)));
    if (ref === -1) return undefined;
    const level = headCells.findIndex((cell) => cell.classList.contains('mz-vue-niv'));
    if (level === -1 || tr.querySelector('td.mz-vue-niv')) return ref;
    return level < ref ? ref - 1 : ref;
}

/** One level cell per monster row, inserted before Ref and coloured like its row. */
function vueMonsterLevelCell(row) {
    const tr = row.tr;
    if (!tr?.isConnected) return undefined;
    const table = tr.closest('table');
    if (!table) return undefined;
    const existing = tr.querySelector('td.mz-vue-niv');
    if (existing) return existing;
    vueEnsureMonsterLevelHeader(table);
    const refIndex = vueMonsterRefCellIndex(table, tr);
    if (refIndex === undefined) return undefined;
    const ref = tr.cells[refIndex];
    if (!ref) return undefined;
    const td = app.ui.el('td', { class: 'mz-vue-niv', style: { display: 'table-cell', width: '20px' } });
    if (ref.className) td.className += ` ${ref.className}`;
    const background = tr.style.backgroundColor || ref.style.backgroundColor;
    if (background) td.style.backgroundColor = background;
    ref.parentNode.insertBefore(td, ref);
    return td;
}

function vueLineBreakNodes(text) {
    return String(text).split('\n').flatMap((line, index) => (index > 0 ? [app.ui.el('br'), line] : [line]));
}

/** Each power line: description before "- Affecte" is italic, targets stay normal. */
function vuePouvoirNodes(text) {
    return String(text).split('\n').flatMap((line, index) => {
        const nodes = index > 0 ? [app.ui.el('br')] : [];
        const marker = line.search(/-\s*Affecte/i);
        if (marker <= 0) return [...nodes, line];
        nodes.push(
            app.ui.el('span', { style: { fontStyle: 'italic' } }, line.slice(0, marker)),
            line.slice(marker),
        );
        return nodes;
    });
}

function vueCdmRow(label, value, formatValue = vueLineBreakNodes) {
    if (value === undefined || value === null || value === '') return null;
    const mobile = !app.ui.isDesktop;
    return app.ui.el('tr', { class: 'mh_tdpage' }, [
        app.ui.el('td', {
            class: 'mh_tdtitre',
            text: label,
            style: {
                padding: '5px',
                ...(mobile ? { backgroundColor: '#f1f1f1' } : {}),
            },
        }),
        app.ui.el('td', {
            class: 'mh_tdpage',
            style: { overflowWrap: 'anywhere', padding: '5px' },
        }, formatValue(String(value))),
    ]);
}

function vueMinMaxPresent(value) {
    return !!value && (value.min !== undefined || value.max !== undefined);
}

function vueCdmMinMax(label, value, unit) {
    if (!value || (value.min === undefined && value.max === undefined)) return null;
    const text = vueMinMax(value);
    return vueCdmRow(label, unit ? `${text} ${unit}` : text);
}

/** PX gained by killing a monster of this level, from the stored troll level. */
function vueKillPx(level, trollNiveau) {
    if (level === undefined || trollNiveau === undefined) return undefined;
    return Math.max(0, 10 + 3 * level - 2 * trollNiveau);
}

/** Map an MZ CdM fiche to canonical French enrichment fields. */
function vueCdmValeurs(fiche) {
    const flag = (value) => (value === undefined || value === null ? undefined : Boolean(value));
    const cdm = fiche ?? {};
    return {
        niveau: cdm.niv,
        famille: cdm.fam,
        pouvoir: cdm.pouv,
        porteePouvoir: cdm.portpouv,
        pv: cdm.pv,
        attaque: cdm.att,
        esquive: cdm.esq,
        degats: cdm.deg,
        regeneration: cdm.reg,
        armurePhysique: cdm.armP,
        armureMagique: cdm.armM,
        armure: cdm.arm,
        mm: cdm.MM,
        rm: cdm.RM,
        vue: cdm.vue,
        duree: cdm.duree,
        blessure: cdm.bless,
        attaquesParTour: cdm.nb_att,
        attaqueMagique: flag(cdm.attm),
        attaqueDistance: flag(cdm.attd),
        vitesse: cdm.vit,
        equipement: cdm.charg,
        sangFroid: cdm.sangf,
        bonusMalus: cdm.bm,
        levite: flag(cdm.vole),
        voitCache: flag(cdm.vlc),
        generationPhoenix: cdm.gen,
    };
}

/** Raw CDM values with resolved canonical cells overriding them when present. */
function vueCdmResolved(cdm, row) {
    const values = vueCdmValeurs(cdm);
    if (!row?.enrich) return values;
    for (const key of Object.keys(values)) {
        if (row.enrich[key]) values[key] = row.enrich[key].value;
    }
    return values;
}

/** v1 `MZ_getPVsRestants`: remaining PV range from max PV and the wound percentage. */
function vuePvsRestants(pv, bless) {
    if (bless == 95) return { min: 1, max: Math.floor(pv.max / 20) };
    if (bless == 5) return { min: Math.floor(pv.min * 19 / 20), max: pv.max };
    return {
        min: Math.ceil(pv.min * (95 - bless) / 100),
        max: Math.floor(pv.max * (105 - bless) / 100),
    };
}

/** v1 `MZ_tab_carac_mkBlessureTexte`: wound, remaining PV, and the time of the CdM. */
function vueBlessureText(values, cdm) {
    if (values.blessure === undefined || values.blessure === null) return undefined;
    let text = `${values.blessure}%`;
    if (values.blessure > 0 && values.pv?.min && values.pv?.max) {
        const rest = vuePvsRestants(values.pv, values.blessure);
        text += ` (${rest.min}-${rest.max})`;
    }
    if (cdm.timegmt) text += ` le ${new Date(cdm.timegmt * 1000).toLocaleString('fr-FR')}`;
    return text;
}

/** Level cell plus estimated PX kill gain when the profile level is known. */
function vueNiveauText(niveau) {
    const level = vueMinMax(niveau);
    if (!level) return undefined;
    let trollNiveau;
    try { trollNiveau = app.storage.troll.get('profil')?.niveau; } catch { /* troll unknown */ }
    if (trollNiveau === undefined) return `${level} → ? (visitez le profil privé)`;
    const px = {
        min: vueKillPx(niveau?.min, trollNiveau),
        max: vueKillPx(niveau?.max, trollNiveau),
    };
    const gain = vueMinMax(px);
    return gain ? `${level} → ${gain} PX` : level;
}

/** v1 `MZ_carac_build_nb_cmd_msg`, shown under the popup table. */
function vueCdmModeText(cdm) {
    if (!cdm?.Mode) return undefined;
    switch (cdm.Mode) {
        case 'cdm':
            return `fondé sur ${Number(cdm.nCdM)} CdM${cdm.nCdM > 1 ? 's' : ''} de ce monstre à cet âge`;
        case 'stat':
            return `fondé sur les statistiques de ${Number(cdm.nCdM)} CdM${cdm.nCdM > 1 ? 's' : ''} de ce monstre (même type, âge, template)`;
        case 'statV1':
            return 'fondé sur les statistiques anciennes (MZ V1)';
        case 'nom':
            return 'fondé sur le nom du monstre, pas de CdM';
        default:
            return `Mode ${cdm.Mode}`;
    }
}

/** v1 `arrayTalents`: the stored snapshot's talents, keyed like `getTalent`. */
function tactiqueTalents(profile) {
    const store = {};
    for (const [nom, levels] of Object.entries(profile?.talents ?? {})) {
        if (!Array.isArray(levels) || levels.length < 2) continue;
        const code = PROFIL_TALENT_CODES[profilEpure(nom)] ?? nom;
        const max = levels.length - 1;
        if (PROFIL_TALENT_LEVEL_CODES.has(code)) {
            for (let level = 1; level <= max; level++) store[code + level] = Number(levels[level]) || 0;
        } else {
            store[code] = Number(levels[max]) || 0;
        }
    }
    return store;
}

function tactiqueTalent(talents, nom, level) {
    const code = PROFIL_TALENT_CODES[profilEpure(nom)] ?? nom;
    const key = level === undefined ? code : `${code}${level}`;
    return Number(talents[key]) || 0;
}

/** Troll caracs and talents the tactical analysis reads, from the profile snapshot. */
function tactiqueProfile() {
    let profile;
    try { profile = app.storage.troll.get('profil'); } catch { return undefined; }
    const c = profile?.caracs;
    if (!c) return undefined;
    const num = (value) => Number.parseInt(value, 10);
    const caracs = {
        att: num(c.attaque),
        reg: num(c.regeneration),
        attBmp: num(c.attaqueBmp),
        attBmm: num(c.attaqueBmm),
        mm: num(c.mm),
        deg: num(c.degats),
        degBmp: num(c.degatsBmp),
        degBmm: num(c.degatsBmm),
        vue: num(c.vue),
        pvBase: num(c.pvBase),
        // v1 `esquive.nbattaques`: current-turn attacks already dodged.
        esq: Math.max(num(c.esquive), 10) - num(c.esquiveTour ?? 0),
        esqBonus: num(c.esquiveBmp) + num(c.esquiveBmm),
        arm: num(c.armure),
        armBmp: num(c.armureBmp),
        armBmm: num(c.armureBmm),
        vueBonus: num(c.vueBmp) + num(c.vueBmm),
    };
    const required = ['att', 'reg', 'attBmp', 'attBmm', 'mm', 'deg', 'degBmp', 'degBmm',
        'vue', 'pvBase', 'esq', 'esqBonus', 'arm', 'armBmp', 'armBmm', 'vueBonus'];
    if (!required.every((key) => Number.isFinite(caracs[key]))) return undefined;
    return { caracs, talents: tactiqueTalents(profile) };
}

/* v1 dice probability helpers, memoized like its cnp/coef_np caches. */
const TACTIQUE_CNP = [];
const TACTIQUE_COEFF = [];

function tactiqueCnp(n, k) {
    if (TACTIQUE_CNP[n]?.[k] != null) return TACTIQUE_CNP[n][k];
    if (!TACTIQUE_CNP[n]) TACTIQUE_CNP[n] = [];
    if (k === 0) {
        TACTIQUE_CNP[n][0] = 1;
        return 1;
    }
    const result = tactiqueCnp(n - 1, k - 1) * n / k;
    TACTIQUE_CNP[n][k] = result;
    return result;
}

function tactiqueCoeff(n, p) {
    if (n === 0 && p === 0) return 1;
    if (p > n * 3.5) p = 7 * n - p;
    if (TACTIQUE_COEFF[n]?.[p] != null) return TACTIQUE_COEFF[n][p];
    if (!TACTIQUE_COEFF[n]) TACTIQUE_COEFF[n] = [];
    const kmax = Math.floor((p - n) / 6);
    let x = 0;
    for (let k = 0; k <= kmax; k++) {
        x += (1 - 2 * (k % 2)) * tactiqueCnp(n, k) * tactiqueCnp(p - 6 * k - 1, n - 1);
    }
    TACTIQUE_COEFF[n][p] = x;
    return x;
}

function tactiqueChanceEsquiveParfaite(a, d, ba = 0, bd = 0) {
    let win = 0;
    let los = 0;
    for (let dd = d; dd <= 6 * d; dd++) {
        const cd = tactiqueCoeff(d, dd);
        for (let aa = a; aa <= 6 * a; aa++) {
            if (2 * Math.max(aa + ba, 0) < Math.max(dd + bd, 0)) win += cd * tactiqueCoeff(a, aa);
            else los += cd * tactiqueCoeff(a, aa);
        }
    }
    return Math.round(100 * win / (win + los));
}

function tactiqueChanceTouche(a, d, ba = 0, bd = 0) {
    let win = 0;
    let los = 0;
    if (a + ba > 6 * d + bd) return 100;
    if (6 * a + ba < d + bd) return 0;
    for (let dd = d; dd <= 6 * d; dd++) {
        const cd = tactiqueCoeff(d, dd);
        for (let aa = a; aa <= 6 * a; aa++) {
            if (Math.max(aa + ba, 0) > Math.max(dd + bd, 0)) win += cd * tactiqueCoeff(a, aa);
            else los += cd * tactiqueCoeff(a, aa);
        }
    }
    return Math.round(100 * win / (win + los));
}

function tactiqueChanceCritique(a, d, ba = 0, bd = 0) {
    let win = 0;
    let los = 0;
    if (a + ba > 2 * (6 * d + bd)) return 100;
    if (6 * a + ba < 2 * (d + bd)) return 0;
    for (let dd = d; dd <= 6 * d; dd++) {
        const cd = tactiqueCoeff(d, dd);
        for (let aa = a; aa <= 6 * a; aa++) {
            if (Math.max(aa + ba, 0) > 2 * Math.max(dd + bd, 0)) win += cd * tactiqueCoeff(a, aa);
            else los += cd * tactiqueCoeff(a, aa);
        }
    }
    return Math.round(100 * win / (win + los));
}

/**
 * v1 `analyseTactique`: one row per troll attack plus the monster's, sorted by
 * damage, as [label, perfect dodge, hit, crit, damage, dodge mod, armour mod, mastery].
 */
function tactiqueAttaques(cdm, values, caracs, talents, nom, dist) {
    try {
        const { att, reg, attBmp, attBmm, mm, deg, degBmp, degBmm, vue, pvBase,
            esq, esqBonus, arm, armBmp, armBmm, vueBonus } = caracs;
        let modEsq = '';
        let modArm = '';
        let modMag = '';
        let noDamageReduction = false;
        let esqM = 0;
        let attM = 0;
        let armMMag = 0;
        let armMPhy = 0;
        let armMTot = 0;
        let degM = 0;
        let coeffSeuil = 0.95;

        if (values.esquive) {
            if (values.esquive.min != null && values.esquive.max != null) {
                esqM = Math.ceil((values.esquive.min + values.esquive.max) / 2);
            } else if (values.esquive.max != null) {
                esqM = values.esquive.max;
                modEsq = '<';
                modArm = '<';
                modMag = '<';
            }
        }
        if (values.attaque) {
            if (values.attaque.min != null && values.attaque.max != null) {
                attM = Math.ceil((values.attaque.min + values.attaque.max) / 2);
            } else if (values.attaque.max != null) {
                attM = values.attaque.max;
            }
        }
        if (values.armureMagique) {
            if (values.armureMagique.min != null && values.armureMagique.max != null) {
                armMMag = Math.ceil((values.armureMagique.min + values.armureMagique.max) / 2);
            } else if (values.armureMagique.max != null) {
                armMMag = values.armureMagique.max;
                modArm = '<';
            }
            if (values.armurePhysique) {
                if (values.armurePhysique.min != null && values.armurePhysique.max != null) {
                    armMPhy = Math.ceil((values.armurePhysique.min + values.armurePhysique.max) / 2);
                } else if (values.armurePhysique.max != null) {
                    armMPhy = values.armurePhysique.max;
                    modArm = '<';
                }
                armMTot = armMMag + armMPhy;
            } else {
                armMTot = armMMag;
            }
        } else if (values.armure) {
            if (values.armure.min != null && values.armure.max != null) {
                armMTot = Math.ceil((values.armure.min + values.armure.max) / 2);
                armMMag = armMTot; // worst case
            } else if (values.armure.max != null) {
                armMTot = values.armure.max;
                armMMag = armMTot;
                modArm = '<';
            }
        }
        if (values.degats) {
            if (values.degats.min != null && values.degats.max != null) {
                degM = Math.ceil((values.degats.min + values.degats.max) / 2);
            } else if (values.degats.max != null) {
                degM = values.degats.max;
            }
        }
        if (values.rm) {
            if (values.rm.min != null && values.rm.max != null) {
                const rmM = Math.ceil((values.rm.min + values.rm.max) / 2);
                const v = rmM / mm;
                const seuil = rmM < mm
                    ? Math.max(10, Math.floor(v * 50))
                    : Math.min(90, Math.floor(100 - 50 / v));
                coeffSeuil = (200 - seuil) / 200;
            }
            modMag = '<';
            noDamageReduction = true;
        }

        const attacks = [];
        let esqParf = tactiqueChanceEsquiveParfaite(att, esqM, attBmp + attBmm, 0);
        let touche = tactiqueChanceTouche(att, esqM, attBmp + attBmm, 0);
        let crit = tactiqueChanceCritique(att, esqM, attBmp + attBmm, 0);
        let degats = ((touche - crit) * Math.max(deg * 2 + degBmp + degBmm - armMTot, 1)
            + crit * Math.max(Math.floor(deg * 1.5) * 2 + degBmp + degBmm - armMTot, 1)) / 100;
        attacks.push(['Attaque normale', esqParf, touche, crit, degats, modEsq, modArm, 100]);

        let pour = tactiqueTalent(talents, 'Vampirisme');
        if (pour > 0) {
            esqParf = Math.round(tactiqueChanceEsquiveParfaite(Math.floor(deg * 2 / 3), esqM, attBmm, 0) * pour / 100);
            touche = Math.round(tactiqueChanceTouche(Math.floor(deg * 2 / 3), esqM, attBmm, 0) * pour / 100);
            crit = Math.round(tactiqueChanceCritique(Math.floor(deg * 2 / 3), esqM, attBmm, 0) * pour / 100);
            degats = Math.round(coeffSeuil * ((touche - crit) * Math.max(deg * 2 + degBmm, 1)
                + crit * Math.max(Math.floor(deg * 1.5) * 2 + degBmm - armMMag, 1))) / 100;
            attacks.push(['Vampirisme', esqParf, touche, crit, degats, modEsq, modMag, pour]);
        }
        pour = tactiqueTalent(talents, 'Siphon des âmes');
        if (pour > 0) {
            esqParf = Math.round(tactiqueChanceEsquiveParfaite(att, esqM, attBmm, 0) * pour / 100);
            touche = Math.round(tactiqueChanceTouche(att, esqM, attBmm, 0) * pour / 100);
            crit = Math.round(tactiqueChanceCritique(att, esqM, attBmm, 0) * pour / 100);
            degats = ((touche - crit) * Math.max(reg * 2 + degBmm, 1)
                + crit * Math.max(Math.floor(reg * 1.5) * 2 + degBmm - armMMag, 1)) / 100;
            attacks.push(['Siphon des âmes', esqParf, touche, crit, degats, modEsq, modMag, pour]);
        }
        pour = tactiqueTalent(talents, 'Botte Secrète');
        if (pour > 0) {
            const attackDice = Math.floor(2 * att / 3);
            const bonus = Math.floor((attBmp + attBmm) / 2);
            esqParf = Math.round(tactiqueChanceEsquiveParfaite(attackDice, esqM, bonus, 0) * pour / 100);
            touche = Math.round(tactiqueChanceTouche(attackDice, esqM, bonus, 0) * pour / 100);
            crit = Math.round(tactiqueChanceCritique(attackDice, esqM, bonus, 0) * pour / 100);
            degats = Math.round((touche - crit) * Math.max(Math.floor(deg / 2) * 2 + Math.floor((degBmp + degBmm) / 2) - Math.floor(armMTot / 2), 1)
                + crit * Math.max(Math.floor(deg * 1.5 / 2) * 2 + Math.floor((degBmp + degBmm) / 2) - Math.floor(armMTot / 2), 1)) / 100;
            attacks.push(['Botte Secrète', esqParf, touche, crit, degats, modEsq, modArm, pour]);
        }
        pour = tactiqueTalent(talents, 'Rafale Psychique');
        if (pour > 0) {
            esqParf = 0;
            touche = Math.round(100 * pour / 100);
            crit = 0;
            degats = Math.round(coeffSeuil * ((touche - crit) * Math.max(deg * 2 + degBmm, 1)
                + crit * Math.max(Math.floor(deg * 1.5) * 2 + degBmm - armMMag, 1))) / 100;
            attacks.push(['Rafale Psychique', esqParf, touche, crit, degats, '', noDamageReduction ? modMag : '', pour]);
        }
        pour = tactiqueTalent(talents, 'Explosion');
        if (pour > 0) {
            esqParf = 0;
            touche = Math.round(100 * pour / 100);
            crit = 0;
            degats = Math.round(coeffSeuil * ((touche - crit) * Math.max(Math.floor(1 + deg / 2 + pvBase / 20) * 2, 1)
                + crit * Math.max(Math.floor(Math.floor(1 + deg / 2 + pvBase / 20) * 1.5) * 2, 1))) / 100;
            attacks.push(['Explosion', esqParf, touche, crit, degats, '', noDamageReduction ? modMag : '', pour]);
        }
        pour = tactiqueTalent(talents, 'Projectile Magique');
        if (pour > 0) {
            esqParf = Math.round(tactiqueChanceEsquiveParfaite(vue, esqM, attBmm, 0) * pour / 100);
            touche = Math.round(tactiqueChanceTouche(vue, esqM, attBmm, 0) * pour / 100);
            crit = Math.round(tactiqueChanceCritique(vue, esqM, attBmm, 0) * pour / 100);
            degats = Math.round(coeffSeuil * ((touche - crit) * Math.max(Math.floor(vue / 2) * 2 + degBmm, 1)
                + crit * Math.max(Math.floor(Math.floor(vue / 2) * 1.5) * 2 + degBmm - armMMag, 1))) / 100;
            if (dist !== undefined) {
                const portee = talentPortee(vue + vueBonus);
                if (dist <= portee) degats = Math.round((degats + 2 * (portee - dist)) * 100) / 100;
                else degats = `${degats} (plus bonus de portée)`;
            } else {
                degats = `${degats} (plus bonus de portée)`;
            }
            attacks.push(['Projectile Magique', esqParf, touche, crit, degats, modEsq, modMag, pour]);
        }
        pour = tactiqueTalent(talents, 'Frénésie');
        if (pour > 0) {
            esqParf = Math.round(tactiqueChanceEsquiveParfaite(att, esqM, attBmm + attBmp, 0) * pour / 100);
            touche = Math.round(tactiqueChanceTouche(att, esqM, attBmm + attBmp, 0) * pour / 100);
            crit = Math.round(tactiqueChanceCritique(att, esqM, attBmm + attBmp, 0) * pour / 100);
            degats = Math.round((touche - crit) * 2 * Math.max(deg * 2 + degBmp + degBmm - armMTot, 1)
                + crit * 2 * Math.max(Math.floor(deg * 1.5) * 2 + degBmm + degBmp - armMTot, 1)) / 100;
            attacks.push(['Frénésie', esqParf, touche, crit, degats, modEsq, modArm, pour]);
        }
        pour = tactiqueTalent(talents, 'Charger');
        if (pour > 0) {
            esqParf = Math.round(tactiqueChanceEsquiveParfaite(att, esqM, attBmm + attBmp, 0) * pour / 100);
            touche = Math.round(tactiqueChanceTouche(att, esqM, attBmm + attBmp, 0) * pour / 100);
            crit = Math.round(tactiqueChanceCritique(att, esqM, attBmm + attBmp, 0) * pour / 100);
            degats = Math.round((touche - crit) * Math.max(deg * 2 + degBmp + degBmm - armMTot, 1)
                + crit * Math.max(Math.floor(deg * 1.5) * 2 + degBmm + degBmp - armMTot, 1)) / 100;
            attacks.push(['Charger', esqParf, touche, crit, degats, modEsq, modArm, pour]);
        }
        pour = tactiqueTalent(talents, 'Griffe du Sorcier');
        if (pour > 0) {
            esqParf = Math.round(tactiqueChanceEsquiveParfaite(att, esqM, attBmm, 0) * pour / 100);
            touche = Math.round(tactiqueChanceTouche(att, esqM, attBmm, 0) * pour / 100);
            crit = Math.round(tactiqueChanceCritique(att, esqM, attBmm, 0) * pour / 100);
            degats = Math.round(coeffSeuil * ((touche - crit) * Math.max(Math.floor(deg / 2) * 2 + degBmm, 1)
                + crit * Math.max(Math.floor(Math.floor(deg / 2) * 1.5) * 2 + degBmm, 1))) / 100;
            attacks.push(['Griffe du Sorcier', esqParf, touche, crit, degats, modEsq, modMag, pour]);
        }
        pour = tactiqueTalent(talents, 'Attaque Précise', 1);
        if (pour > 0) {
            esqParf = 0;
            touche = 0;
            crit = 0;
            degats = 0;
            let oldPour = 0;
            for (let niveau = 5; niveau > 0; niveau--) {
                pour = tactiqueTalent(talents, 'Attaque Précise', niveau);
                if (pour <= oldPour) continue;
                const dice = Math.min(att + 3 * niveau, Math.floor(att * 1.5));
                const esqNiveau = tactiqueChanceEsquiveParfaite(dice, esqM, attBmm + attBmp, 0) * (pour - oldPour) / 100;
                const toucheNiveau = tactiqueChanceTouche(dice, esqM, attBmm + attBmp, 0) * (pour - oldPour) / 100;
                const critNiveau = tactiqueChanceCritique(dice, esqM, attBmm + attBmp, 0) * (pour - oldPour) / 100;
                esqParf += esqNiveau;
                touche += toucheNiveau;
                crit += critNiveau;
                degats += ((toucheNiveau - critNiveau) * Math.max(deg * 2 + degBmp + degBmm - armMTot, 1)
                    + critNiveau * Math.max(Math.floor(deg * 1.5) * 2 + degBmm + degBmp - armMTot, 1)) / 100;
                oldPour = pour;
            }
            attacks.push(['Attaque Précise', esqParf, Math.round(touche * 100) / 100,
                Math.round(crit * 100) / 100, Math.round(degats * 100) / 100, modEsq, modArm, 100]);
        }
        pour = tactiqueTalent(talents, 'Coup de Butoir', 1);
        if (pour > 0) {
            esqParf = 0;
            touche = 0;
            crit = 0;
            degats = 0;
            let oldPour = 0;
            for (let niveau = 5; niveau > 0; niveau--) {
                pour = tactiqueTalent(talents, 'Coup de Butoir', niveau);
                if (pour <= oldPour) continue;
                const esqNiveau = tactiqueChanceEsquiveParfaite(att, esqM, attBmm + attBmp, 0) * (pour - oldPour) / 100;
                const toucheNiveau = tactiqueChanceTouche(att, esqM, attBmm + attBmp, 0) * (pour - oldPour) / 100;
                const critNiveau = tactiqueChanceCritique(att, esqM, attBmm + attBmp, 0) * (pour - oldPour) / 100;
                esqParf += esqNiveau;
                touche += toucheNiveau;
                crit += critNiveau;
                const dice = Math.min(Math.floor(deg * 1.5), deg + 3 * niveau);
                degats += ((toucheNiveau - critNiveau) * Math.max(dice * 2 + degBmp + degBmm - armMTot, 1)
                    + critNiveau * Math.max(Math.floor(dice * 1.5) * 2 + degBmm + degBmp - armMTot, 1)) / 100;
                oldPour = pour;
            }
            attacks.push(['Coup de Butoir', esqParf, Math.round(touche * 100) / 100,
                Math.round(crit * 100) / 100, Math.round(degats * 100) / 100, modEsq, modArm, 100]);
        }

        attacks.sort((a, b) => {
            const diff = Number.parseInt(100 * b[4], 10) - Number.parseInt(100 * a[4], 10);
            return diff || Number.parseInt(b[1], 10) - Number.parseInt(a[1], 10);
        });
        if (!String(nom ?? '').toLowerCase().includes('mégacéphale')) {
            esqParf = Math.round(tactiqueChanceEsquiveParfaite(attM, esq, 0, esqBonus));
            touche = Math.round(tactiqueChanceTouche(attM, esq, 0, esqBonus));
            crit = Math.round(tactiqueChanceCritique(attM, esq, 0, esqBonus));
        } else {
            esqParf = 0;
            touche = 100;
            crit = 0;
        }
        degats = Math.round((touche - crit) * Math.max(Math.floor(degM) * 2 - arm, 1)
            + crit * Math.max(Math.floor(Math.floor(degM) * 1.5) * 2 - arm * 2 - armBmm - armBmp, 1)) / 100;
        attacks.unshift(['Monstre', Math.round(esqParf * 100) / 100, Math.round(touche * 100) / 100,
            Math.round(crit * 100) / 100, Math.round(degats * 100) / 100, modEsq, modArm, 100]);
        return attacks;
    } catch (exc) {
        app.log.warn(`Analyse tactique : échec pour le monstre ${cdm?.id ?? '?'}`, exc);
        return null;
    }
}

function tactiqueText(modifier, value) {
    return value == 0 ? '0' : `${modifier}${value}`;
}

function vueTactiqueTable(attacks) {
    const mobile = !app.ui.isDesktop;
    const rows = [];
    let hidden = false;
    for (let i = 0; i < attacks.length; i++) {
        const a = attacks[i];
        if (a[1] == a[7] && i > 0) {
            hidden = true;
            continue;
        }
        const style = i === 1 && a[4] > 0 ? { bold: true }
            : i === 0 ? { italic: true, boldLast: true }
                : { boldLast: true };
        rows.push({ a, style });
    }
    if (hidden) rows.push({ a: ['Autres attaques', 100, 0, 0, 0, '', '', 100], style: {} });

    const showEsq = rows.some(({ a }) => Number(a[1]) > 5);
    const showCrit = rows.some(({ a }) => Number(a[3]) > 5);
    const columns = [
        { title: 'Attaque', value: (a) => a[0] },
        ...(showEsq ? [{ title: 'Esq. Parfaite', value: (a) => `${tactiqueText(a[5], a[1])}%` }] : []),
        { title: 'Touché', value: (a) => `${tactiqueText(a[5], a[2])}%` },
        ...(showCrit ? [{ title: 'Critique', value: (a) => `${tactiqueText(a[5], a[3])}%` }] : []),
        { title: 'Dégâts', value: (a) => tactiqueText(a[6], a[4]), damage: true },
    ];
    const table = app.ui.el('table', {
        style: { width: '100%', borderCollapse: 'collapse', fontSize: 'smaller', lineHeight: '0.8' },
    });
    const cell = (text, index, bold = false, italic = false) => app.ui.el('td', {
        class: index === 0 ? 'mh_tdtitre' : 'mh_tdpage',
        text: String(text),
        style: {
            padding: '5px',
            overflowWrap: 'anywhere',
            ...(index === 0 && mobile ? { backgroundColor: 'rgb(241, 241, 241)' } : {}),
            ...(index % 2 === 1 ? { backgroundColor: 'rgba(0, 0, 0, 0.06)' } : {}),
            ...(bold ? { fontWeight: 'bold' } : {}),
            ...(italic ? { fontStyle: 'italic' } : {}),
        },
    });
    const addRow = ({ a, style = {} } = {}) => {
        table.append(app.ui.el('tr', { class: 'mh_tdpage' }, columns.map((column, index) => cell(
            a ? column.value(a) : column.title,
            index,
            a ? style.bold || (style.boldLast && column.damage) : true,
            a ? style.italic : false,
        ))));
    };
    addRow();
    for (const entry of rows) addRow(entry);
    return table;
}

/** Tactical analysis block for the shared CdM popup; empty when profile/caracs are missing. */
function vueTactiqueNodes(cdm, row, values = vueCdmResolved(cdm, row)) {
    const profile = tactiqueProfile();
    if (!profile) return [];
    const nom = row?.base?.nom ?? '';
    const dist = row ? scizDistance(row.base)?.dist : undefined;
    const attacks = tactiqueAttaques(cdm, values, profile.caracs, profile.talents, nom, dist);
    if (!attacks || attacks.length === 0) return [];
    return [vueTactiqueTable(attacks)];
}

function vueMonsterPopupBody(cdm, row) {
    const values = vueCdmResolved(cdm, row);
    const rows = [
        vueCdmRow('Niveau', vueNiveauText(values.niveau)),
        vueCdmRow('Famille', values.famille),
        vueCdmRow('Blessure', vueBlessureText(values, cdm)),
        vueCdmMinMax('Points de Vie', values.pv, 'PV'),
        vueCdmMinMax('Attaque', values.attaque, 'D6'),
        vueCdmMinMax('Esquive', values.esquive, 'D6'),
        vueCdmMinMax('Dégâts', values.degats, 'D3'),
        vueCdmMinMax('Régénération', values.regeneration, 'D3'),
        vueCdmMinMax('Armure physique', values.armurePhysique),
        vueCdmMinMax('Armure magique', values.armureMagique),
        vueMinMaxPresent(values.armurePhysique) || vueMinMaxPresent(values.armureMagique) ? null : vueCdmMinMax('Armure totale', values.armure),
        vueCdmMinMax('Vue', values.vue, 'Case(s)'),
        vueCdmMinMax('MM', values.mm),
        vueCdmMinMax('RM', values.rm),
        vueCdmMinMax('Durée du tour', values.duree, 'heures'),
        vueCdmRow('Pouvoir', values.pouvoir, vuePouvoirNodes),
    ].filter(Boolean);
    if (rows.length === 0) return [app.ui.el('div', { text: 'Aucune donnée de CdM.', style: { padding: '6px' } })];
    const nodes = [
        app.ui.el('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: 'smaller', lineHeight: '0.8' } }, rows),
    ];
    const tactique = vueTactiqueNodes(cdm, row, values);
    if (tactique.length > 0) {
        nodes.push(
            app.ui.el('div', {
                style: {
                    height: '1px',
                    width: '80%',
                    margin: '1px auto 1px',
                    backgroundColor: 'var(--color-link)',
                },
            }),
            ...tactique,
        );
    }
    const modeText = vueCdmModeText(cdm);
    if (modeText) {
        nodes.push(app.ui.el('div', {
            text: modeText,
            style: { padding: '2px 5px', fontSize: 'x-small', fontStyle: 'italic' },
        }));
    }
    return nodes;
}

function vueClosePopup() {
    document.getElementById(VUE_POPUP_ID)?.remove();
}

/** True when the popup was showing this key and was closed; else caller opens new content. */
function vuePopupToggled(key) {
    const existing = document.getElementById(VUE_POPUP_ID);
    if (existing?.dataset.row !== key) return false;
    existing.remove();
    return true;
}

/** Shared bottom-right popup (CDM and SCIZ), closed by its ×, its title or the source icon. */
function vueShowPopup(key, title, bodyNodes) {
    const existing = document.getElementById(VUE_POPUP_ID);
    const box = existing ?? app.ui.el('div', {
        class: 'mh_tdpage',
        attr: { id: VUE_POPUP_ID },
        style: {
            position: 'fixed',
            right: '10px',
            bottom: `${10 + app.ui.pick({ desktop: 0, mobile: 45 })}px`,
            maxWidth: `min(${app.ui.pick({ desktop: '30vw', mobile: '80vw' })}, calc(100vw - 20px))`,
            maxHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: '10px',
            backgroundColor: 'rgb(229, 222, 203)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, .35)',
            fontSize: 'medium',
            zIndex: 20,
        },
    });
    if (!existing) document.body.append(box);
    box.dataset.row = key;

    const mobile = !app.ui.isDesktop;
    const close = app.ui.el('div', {
        text: '\u00a0×\u00a0',
        style: { cursor: 'pointer', fontWeight: 'bold' },
        on: { click: () => box.remove() },
    });
    const header = app.ui.el('div', {
        class: 'mh_tdtitre',
        style: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '6px',
            padding: mobile ? '.7rem' : '5px 6px',
            ...(mobile ? {
                background: 'var(--color-22) linear-gradient(var(--color-22), var(--color-42))',
                border: '1px solid var(--color-32)',
                margin: '0',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                transition: 'all 0.25s ease-out',
            } : {}),
        },
    }, [
        app.ui.el('h3', {
            text: title,
            style: { margin: '0', fontSize: '1em', cursor: 'pointer' },
            on: { click: () => box.remove() },
        }),
        close,
    ]);
    const body = app.ui.el('div', {
        style: { minHeight: '0', overflowY: 'auto' },
    }, bodyNodes);
    box.replaceChildren(header, body);
    return { box, body };
}

function vueToggleMonsterPopup(row) {
    const key = `cdm:${row.type}:${row.id}`;
    if (vuePopupToggled(key)) return;
    const cdm = row.detail?.[VUE_SOURCE_CDM];
    if (!cdm) return;
    vueShowPopup(key, `CdM de ${row.base.nom} (N° ${row.id})`, vueMonsterPopupBody(cdm, row));
}

function vueLifebarStyle() {
    if (document.getElementById(VUE_LIFEBAR_STYLE_ID)) return;
    document.head.append(app.ui.el('link', {
        attr: {
            id: VUE_LIFEBAR_STYLE_ID,
            rel: 'stylesheet',
            href: '/mountyhall/libs/lifebar.css',
        },
    }));
}

function vueTrollLifebar(pv, pvMax) {
    const hasPv = pv !== null && pv !== undefined && pvMax !== null && pvMax !== undefined;
    const percent = hasPv && pvMax > 0 ? Math.min(100, Math.floor(pv / pvMax * 100)) : -1;
    const lifeClass = percent === -1 ? 'barre-vie' : percent > 66 ? 'barre-vie full-vie' : percent > 33 ? 'barre-vie vie' : 'barre-vie vie-critique';
    return app.ui.el('div', {
        style: {
            display: 'inline-block',
            verticalAlign: 'middle',
            width: '60px',
            maxWidth: '60px',
        },
    }, [
        app.ui.el('div', {
            class: 'barre',
            style: { height: '5px' },
            attr: percent === -1 ? {} : { title: `${percent}%` },
        }, [
            app.ui.el('div', {
                class: lifeClass,
                style: { width: `${percent === -1 ? 0 : percent}%` },
            }),
        ]),
        app.ui.el('div'),
    ]);
}

/** DLA displayed as dd/mm hh:mm; SQL dates are local time, ISO offsets are honored. */
function vueDlaText(value) {
    if (value === undefined || value === null || value === '') return undefined;
    const sql = String(value).match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    if (sql) return `${sql[3]}/${sql[2]} ${sql[4]}:${sql[5]}`;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const pad = (number) => String(number).padStart(2, '0');
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function vueTrollInlineNodes(row) {
    const pv = vueEnrichValue(row, 'pv');
    const pvMax = vueEnrichValue(row, 'pvMax');
    const dla = vueDlaText(vueEnrichValue(row, 'dla'));
    const pa = vueEnrichValue(row, 'pa');
    const hiddenLabels = [
        vueEnrichValue(row, 'invisible') && 'Invisible',
        vueEnrichValue(row, 'camoufle') && 'Camouflé',
    ].filter(Boolean);
    const baseStyle = { display: 'inline-block', verticalAlign: 'middle', whiteSpace: 'nowrap' };
    const blockStyle = {
        ...baseStyle,
        paddingLeft: '10px',
        marginLeft: '10px',
        borderLeft: '1px solid black',
    };
    const chunks = [];
    const addChunk = (children, attr) => {
        const style = chunks.length === 0 ? baseStyle : blockStyle;
        chunks.push(app.ui.el('span', { style, attr }, children));
    };
    if (pv !== null && pv !== undefined && pvMax !== null && pvMax !== undefined) {
        addChunk([
            vueTrollLifebar(pv, pvMax),
            ` ${pv}/${pvMax}`,
        ]);
    }
    if (dla !== undefined) {
        const icon = app.ui.icon('clock-play', { size: 16, title: 'DLA' });
        if (icon) icon.style.verticalAlign = 'middle';
        addChunk([icon, ` ${dla}`]);
    }
    if (pa !== null && pa !== undefined) {
        const count = Number(pa);
        const icon = Number.isInteger(count) && count >= 0 && count <= 6
            ? app.ui.icon(`circle-number-${count}`, { size: 18, title: `${pa} PA` })
            : undefined;
        if (icon) icon.style.verticalAlign = 'middle';
        addChunk([icon ?? `${pa} PA`], icon ? undefined : { title: `${pa} PA` });
    }
    if (hiddenLabels.length > 0) {
        const icon = app.ui.icon('eye-dotted', { size: 18, title: hiddenLabels.join(', ') });
        if (icon) icon.style.verticalAlign = 'middle';
        addChunk([icon], icon ? undefined : { title: hiddenLabels.join(', ') });
    }
    if (chunks.length === 0) return [];
    return [app.ui.el('span', {
        class: 'mz-vue-troll-inline',
        style: {
            display: 'inline-block',
            verticalAlign: 'middle',
            marginLeft: '4px',
            maxWidth: '100%',
            fontSize: app.ui.isDesktop ? 'inherit' : 'smaller',
        },
    }, chunks)];
}

/** Append or refresh canonical troll info in the name cell; independent of the data source. */
function vueRenderTrolls(model) {
    for (const row of model.values()) {
        if (row.type !== 'trolls' || !row.tr) continue;
        const table = row.tr.closest?.('table') ?? document.getElementById(`VUE_${row.type}`);
        const columns = table ? vueColumns(table) : undefined;
        const cell = columns?.nom === undefined ? undefined : row.tr.cells[columns.nom];
        if (!cell) continue;
        const existing = [...cell.children].find((node) => node.classList?.contains('mz-vue-troll-inline'));
        if (existing) existing.remove();
        const nodes = vueTrollInlineNodes(row);
        if (nodes.length === 0) continue;
        vueLifebarStyle();
        cell.append(...nodes);
    }
}

function vueRenderMonsterLevel(row) {
    const td = vueMonsterLevelCell(row);
    if (!td) return;
    const cdm = row.detail?.[VUE_SOURCE_CDM];
    td.textContent = '';
    td.title = '';
    td.style.color = '';
    td.style.cursor = '';
    td.onclick = null;
    if (!cdm) return;

    const niveau = vueEnrichValue(row, 'niveau') ?? cdm.niv;
    if (niveau?.max === -1 && cdm.Mode !== 'cdm') {
        td.textContent = 'Var.';
        td.title = "Ce monstre est variable : pas d'information sans CdM.";
        return;
    }
    td.textContent = vueMinMax(niveau) || '?';
    if (niveau && niveau.min !== undefined && niveau.max !== undefined && niveau.min > niveau.max) td.style.color = 'red';
    else if (VUE_CDM_COLORS[cdm.Mode]) td.style.color = VUE_CDM_COLORS[cdm.Mode];
    td.style.cursor = 'pointer';
    td.title = 'Cliquer pour afficher les CdM';
    td.onclick = () => vueToggleMonsterPopup(row);
}

function vueRenderMonsters(model) {
    for (const row of model.values()) {
        if (row.type === 'monstres') vueRenderMonsterLevel(row);
    }
}

// temporary: model validation handle, remove once rows render.
function vueExpose(model) {
    console.log([...model.values()]);
    window.MZ_vueRows = [...model.values()];
}

/**
 * Write the snapshot once MH's tables are there, then refresh it as its AJAX
 * responses fill the remaining blocks. `ctx.state.vue` is the plain snapshot;
 * `ctx.state.vueModel` and `ctx.state.vueReady` expose the in-memory row model
 * to the other handlers of this dispatch (CDM, tactical, SCIZ).
 */
function vueSnapshotTrack(ctx) {
    const model = new Map();
    let resolveReady;
    ctx.state.vueModel = model;
    ctx.state.vueReady = new Promise((resolve) => { resolveReady = resolve; });
    let readyResolved = false;
    const markReady = () => {
        if (readyResolved) return;
        readyResolved = true;
        resolveReady(model);
    };

    const initial = vueExtract();
    if (!initial.present) {
        ctx.log.warn('Vue : aucun tableau MH trouvé, instantané non enregistré');
        markReady();
        return;
    }

    let lastRows;
    let stopped = false;
    const observers = [];
    let checkTimer;
    let timeout;

    const write = (extractedRows, nodes) => {
        // Extended views (Play_vue2.php?monstres, ...) only show one block: merge it
        // into the previous snapshot instead of wiping the other types.
        let previous;
        try {
            previous = app.storage.troll.get(VUE_SNAPSHOT_KEY)?.rows;
        } catch { /* troll id unknown or storage disabled */ }
        const rows = {};
        for (const type of VUE_TYPES) {
            rows[type] = extractedRows[type]
                ?? (Array.isArray(previous?.[type]) ? previous[type] : []);
        }
        vueRowsUpdate(model, rows, nodes);
        vueRenderMonsters(model);
        markReady();
        const serialized = JSON.stringify(rows);
        if (serialized === lastRows) return;
        lastRows = serialized;
        const snapshot = { extractionDate: Date.now(), rows };
        ctx.state.vue = snapshot;
        try {
            app.storage.troll.set(VUE_SNAPSHOT_KEY, snapshot);
        } catch (exc) {
            ctx.log.warn('Vue : écriture de l’instantané impossible', exc);
            return;
        }
        const counts = VUE_TYPES
            .map((type) => `${type} ${rows[type].length}`)
            .join(', ');
        ctx.log.info(`Vue : instantané enregistré (${counts})`);
    };

    const stop = () => {
        stopped = true;
        for (const observer of observers) observer.disconnect();
        window.clearTimeout(checkTimer);
        window.clearTimeout(timeout);
    };

    const check = (force = false) => {
        if (stopped) return;
        const result = vueExtract();
        if (!result.ready && !force) return;
        write(result.rows, result.nodes);
        stop();
    };

    if (initial.ready) {
        write(initial.rows, initial.nodes);
        return;
    }

    for (const type of VUE_TYPES) {
        const table = document.getElementById(`VUE_${type}`);
        if (!table) continue;
        const observer = new MutationObserver(() => {
            window.clearTimeout(checkTimer);
            checkTimer = window.setTimeout(() => check(), 50);
        });
        observer.observe(table, { childList: true, subtree: true });
        observers.push(observer);
    }
    // Last resort if MH never fills a table: keep what could be read.
    timeout = window.setTimeout(() => check(true), 5000);
    check();
}

app.register({
    id: 'vue',
    group: 'vue',
    handlers: [{
        id: 'vue/snapshot',
        match: (page) => page.is('MH_Play/Play_vue'),
        phase: PHASE.parse,
        guards: ['troll'],
        run: vueSnapshotSave,
    }],
});
