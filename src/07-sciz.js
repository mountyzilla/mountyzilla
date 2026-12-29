/** *****************************************************************************
 *  SCIZ: fetch view data (trolls, bestiaire, treasures, mushrooms, traps,
 *  portals) into the shared row model, insert it into the view, and replace MH
 *  event rows with SCIZ's versions on event pages.
 *******************************************************************************/

const SCIZ_URL = 'https://www.sciz.fr/api';
const SCIZ_EVENTS_MAX_DELTA = 5000; // ms tolerance when matching an MH event to a SCIZ one
const SCIZ_VIEW_MAX_TREASURES = 100;
const SCIZ_VIEW_MAX_MUSHROOMS = 100;
const SCIZ_SHOW_EVENTS_KEY = 'sciz.show_events';
const SCIZ_SHOW_VIEW_KEY = 'sciz.show_view';
const SCIZ_EVENT_STYLE_ID = 'mz-sciz-event-style';
const SCIZ_LIFEBAR_STYLE_ID = 'mz-sciz-lifebar-style';
const SCIZ_CELL_ORIGINALS = new WeakMap();
const SCIZ_BESTIAIRE_TEXT = new WeakMap();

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

/** Canonical fields SCIZ's troll profile supplies; conflicts resolve by timestamp. */
function scizTrollValues(troll) {
    return {
        pv: troll.pdv,
        pvMax: troll.pdv_max,
        pa: troll.pa,
        dla: troll.dla,
        fatigue: troll.fatigue,
        concentration: troll.concentration,
        camoufle: troll.camoufle === undefined ? undefined : Boolean(troll.camoufle),
        invisible: troll.invisible === undefined ? undefined : Boolean(troll.invisible),
        guildeId: troll.guilde_id,
        guildeNom: troll.guilde_nom,
        description: troll.caracs,
    };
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
        vueSetDetail(row, VUE_SOURCE_SCIZ, troll);
        vueMergeEnrich(row, {
            source: VUE_SOURCE_SCIZ,
            updatedAt: troll.last_profile_update_at,
            values: scizTrollValues(troll),
        });
    }
}

async function scizBestiaire(model, jwt) {
    const monsters = scizRows(model, 'monstres');
    const mobs = monsters.map((row) => scizMonsterName(row.base.nom)).filter(Boolean);
    if (mobs.length === 0) return;
    // shortcut: cache key embeds location.search; normalize when cache key naming is revisited.
    const data = await scizPost(jwt, 'bestiaire/check', `sciz.bestiaire${location.search}`, { mobs });
    const found = new Set(data.bestiaire ?? []);
    for (const row of monsters) {
        const parsed = scizMonsterName(row.base.nom);
        vueMergeEnrich(row, {
            source: VUE_SOURCE_SCIZ,
            updatedAt: data.last_profile_update_at,
            values: { bestiaire: parsed ? found.has(`${parsed.name} ${parsed.age}`) : false },
        });
    }
}

async function scizTreasures(model, jwt) {
    const rows = scizRows(model, 'tresors').slice(0, SCIZ_VIEW_MAX_TREASURES);
    if (rows.length === 0) return;
    const data = await scizPost(jwt, 'hook/treasures', 'sciz.treasures', {
        ids: rows.map((row) => row.id),
    });
    const byId = new Map((data.treasures ?? []).map((tresor) => [tresor.id, tresor]));
    for (const row of rows) {
        const tresor = byId.get(row.id);
        if (tresor) vueSetDetail(row, VUE_SOURCE_SCIZ, tresor);
    }
}

async function scizMushrooms(model, jwt) {
    const rows = scizRows(model, 'champignons').slice(0, SCIZ_VIEW_MAX_MUSHROOMS);
    if (rows.length === 0) return;
    const data = await scizPost(jwt, 'hook/mushrooms', 'sciz.mushrooms', {
        ids: rows.map((row) => row.id),
    });
    const byId = new Map((data.mushrooms ?? []).map((champignon) => [champignon.id, champignon]));
    for (const row of rows) {
        const champignon = byId.get(row.id);
        if (champignon) vueSetDetail(row, VUE_SOURCE_SCIZ, champignon);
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
        const existed = model.has(`lieux:${piege.id}`);
        const row = vueUpsert(model, 'lieux', piege.id, {
            nom: `Piège à ${piege.type}`,
            x: piege.pos_x,
            y: piege.pos_y,
            n: piege.pos_n,
        });
        if (!existed) row.scizHidden = true;
        vueSetDetail(row, VUE_SOURCE_SCIZ, piege);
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
        if (portail) vueSetDetail(row, VUE_SOURCE_SCIZ, portail);
    }
}

/** MH dates are "dd/mm/yyyy hh:mm"; ISO dates are left as-is. */
function scizEventTime(text) {
    return Date.parse(String(text ?? '').replace(/(\d+)\/(\d+)/, '$2/$1'));
}

