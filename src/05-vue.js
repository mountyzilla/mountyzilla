/** *****************************************************************************
 *  Vue: extract the MH view tables into one plain snapshot per troll
 *  (`v2.<troll>.vue`) so other pages can use view data. No rendering yet:
 *  CDM, tactical, SCIZ and the rest build on this model.
 *******************************************************************************/

const VUE_TYPES = ['monstres', 'trolls', 'tresors', 'champignons', 'lieux', 'cenotaphes'];
const VUE_SNAPSHOT_KEY = 'vue';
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
        row = { id, type, base: base ?? {}, enrich: {} };
        model.set(key, row);
    }
    return row;
}

/** In-memory row model: MH's plain values plus one slot per enrichment source. */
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
function vueBlessureText(cdm) {
    if (cdm.bless === undefined || cdm.bless === null) return undefined;
    let text = `${cdm.bless}%`;
    if (cdm.bless > 0 && cdm.pv?.min && cdm.pv?.max) {
        const rest = vuePvsRestants(cdm.pv, cdm.bless);
        text += ` (${rest.min}-${rest.max})`;
    }
    if (cdm.timegmt) text += ` le ${new Date(cdm.timegmt * 1000).toLocaleString('fr-FR')}`;
    return text;
}

/** Level cell plus estimated PX kill gain when the profile level is known. */
function vueNiveauText(cdm) {
    const level = vueMinMax(cdm.niv);
    if (!level) return undefined;
    let trollNiveau;
    try { trollNiveau = app.storage.troll.get('profil')?.niveau; } catch { /* troll unknown */ }
    if (trollNiveau === undefined) return `${level} → ? (visitez le profil privé)`;
    const px = {
        min: vueKillPx(cdm.niv?.min, trollNiveau),
        max: vueKillPx(cdm.niv?.max, trollNiveau),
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
function tactiqueAttaques(cdm, caracs, talents, nom, dist) {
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

        if (cdm.esq) {
            if (cdm.esq.min != null && cdm.esq.max != null) {
                esqM = Math.ceil((cdm.esq.min + cdm.esq.max) / 2);
            } else if (cdm.esq.max != null) {
                esqM = cdm.esq.max;
                modEsq = '<';
                modArm = '<';
                modMag = '<';
            }
        }
        if (cdm.att) {
            if (cdm.att.min != null && cdm.att.max != null) {
                attM = Math.ceil((cdm.att.min + cdm.att.max) / 2);
            } else if (cdm.att.max != null) {
                attM = cdm.att.max;
            }
        }
        if (cdm.armM) {
            if (cdm.armM.min != null && cdm.armM.max != null) {
                armMMag = Math.ceil((cdm.armM.min + cdm.armM.max) / 2);
            } else if (cdm.armM.max != null) {
                armMMag = cdm.armM.max;
                modArm = '<';
            }
            if (cdm.armP) {
                if (cdm.armP.min != null && cdm.armP.max != null) {
                    armMPhy = Math.ceil((cdm.armP.min + cdm.armP.max) / 2);
                } else if (cdm.armP.max != null) {
                    armMPhy = cdm.armP.max;
                    modArm = '<';
                }
                armMTot = armMMag + armMPhy;
            } else {
                armMTot = armMMag;
            }
        } else if (cdm.arm) {
            if (cdm.arm.min != null && cdm.arm.max != null) {
                armMTot = Math.ceil((cdm.arm.min + cdm.arm.max) / 2);
                armMMag = armMTot; // worst case
            } else if (cdm.arm.max != null) {
                armMTot = cdm.arm.max;
                armMMag = armMTot;
                modArm = '<';
            }
        }
        if (cdm.deg) {
            if (cdm.deg.min != null && cdm.deg.max != null) {
                degM = Math.ceil((cdm.deg.min + cdm.deg.max) / 2);
            } else if (cdm.deg.max != null) {
                degM = cdm.deg.max;
            }
        }
        if (cdm.RM) {
            if (cdm.RM.min != null && cdm.RM.max != null) {
                const rmM = Math.ceil((cdm.RM.min + cdm.RM.max) / 2);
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
function vueTactiqueNodes(cdm, row) {
    const profile = tactiqueProfile();
    if (!profile) return [];
    const nom = row?.base?.nom ?? '';
    const dist = row ? scizDistance(row.base)?.dist : undefined;
    const attacks = tactiqueAttaques(cdm, profile.caracs, profile.talents, nom, dist);
    if (!attacks || attacks.length === 0) return [];
    return [vueTactiqueTable(attacks)];
}

function vueMonsterPopupBody(cdm, row) {
    const rows = [
        vueCdmRow('Niveau', vueNiveauText(cdm)),
        vueCdmRow('Famille', cdm.fam),
        vueCdmRow('Blessure', vueBlessureText(cdm)),
        vueCdmMinMax('Points de Vie', cdm.pv, 'PV'),
        vueCdmMinMax('Attaque', cdm.att, 'D6'),
        vueCdmMinMax('Esquive', cdm.esq, 'D6'),
        vueCdmMinMax('Dégâts', cdm.deg, 'D3'),
        vueCdmMinMax('Régénération', cdm.reg, 'D3'),
        vueCdmMinMax('Armure physique', cdm.armP),
        vueCdmMinMax('Armure magique', cdm.armM),
        vueMinMaxPresent(cdm.armP) || vueMinMaxPresent(cdm.armM) ? null : vueCdmMinMax('Armure totale', cdm.arm),
        vueCdmMinMax('Vue', cdm.vue, 'Case(s)'),
        vueCdmMinMax('MM', cdm.MM),
        vueCdmMinMax('RM', cdm.RM),
        vueCdmMinMax('Durée du tour', cdm.duree, 'heures'),
        vueCdmRow('Pouvoir', cdm.pouv, vuePouvoirNodes),
    ].filter(Boolean);
    if (rows.length === 0) return [app.ui.el('div', { text: 'Aucune donnée de CdM.', style: { padding: '6px' } })];
    const nodes = [
        app.ui.el('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: 'smaller', lineHeight: '0.8' } }, rows),
    ];
    const tactique = vueTactiqueNodes(cdm, row);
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
    const cdm = row.enrich.cdm;
    if (!cdm) return;
    vueShowPopup(key, `CdM de ${row.base.nom} (N° ${row.id})`, vueMonsterPopupBody(cdm, row));
}

function vueRenderMonsterLevel(row) {
    const td = vueMonsterLevelCell(row);
    if (!td) return;
    const cdm = row.enrich.cdm;
    td.textContent = '';
    td.title = '';
    td.style.color = '';
    td.style.cursor = '';
    td.onclick = null;
    if (!cdm) return;

    const niv = cdm.niv;
    if (niv?.max === -1 && cdm.Mode !== 'cdm') {
        td.textContent = 'Var.';
        td.title = "Ce monstre est variable : pas d'information sans CdM.";
        return;
    }
    td.textContent = vueMinMax(niv) || '?';
    if (niv && niv.min !== undefined && niv.max !== undefined && niv.min > niv.max) td.style.color = 'red';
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
