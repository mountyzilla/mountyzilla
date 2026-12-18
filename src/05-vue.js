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
    if (!table) return { present: false, ready: true, rows: [] };
    const tbody = table.tBodies?.[0];
    if (!tbody) return { present: true, ready: false, rows: [] };
    const mhJson = vueMhJson(type);
    const ready = tbody.rows.length > 0 || Array.isArray(mhJson);
    if (!ready) return { present: true, ready: false, rows: [] };

    const columns = vueColumns(table);
    if (!columns) return { present: true, ready: false, rows: [] };
    const rows = [];
    let index = 0;
    for (const tr of tbody.rows) {
        if (tr.cells.length < 5) continue; // empty-result or footable detail rows
        const row = vueRow(type, tr, columns, Array.isArray(mhJson) ? mhJson[index] : undefined);
        index++;
        if (row) rows.push(row);
    }
    return { present: true, ready: true, rows };
}

/** Extract every present block; absent blocks are left out so they can be merged. */
function vueExtract() {
    const rows = {};
    let present = false;
    let ready = true;
    for (const type of VUE_TYPES) {
        const block = vueExtractBlock(type);
        if (block.present) {
            present = true;
            rows[type] = block.rows;
        }
        if (!block.ready) ready = false;
    }
    return { present, ready, rows };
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
function vueRowsUpdate(model, extractedRows) {
    for (const type of VUE_TYPES) {
        for (const { id, ...base } of extractedRows[type] ?? []) {
            vueUpsert(model, type, id, base).base = base;
        }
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

    const write = (extractedRows) => {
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
        vueRowsUpdate(model, rows);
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
        write(result.rows);
        stop();
    };

    if (initial.ready) {
        write(initial.rows);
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