function scizEventIcon(name, height) {
    return app.ui.el('div', { style: { textAlign: 'center', display: 'block' } }, [
        app.ui.el('img', {
            attr: { src: `https://www.sciz.fr/static/${name}`, alt: 'SCIZ icon' },
            style: { height: `${height}px` },
        }),
    ]);
}

/** Events/view switch logo: footer action on mobile, end of main on desktop. */
function scizMountLogo() {
    const footer = document.getElementById('footer') ?? document.querySelector('footer');
    const action = footer?.querySelector?.('a.left') ?? footer?.querySelector?.('a');
    if (action) {
        const height = 20;
        const img = app.ui.el('img', {
            attr: { src: 'https://www.sciz.fr/static/sciz-logo-quarter.png', alt: 'SCIZ icon' },
            style: { height: `${height}px`, position: 'absolute', cursor: 'pointer' },
        });
        const footerRect = footer.getBoundingClientRect?.();
        const actionRect = action.getBoundingClientRect?.();
        if (footerRect && actionRect?.width) {
            img.style.left = `${actionRect.right - footerRect.left + 4}px`;
            img.style.top = `${actionRect.top - footerRect.top + (actionRect.height - height) / 2}px`;
        }
        action.parentNode.insertBefore(img, action.nextSibling);
        img.title = 'Afficher ou masquer les données SCIZ';
        return img;
    }
    const logo = scizEventIcon('sciz-logo-quarter.png', 50);
    const img = logo.querySelector('img');
    img.style.cursor = 'pointer';
    img.title = 'Afficher ou masquer les données SCIZ';
    const main = document.querySelector('main') ?? document.body;
    main.append(logo);
    return img;
}

function scizEventStyle() {
    if (document.getElementById(SCIZ_EVENT_STYLE_ID)) return;
    const css = `
.mz-sciz-details { display: inline; }
.mz-sciz-details-summary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 2px;
    border-radius: 4px;
    background: rgba(127, 127, 127, 0.1);
    color: var(--color-link);
    cursor: pointer;
    list-style: none;
    opacity: 0.65;
    transition: opacity 0.15s, background-color 0.15s;
}
.mz-sciz-details-summary::-webkit-details-marker { display: none; }
.mz-sciz-details-summary:hover { opacity: 1; background: rgba(127, 127, 127, 0.2); }
.mz-sciz-details[open] > .mz-sciz-details-summary { opacity: 1; }
.mz-sciz-details-summary svg { display: block; }
.mz-sciz-details-body {
    margin-top: 4px;
    padding: 6px 8px;
    border-left: 3px solid rgba(153, 0, 0, 0.5);
    border-radius: 4px;
    background: rgba(127, 127, 127, 0.08);
    line-height: 1.45;
}`;
    document.head.append(app.ui.el('style', { attr: { id: SCIZ_EVENT_STYLE_ID }, text: css }));
}

function scizLifebarStyle() {
    if (document.getElementById(SCIZ_LIFEBAR_STYLE_ID)) return;
    document.head.append(app.ui.el('link', {
        attr: {
            id: SCIZ_LIFEBAR_STYLE_ID,
            rel: 'stylesheet',
            href: '/mountyhall/libs/lifebar.css',
        },
    }));
}

/** Format a SCIZ event like v1: compact CdM details, linked beings. */
function scizPrintEvent(event) {
    let message = String(event.message ?? '')
        .replace(/^[0-9]{2}\/[0-9]{2}\/[0-9]{4}\s[0-9]{2}h[0-9]{2}:[0-9]{2}/g, '');
    const beings = [
        [event.att_id, event.att_nom],
        [event.def_id, event.def_nom],
        [event.mob_id, event.mob_nom],
        [event.owner_id, event.owner_nom],
        [event.troll_id, event.troll_nom],
    ];
    for (const [beingId, beingNom] of beings) {
        if (!beingId || !beingNom) continue;
        const escaped = String(beingNom).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (String(beingId).length > 6) {
            const name = escaped.replace(/^une?\s/g, '');
            message = message.replace(
                new RegExp(`(${name})`, 'gi'),
                `<b><a href="/mountyhall/View/MonsterView.php?ai_IDPJ=${beingId}" rel="modal:open" class="monstre">$1</a></b>`,
            );
        } else {
            message = message.replace(
                new RegExp(`(${escaped})`, 'gi'),
                `<b><a href="javascript:PVT('${beingId}')" class="troll">$1</a></b>`,
            );
        }
    }
    const separator = message.match(/\n\s*\n*/);
    if (!separator) return message;
    const body = message.slice(separator.index + separator[0].length).replace(/\n\s*\n*/g, '<br/>');
    const icon = app.ui.icon('script', { size: 18 }).outerHTML;
    return `${message.slice(0, separator.index)}<details class="mz-sciz-details">`
        + `<summary class="mz-sciz-details-summary" title="Afficher plus d'informations..." aria-label="Afficher plus d'informations...">${icon}</summary>`
        + `<div class="mz-sciz-details-body">${body}</div></details>`;
}

