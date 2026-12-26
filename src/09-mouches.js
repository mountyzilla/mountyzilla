/** *****************************************************************************
 *  Mouches: annotate MH's summary when present flies differ from its totals,
 *  plus a persisted show/hide toggle for the detail table.
 *******************************************************************************/

const MOUCHES_HIDDEN_KEY = 'mouches.hidden';
const MOUCHES_PRESENT_ALT = 'La Mouche est là';

/** v1 `aff`: sign every delta. */
function mouchesAff(value) {
    return value >= 0 ? `+${value}` : `${value}`;
}

/** Parse "CARAC : +0\+1" (or "TOUR : -20 min") from one fly effect segment. */
function mouchesEffect(part) {
    const colon = part.indexOf(':');
    if (colon === -1) return undefined;
    const carac = part.slice(0, colon).trim();
    const values = (part.slice(colon + 1).match(/-?\d+/g) ?? []).map(Number);
    if (!carac || values.length === 0) return undefined;
    return { carac, values };
}

function mouchesFormatEffect(carac, values) {
    const text = values.map(mouchesAff).join('\\');
    return `${carac} : ${text}${carac === 'TOUR' ? ' min' : ''}`;
}

function mouchesSameValues(left, right) {
    return left.length === right.length && left.every((value, index) => value === right[index]);
}

/** MH puts the summary in `.entete` after the table; older pages used `tfoot`. */
function mouchesSummary(table) {
    if (table.tFoot) return table.tFoot;
    const next = table.nextElementSibling;
    if (next?.classList?.contains('entete')) return next;
    return document.querySelector('.entete') ?? document.querySelector('tfoot');
}

function mouchesPresent(tr) {
    return tr.cells[6]?.querySelector?.('img')?.alt === MOUCHES_PRESENT_ALT;
}

/** Update MH's existing total and type lines only where present flies differ. */
function mouchesSummarize(summary, rows) {
    const types = new Map();
    const effects = new Map();

    for (const tr of rows) {
        if (!mouchesPresent(tr)) continue;

        const type = (tr.cells[3]?.textContent ?? '').trim();
        types.set(type, (types.get(type) ?? 0) + 1);

        const effect = (tr.cells[2]?.textContent ?? '').trim();
        if (!effect) continue;
        for (const part of effect.split(' | ')) {
            const parsed = mouchesEffect(part);
            if (!parsed) continue;
            const total = effects.get(parsed.carac) ?? [];
            parsed.values.forEach((value, index) => {
                total[index] = (total[index] ?? 0) + value;
            });
            effects.set(parsed.carac, total);
        }
    }

    // Replace the text after the "Effet total" label only when active values differ.
    for (const bold of summary.querySelectorAll('b')) {
        if (!bold.textContent.includes('Effet total')) continue;
        const node = bold.nextSibling;
        if (!node || node.nodeType !== 3) continue;
        const tokens = node.nodeValue.split(/(\|)/);
        let changed = false;
        const children = tokens.map((part) => {
            if (part === '|') return part;
            const core = part.trim();
            if (!core) return part;
            const parsed = mouchesEffect(part);
            if (!parsed) return part;
            const active = effects.get(parsed.carac);
            if (active && mouchesSameValues(active, parsed.values)) return part;
            changed = true;
            const lead = part.slice(0, part.indexOf(core));
            const trail = part.slice(lead.length + core.length);
            return [lead, app.ui.el('b', {
                text: mouchesFormatEffect(parsed.carac,
                    active ?? parsed.values.map(() => 0)),
                style: { color: 'var(--color-link)' },
            }), trail];
        });
        if (changed) {
            const span = app.ui.el('span');
            span.append(...children.flat());
            node.parentNode?.replaceChild(span, node);
        }
        break;
    }

    // Annotate the type counts with how many of each type are actually present.
    for (const li of summary.querySelectorAll('ul li')) {
        const node = [...li.childNodes].find((child) => child.nodeType === 3 && child.nodeValue.trim());
        if (!node) continue;
        const match = node.nodeValue.match(/([0-9]+) .*à *([^ ]+)/);
        if (!match) continue;
        const announced = Number(match[1]);
        const type = match[2];
        const present = types.get(type) ?? 0;
        let label;
        if (present === 0) {
            label = '0 présente';
        } else if (announced !== present) {
            label = `${present} présente${present > 1 ? 's' : ''}`;
        }
        if (label) {
            li.append(app.ui.el('span', {
                text: ` (${label})`,
                style: { color: 'var(--color-link)' },
            }));
        }
    }
}

function mouchesHighlightRows(rows) {
    for (const tr of rows) {
        if (!mouchesPresent(tr)) tr.style.color = 'var(--color-link)';
    }
}

/** Mobile pack has distinct present/absent fly icons. */
function mouchesMobileImages(rows) {
    if (app.ui.isDesktop) return;
    for (const tr of rows) {
        const img = tr.cells[6]?.querySelector?.('img');
        if (!img) continue;
        img.src = `/mountyhall/MH_Packs/packMH_parchemin/mouches/mouche${mouchesPresent(tr) ? 1 : 2}.jpg`;
    }
}

/** Render the header icon, wire the v1 header/summary toggles, and apply storage. */
function mouchesDisplay(table, rows, summary) {
    const head = table.tHead;
    const title = document.getElementById('MHTitreH2');
    const store = app.storage.troll;
    let hidden = store.get(MOUCHES_HIDDEN_KEY) === true;
    let button;

    const apply = (next, persist) => {
        hidden = next;
        for (const tr of rows) tr.style.display = hidden ? 'none' : '';
        if (head) head.style.display = hidden ? 'none' : '';
        if (persist) store.set(MOUCHES_HIDDEN_KEY, hidden);
        if (!button) return;
        const label = hidden ? 'Afficher le détail des mouches' : 'Masquer le détail des mouches';
        const icon = app.ui.icon(hidden ? 'window-maximize' : 'window-minimize', { size: 20 });
        if (icon) button.replaceChildren(icon);
        button.title = label;
        button.setAttribute('aria-label', label);
        button.setAttribute('aria-expanded', String(!hidden));
    };

    const toggle = () => apply(!hidden, true);

    if (title) {
        title.style.cursor = 'pointer';
        title.addEventListener('click', toggle);
        button = app.ui.el('button', {
            attr: { type: 'button' },
            style: {
                display: 'inline-flex',
                alignItems: 'center',
                verticalAlign: 'middle',
                marginLeft: '4px',
                padding: '0',
                border: 'none',
                background: 'transparent',
                color: 'inherit',
                cursor: 'pointer',
                lineHeight: '1',
            },
            on: {
                click: (event) => {
                    event?.stopPropagation?.();
                    toggle();
                },
            },
        });
        title.append(button);
    }

    if (summary) {
        summary.style.cursor = 'pointer';
        summary.addEventListener('click', toggle);
    }

    apply(hidden, false);
}

function runMouches() {
    const table = document.getElementById('mouches');
    const rows = [...(table?.tBodies ?? [])].flatMap((body) => [...body.rows]);
    if (!table || rows.length === 0) return;

    const summary = mouchesSummary(table);
    mouchesDisplay(table, rows, summary);
    if (summary) mouchesSummarize(summary, rows);
    mouchesHighlightRows(rows);
    mouchesMobileImages(rows);
}

app.register({
    id: 'mouches',
    group: 'malus',
    handlers: [{
        id: 'mouches/page',
        match: (page) => page.is('MH_Play/Play_mouche'),
        phase: PHASE.render,
        guards: ['troll'],
        run: runMouches,
    }],
});