function scizEventRows() {
    const advanced = document.querySelector("[href*='MH_Style_ProfilAvance.css']") !== null;
    const rows = document.querySelectorAll(advanced ? 'table#events > tbody > tr' : 'tr.mh_tdpage');
    const events = [];
    let table = null;
    for (const row of rows) {
        if (row.children.length < 3) continue;
        const time = scizEventTime(row.children[0].innerHTML);
        if (Number.isNaN(time)) continue;
        events.push({
            time,
            type: row.children[1].innerHTML,
            desc: row.children[2].innerHTML,
            scizType: null,
            scizDesc: null,
            node: row,
        });
        if (!table) table = row.parentNode?.parentNode;
    }
    return { events, table };
}

async function scizEvents(ctx) {
    if (!app.options.get('sciz', 'events')) return;
    const jwt = app.options.get('sciz', 'jwt');
    if (!jwt) {
        ctx.log.debug('SCIZ : jeton absent, événements non demandés');
        return;
    }
    const { events, table } = scizEventRows();
    if (events.length === 0) {
        ctx.log.warn('SCIZ : aucun événement trouvé sur la page');
        return;
    }

    const id = ctx.params.get('ai_IDPJ') || String(ctx.numTroll);
    const start = Math.min(...events.map((event) => event.time)) - SCIZ_EVENTS_MAX_DELTA;
    const end = Math.max(...events.map((event) => event.time)) + SCIZ_EVENTS_MAX_DELTA;
    const eventType = ctx.params.get('as_EventType');
    const filter = eventType ? `/${eventType.split(' ')[0]}` : '';
    let data;
    try {
        data = await app.http.getJson(`${SCIZ_URL}/hook/events/${id}/${start}/${end}${filter}`, {
            headers: { Authorization: jwt },
        });
    } catch (exc) {
        ctx.log.warn('SCIZ : événements en échec', exc);
        return;
    }

    const scizList = data?.events ?? [];
    if (scizList.length === 0) {
        ctx.log.debug('SCIZ : aucun événement SCIZ dans la plage demandée');
        return;
    }
    scizEventStyle();

    let showSciz = app.storage.get(SCIZ_SHOW_EVENTS_KEY) !== false;
    const applyEvents = (sciz) => {
        for (const event of events) {
            event.node.children[1].innerHTML = sciz && event.scizType !== null ? event.scizType : event.type;
            event.node.children[2].innerHTML = sciz && event.scizDesc !== null ? event.scizDesc : event.desc;
        }
    };

    let replaced = 0;
    for (const scizEvent of scizList) {
        if (!String(scizEvent.message ?? '').includes(String(id))) continue;
        const time = scizEventTime(scizEvent.time);
        let match = -1;
        let bestDelta = Infinity;
        for (let index = 0; index < events.length; index++) {
            if (events[index].scizDesc !== null) continue;
            const delta = Math.abs(time - events[index].time);
            if (delta <= SCIZ_EVENTS_MAX_DELTA && delta < bestDelta) {
                bestDelta = delta;
                match = index;
            }
        }
        if (match === -1) continue;
        events[match].scizType = scizEventIcon(scizEvent.icon, 25).outerHTML;
        events[match].scizDesc = scizPrintEvent(scizEvent);
        events[match].node.children[1].setAttribute('valign', 'middle');
        events[match].node.children[2].setAttribute('valign', 'middle');
        replaced++;
    }

    if (showSciz) applyEvents(true);

    if (table) {
        const img = scizMountLogo();
        img.style.opacity = showSciz ? '1' : '0.5';
        img.addEventListener('click', () => {
            showSciz = !showSciz;
            img.style.opacity = showSciz ? '1' : '0.5';
            applyEvents(showSciz);
            if (showSciz) app.storage.remove(SCIZ_SHOW_EVENTS_KEY);
            else app.storage.set(SCIZ_SHOW_EVENTS_KEY, false);
        });
    }
    ctx.log.info(`SCIZ : ${replaced}/${events.length} événement(s) remplacé(s)`);
}

function scizBold(text) {
    return app.ui.el('b', { text: String(text) });
}

function scizHiddenIcon(label) {
    return app.ui.el('img', {
        attr: {
            src: '/mountyhall/Images/hidden.png',
            alt: `[${label}]`,
            title: label,
            width: '15',
            height: '15',
        },
    });
}

function scizDetectHiddenLabel(row, cell) {
    const nom = String(row.base?.nom ?? '');
    for (const label of ['Enterré', 'Caché']) if (nom.includes(label)) return label;
    for (const img of cell?.querySelectorAll?.('img') ?? []) {
        if (!String(img.getAttribute?.('src') ?? '').includes('hidden.png')) continue;
        const label = String(img.getAttribute?.('alt') ?? img.getAttribute?.('title') ?? '')
            .replace(/^\[|\]$/g, '');
        if (label) return label;
    }
    return undefined;
}

function scizPrintTreasure(tresor, row) {
    const nom = tresor.nom ?? row.base.nom ?? '';
    const parts = [];
    if (tresor.templates && tresor.templates !== nom) parts.push(scizBold(tresor.templates));
    if (tresor.mithril) parts.push(scizBold('en Mithril'));
    if (tresor.effet) parts.push(String(tresor.effet));
    if (row.scizHiddenLabel === 'Enterré' || String(row.base.nom ?? '').includes('Enterré')) {
        parts.push(scizHiddenIcon('Enterré'));
    }
    return parts.flatMap((node, index) => index ? [' ', node] : [node]);
}

function scizReplaceTreasureName(cell, row) {
    const nom = String(row.detail?.[VUE_SOURCE_SCIZ]?.nom ?? '').trim();
    if (!nom) return false;
    const text = [...(cell?.childNodes ?? [])].find((node) => node.nodeType === 3 && node.textContent.trim());
    if (!text || text.textContent.trim() === nom) return false;
    text.textContent = nom;
    return true;
}

function scizPrintMushroom(champignon) {
    return champignon.qualite ? [scizBold(champignon.qualite)] : [];
}

function scizPrintTrap(piege, row) {
    const text = `Piège à ${piege.type}`
        + (piege.mm ? ` (MM ${piege.mm})` : '')
        + (piege.creation_datetime ? ` - ${piege.creation_datetime}` : '');
    const nodes = [app.ui.el('span', { text, style: { color: '#990000' } })];
    if (row.scizHidden || row.scizHiddenLabel === 'Caché' || String(row.base.nom ?? '').includes('Caché')) {
        nodes.push(scizHiddenIcon('Caché'));
    }
    return nodes;
}

function scizPrintPortal(portail) {
    return [
        'Portail de Téléportation de ',
        app.ui.el('a', {
            text: String(portail.owner_nom ?? ''),
            class: 'troll',
            attr: { href: `javascript:PVT(${portail.owner_id})` },
        }),
        ` vers X = ${portail.pos_x_dst} | Y = ${portail.pos_y_dst} | N = ${portail.pos_n_dst}`,
    ];
}

function scizPrintLieu(row) {
    const detail = row.detail?.[VUE_SOURCE_SCIZ];
    return /Portail/.test(String(row.base.nom ?? ''))
        ? scizPrintPortal(detail)
        : scizPrintTrap(detail, row);
}

function scizPrintTroll(row) {
    const pv = vueEnrichValue(row, 'pv');
    const pvMax = vueEnrichValue(row, 'pvMax');
    const hasPv = pv !== null && pv !== undefined && pvMax !== null && pvMax !== undefined;
    const percent = hasPv ? Math.min(100, Math.floor(pv / pvMax * 100)) : -1;
    const lifeClass = percent === -1 ? 'barre-vie' : percent > 66 ? 'barre-vie full-vie' : percent > 33 ? 'barre-vie vie' : 'barre-vie vie-critique';
    const total = pvMax === null || pvMax === undefined ? '?' : pvMax;
    const blockStyle = {
        display: 'inline-block',
        paddingLeft: '10px',
        marginLeft: '10px',
        borderLeft: '1px solid black',
        whiteSpace: 'pre-wrap',
    };
    const bar = app.ui.el('div', {
        style: { width: '60px', maxWidth: '60px', margin: 'auto' },
    }, [
        app.ui.el('div', {
            class: 'barre',
            attr: percent === -1 ? {} : { title: `${percent}%` },
        }, [
            app.ui.el('div', {
                class: lifeClass,
                style: { width: `${percent === -1 ? 0 : percent}%` },
            }),
        ]),
        app.ui.el('div'),
    ]);
    const nodes = [
        bar,
        `${pv} / ${total}`,
        app.ui.el('div', { text: `DLA ${vueEnrichValue(row, 'dla')}`, style: blockStyle }),
        app.ui.el('div', { text: `<= ${vueEnrichValue(row, 'pa')} PA`, style: blockStyle }),
        app.ui.el('div', { text: `Fatigue ${String(vueEnrichValue(row, 'fatigue')).slice(-3)}`, style: blockStyle }),
        app.ui.el('div', { text: `Conc ${String(vueEnrichValue(row, 'concentration')).slice(-2)}%`, style: blockStyle }),
    ];
    const description = vueEnrichValue(row, 'description');
    if (description) {
        nodes.push(app.ui.el('div', {
            text: String(description),
            style: { marginTop: '6px', fontSize: 'smaller', whiteSpace: 'pre-wrap' },
        }));
    }
    return app.ui.el('div', {
        style: {
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            rowGap: '4px',
            fontSize: app.ui.isDesktop ? 'inherit' : 'smaller',
        },
    }, nodes);
}

function scizBestiaireNodes(text) {
    return [app.ui.el('pre', {
        text,
        style: { margin: '0', whiteSpace: 'pre-wrap', fontFamily: 'inherit' },
    })];
}

async function scizOpenMonsterPopup(row, ctx, jwt) {
    const key = `sciz:monstres:${row.id}`;
    const { box, body } = vueShowPopup(key, `[SCIZ] ${row.base.nom}`, []);
    body.style.padding = '6px';
    const setBody = (nodes) => {
        if (box.dataset.row === key) body.replaceChildren(...[].concat(nodes));
    };
    const cached = SCIZ_BESTIAIRE_TEXT.get(row);
    if (cached !== undefined) {
        setBody(scizBestiaireNodes(cached));
        return;
    }
    const parsed = scizMonsterName(row.base.nom);
    if (!parsed) {
        setBody("Pas d'info sur ce monstre");
        return;
    }
    setBody('La chauve-souris va bientôt revenir...');
    try {
        const data = await app.http.postJson(`${SCIZ_URL}/bestiaire`, {
            headers: { Authorization: jwt, 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: parsed.name, age: parsed.age }),
        });
        if (data?.bestiaire === null || data?.bestiaire === undefined) {
            setBody("Pas d'info sur ce monstre");
            return;
        }
        const text = String(data.bestiaire).replace(/Blason.*/, '');
        SCIZ_BESTIAIRE_TEXT.set(row, text);
        setBody(scizBestiaireNodes(text));
    } catch (exc) {
        ctx?.log?.warn('SCIZ : bestiaire en échec', exc);
        setBody("Problème de JWT SCIZ, désactiver l'option Mountyzilla si non utilisée.");
    }
}

function scizOpenTrollPopup(row) {
    scizLifebarStyle();
    const key = `sciz:trolls:${row.id}`;
    const { body } = vueShowPopup(key, `[SCIZ] ${row.base.nom}`, [scizPrintTroll(row)]);
    body.style.padding = '6px';
}

function scizScriptButton(row, ctx, jwt) {
    const button = app.ui.el('button', {
        class: 'mz-sciz-script',
        attr: {
            type: 'button',
            title: 'Afficher les données SCIZ',
            'aria-label': 'Afficher les données SCIZ',
        },
        style: {
            border: 'none',
            background: 'transparent',
            padding: '0',
            cursor: 'pointer',
            color: 'var(--color-link)',
            display: 'inline-flex',
            alignItems: 'center',
        },
    }, [app.ui.icon('script', { size: 18 })]);
    button.addEventListener('click', () => {
        const key = `sciz:${row.type}:${row.id}`;
        if (vuePopupToggled(key)) return;
        if (row.type === 'monstres') scizOpenMonsterPopup(row, ctx, jwt);
        else scizOpenTrollPopup(row);
    });
    return button;
}

function scizCaptureCell(cell) {
    if (!SCIZ_CELL_ORIGINALS.has(cell)) {
        SCIZ_CELL_ORIGINALS.set(cell, [...(cell.childNodes ?? [])].map((node) => node.cloneNode(true)));
    }
}

function scizRestoreCell(cell) {
    const original = (SCIZ_CELL_ORIGINALS.get(cell) ?? []).map((node) => node.cloneNode(true));
    cell.replaceChildren(...original);
}

function scizHasClass(node, name) {
    if (node?.classList?.contains?.(name)) return true;
    return String(node?.className ?? '').split(/\s+/).includes(name);
}

function scizRowTable(row) {
    return row.tr?.closest?.('table') ?? document.getElementById(`VUE_${row.type}`);
}

function scizDistance(base) {
    const pos = scizPosition();
    if (!pos) return undefined;
    const x = Number(base.x);
    const y = Number(base.y);
    const n = Number(base.n);
    const px = Number(pos.x);
    const py = Number(pos.y);
    const pn = Number(pos.n);
    if (![x, y, n, px, py, pn].every(Number.isFinite)) return undefined;
    const distH = Math.max(Math.abs(x - px), Math.abs(y - py));
    const distV = n - pn;
    return { distH, distV, dist: Math.max(distH, Math.abs(distV)) };
}

function scizCompareRows(a, b) {
    const da = scizDistance(a.base)?.dist ?? Number.POSITIVE_INFINITY;
    const db = scizDistance(b.base)?.dist ?? Number.POSITIVE_INFINITY;
    if (da !== db) return da - db;
    for (const key of ['x', 'y', 'n']) {
        const av = a.base[key] ?? Number.POSITIVE_INFINITY;
        const bv = b.base[key] ?? Number.POSITIVE_INFINITY;
        if (av !== bv) return av - bv;
    }
    const aid = Number(a.id);
    const bid = Number(b.id);
    if (Number.isFinite(aid) && Number.isFinite(bid)) return aid - bid;
    return String(a.id).localeCompare(String(b.id));
}

function scizFillDist(td, row) {
    const dist = scizDistance(row.base);
    if (!dist) {
        td.textContent = '';
        return;
    }
    td.setAttribute('data-sort-value', `${dist.distH}${dist.distV + 100}`);
    if (scizHasClass(td, 'hv')) {
        let text = `${dist.distH}|`;
        if (dist.distV >= 10) text += `+${dist.distV}`;
        else if (dist.distV > 0) text += `\u2007+${dist.distV}`;
        else if (dist.distV === 0) text += '\u2007\u20070';
        else if (dist.distV > -10) text += `\u2007\u2212${Math.abs(dist.distV)}`;
        else text += `\u2212${Math.abs(dist.distV)}`;
        td.textContent = text;
    } else {
        td.textContent = String(dist.dist);
    }
}

function scizFillRowCell(td, row, label) {
    const base = row.base ?? {};
    const guildeNom = vueEnrichValue(row, 'guildeNom');
    const guildeId = vueEnrichValue(row, 'guildeId');
    switch (label) {
        case 'dist': scizFillDist(td, row); break;
        case 'ref':
        case 'réf': td.textContent = String(row.id); break;
        case 'nom':
            if (row.type === 'trolls') {
                td.append(app.ui.el('a', {
                    class: 'troll',
                    text: String(base.nom ?? ''),
                    attr: { href: `javascript:PVT(${row.id})` },
                }));
            } else {
                td.textContent = String(base.nom ?? '');
                if (row.type === 'lieux' && row.scizHidden) td.append(scizHiddenIcon('Caché'));
            }
            break;
        case 'guilde':
            if (row.type === 'trolls') {
                const nom = base.guilde || guildeNom;
                if (nom) {
                    if (guildeId) {
                        td.append(app.ui.el('a', {
                            text: String(nom),
                            attr: { href: `javascript:PVG(${guildeId})` },
                        }));
                    } else {
                        td.textContent = String(nom);
                    }
                }
            }
            break;
        case 'niv':
            if (row.type === 'trolls') {
                const level = base.niveau ?? '';
                if (!app.ui.isDesktop) {
                    const letters = { Tomawak: 'T', Kastar: 'K', Durakuir: 'D', Skrim: 'S', Nkrwapu: 'N', Darkling: 'G' };
                    td.textContent = base.race ? `${letters[base.race] ?? ''}${level}` : String(level);
                } else {
                    td.textContent = String(level);
                }
            }
            break;
        case 'race':
            if (row.type === 'trolls' && app.ui.isDesktop) td.textContent = String(base.race ?? '');
            break;
        case 'x': td.textContent = String(base.x ?? ''); break;
        case 'y': td.textContent = String(base.y ?? ''); break;
        case 'n': td.textContent = String(base.n ?? ''); break;
        default: break;
    }
}

function scizBuildRow(row, table) {
    const head = table.tHead?.rows?.[0];
    const tbody = table.tBodies?.[0];
    const template = tbody ? [...(tbody.rows ?? [])].find((tr) => tr.cells?.length >= 5) : undefined;
    const base = row.base ?? {};
    const tr = app.ui.el('tr', { class: 'mh_tdpage' });
    tr.setAttribute('data-xyn', `${base.x};${base.y};${base.n}`);
    const cells = head ? [...head.cells].map((headCell, index) => {
        const templateCell = template?.cells?.[index];
        const display = templateCell?.style?.display
            || (headCell.style?.display === 'none' ? 'none' : 'table-cell');
        const td = app.ui.el('td', {
            class: templateCell?.className || undefined,
            style: { display },
        });
        if (templateCell?.style?.backgroundColor) td.style.backgroundColor = templateCell.style.backgroundColor;
        scizFillRowCell(td, row, vueHeaderLabel(headCell));
        return td;
    }) : [];
    tr.append(...cells);
    return tr;
}

function scizInsertMissingRows(model, type) {
    const table = document.getElementById(`VUE_${type}`);
    const tbody = table?.tBodies?.[0];
    if (!tbody) return;
    // Rows another source added (e.g. Bricol'Troll hors-vue) wait for SCIZ data before insertion.
    for (const row of scizRows(model, type).filter((candidate) => !candidate.tr && candidate.detail?.[VUE_SOURCE_SCIZ])) {
        const tr = scizBuildRow(row, table);
        const next = scizRows(model, type)
            .filter((other) => other !== row && other.tr)
            .find((other) => scizCompareRows(row, other) < 0);
        if (next) tbody.insertBefore(tr, next.tr);
        else tbody.insertBefore(tr, null);
        row.tr = tr;
        row.scizInserted = true;
    }
}

function scizGuildNodes(row) {
    const nom = vueEnrichValue(row, 'guildeNom');
    if (!nom) return undefined;
    const guildeId = vueEnrichValue(row, 'guildeId');
    if (guildeId) {
        return [app.ui.el('a', {
            text: String(nom),
            attr: { href: `javascript:PVG(${guildeId})` },
        })];
    }
    return [String(nom)];
}

function scizColumnAnchor(table, type) {
    const columns = vueColumns(table);
    if (!columns) return undefined;
    if (type === 'monstres' && app.ui.isDesktop && columns.actions !== undefined) return columns.actions;
    return columns.dist;
}

function scizEnsureColumn(table, type) {
    const head = table.tHead?.rows?.[0];
    if (!head) return false;
    const anchor = scizColumnAnchor(table, type);
    if (anchor === undefined) return false;
    if (![...head.cells].some((cell) => scizHasClass(cell, 'mz-sciz-col'))) {
        const anchorCell = head.cells[anchor];
        if (!anchorCell) return false;
        const th = app.ui.el('th', {
            class: 'mz-sciz-col',
            attr: { title: 'Données SCIZ' },
            style: { display: 'table-cell', width: '20px', padding: '0 2px', fontWeight: 'normal' },
        }, [scizEventIcon('sciz-logo-quarter.png', 15)]);
        anchorCell.parentNode.insertBefore(th, anchorCell.nextSibling);
    }
    for (const tr of table.tBodies?.[0]?.rows ?? []) {
        if (tr.cells.length < 5 || [...tr.cells].some((cell) => scizHasClass(cell, 'mz-sciz-col'))) continue;
        const anchorCell = tr.cells[anchor];
        if (!anchorCell) continue;
        const td = app.ui.el('td', {
            class: 'mz-sciz-col',
            style: {
                display: 'table-cell',
                width: '20px',
                textAlign: 'center',
                verticalAlign: 'middle',
                padding: '0 2px',
            },
        });
        const background = tr.style?.backgroundColor || anchorCell.style?.backgroundColor;
        if (background) td.style.backgroundColor = background;
        anchorCell.parentNode.insertBefore(td, anchorCell.nextSibling);
    }
    return true;
}

function scizColumnCells(table) {
    const cells = [];
    const head = table.tHead?.rows?.[0];
    if (head) cells.push(...[...head.cells].filter((cell) => scizHasClass(cell, 'mz-sciz-col')));
    for (const tr of table.tBodies?.[0]?.rows ?? []) {
        cells.push(...[...tr.cells].filter((cell) => scizHasClass(cell, 'mz-sciz-col')));
    }
    return cells;
}

function scizEnsureCell(row) {
    const tr = row.tr;
    if (!tr) return undefined;
    const existing = [...(tr.cells ?? [])].find((cell) => scizHasClass(cell, 'mz-sciz-col'));
    if (existing) return existing;
    const table = scizRowTable(row);
    if (!table) return undefined;
    const anchor = scizColumnAnchor(table, row.type);
    const anchorCell = anchor === undefined ? undefined : tr.cells[anchor];
    if (!anchorCell) return undefined;
    const td = app.ui.el('td', {
        class: 'mz-sciz-col',
        style: {
            display: 'table-cell',
            width: '20px',
            textAlign: 'center',
            verticalAlign: 'middle',
            padding: '0 2px',
        },
    });
    const background = tr.style?.backgroundColor || anchorCell.style?.backgroundColor;
    if (background) td.style.backgroundColor = background;
    anchorCell.parentNode.insertBefore(td, anchorCell.nextSibling);
    return td;
}

function scizFormatInline(row) {
    const detail = row.detail?.[VUE_SOURCE_SCIZ];
    if (row.type === 'tresors') return scizPrintTreasure(detail, row);
    if (row.type === 'champignons') return scizPrintMushroom(detail);
    if (row.type === 'lieux') return scizPrintLieu(row);
}

function scizRenderView(model, jwt, ctx) {
    scizInsertMissingRows(model, 'trolls');
    scizInsertMissingRows(model, 'lieux');

    let showSciz = app.storage.get(SCIZ_SHOW_VIEW_KEY) !== false;
    const rows = [...model.values()];
    const insertedRows = rows.filter((row) => row.scizInserted);
    const inline = [];
    const scripts = [];
    const switches = [];
    const tables = new Set();

    for (const type of ['monstres', 'trolls']) {
        const dataRows = scizRows(model, type).filter((row) => row.tr
            && (type === 'monstres' ? vueEnrichValue(row, 'bestiaire') : row.detail?.[VUE_SOURCE_SCIZ]));
        const rowTables = new Map();
        for (const row of dataRows) {
            const table = scizRowTable(row);
            if (table) rowTables.set(table, true);
        }
        for (const table of rowTables.keys()) {
            if (scizEnsureColumn(table, type)) tables.add(table);
        }
        for (const row of dataRows) {
            const table = scizRowTable(row);
            if (!table || !tables.has(table)) continue;
            const cell = scizEnsureCell(row);
            if (!cell) continue;
            const button = scizScriptButton(row, ctx, jwt);
            cell.replaceChildren(button);
            scripts.push({ button, row });
        }
    }

    for (const row of rows) {
        if (!row.tr || !row.detail?.[VUE_SOURCE_SCIZ]) continue;
        const table = scizRowTable(row);
        if (!table) continue;
        if (row.type === 'tresors' || row.type === 'champignons' || row.type === 'lieux') {
            const columns = vueColumns(table);
            const nom = columns?.nom === undefined ? undefined : row.tr.cells[columns.nom];
            if (!nom) continue;
            row.scizHiddenLabel = scizDetectHiddenLabel(row, nom);
            scizCaptureCell(nom);
            inline.push({ cell: nom, row, render: () => scizFormatInline(row) });
            tables.add(table);
        }
        if (row.type === 'trolls' && !row.base.guilde) {
            const columns = vueColumns(table);
            const guilde = columns?.guilde === undefined ? undefined : row.tr.cells[columns.guilde];
            if (!guilde || !scizGuildNodes(row)) continue;
            scizCaptureCell(guilde);
            inline.push({ cell: guilde, render: () => scizGuildNodes(row) });
            tables.add(table);
        }
    }

    const apply = (show) => {
        for (const entry of scripts) entry.button.style.display = show ? 'inline-flex' : 'none';
        for (const row of insertedRows) if (row.tr) row.tr.style.display = show ? '' : 'none';
        for (const table of tables) {
            for (const cell of scizColumnCells(table)) cell.style.display = show ? 'table-cell' : 'none';
        }
        for (const entry of inline) {
            if (show) {
                scizRestoreCell(entry.cell);
                const renamed = entry.row?.type === 'tresors'
                    && scizReplaceTreasureName(entry.cell, entry.row);
                const nodes = [].concat(entry.render() ?? []);
                if (nodes.length === 0) {
                    if (!renamed) scizRestoreCell(entry.cell);
                    continue;
                }
                const original = entry.cell.textContent.trim();
                entry.cell.append(app.ui.el('span', {
                    style: { fontSize: 'smaller' },
                }, [original ? ' · ' : '', ...nodes]));
            } else scizRestoreCell(entry.cell);
        }
        for (const entry of switches) entry.img.style.opacity = show ? '1' : '0.5';
        if (!show) vueClosePopup();
    };

    if (tables.size > 0) {
        const img = scizMountLogo();
        img.addEventListener('click', () => {
            showSciz = !showSciz;
            if (showSciz) app.storage.remove(SCIZ_SHOW_VIEW_KEY);
            else app.storage.set(SCIZ_SHOW_VIEW_KEY, false);
            apply(showSciz);
        });
        switches.push({ img });
    }
    apply(showSciz);
}

app.register({
    id: 'sciz',
    group: 'SCIZ',
    handlers: [{
        id: 'sciz/events',
        match: (page) => page.is('View/PJView_Events')
            || page.is('MH_Play/Play_news')
            || page.is('MH_Play/Play_evenement')
            || page.is('View/MonsterView'),
        phase: PHASE.fetch,
        order: 10,
        guards: ['troll'],
        run: scizEvents,
    }, {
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

//             scizRenderView(model, jwt, ctx);
//             const rows = [...model.values()];
//             const caracs = rows.filter((row) => row.detail?.[VUE_SOURCE_SCIZ]).length;
//             const bestiaire = rows.filter((row) => vueEnrichValue(row, 'bestiaire')).length;
//             ctx.log.info(`SCIZ : ${caracs} fiche(s) de vue, ${bestiaire} monstre(s) au bestiaire`);
//             vueExpose(model);
//         },
//     }],
//     options: {
//         jwt: {
//             type: 'password',
//             label: 'Jeton SCIZ (JWT)',
//             scope: 'troll',
//         },
//         events: {
//             type: 'bool',
//             label: 'Surcharger les événements',
//             default: true,
//             scope: 'troll',
//         },
//         bestiaire: {
//             type: 'bool',
//             label: 'Afficher les données du bestiaire',
//             default: true,
//             scope: 'troll',
//         },
//         treasures: {
//             type: 'bool',
//             label: 'Afficher les trésors identifiés',
//             default: true,
//             scope: 'troll',
//         },
//         mushrooms: {
//             type: 'bool',
//             label: 'Afficher les champignons identifiés',
//             default: true,
//             scope: 'troll',
//         },
//         trolls: {
//             type: 'bool',
//             label: 'Afficher les données des trolls',
//             default: true,
//             scope: 'troll',
//         },
//         self: {
//             type: 'bool',
//             label: "S'afficher soi-même",
//             default: true,
//             scope: 'troll',
//         },
//         traps: {
//             type: 'bool',
//             label: 'Afficher les pièges',
//             default: true,
//             scope: 'troll',
//         },
//         portals: {
//             type: 'bool',
//             label: 'Afficher les destinations de portails',
//             default: true,
//             scope: 'troll',
//         },
//     },
// });
