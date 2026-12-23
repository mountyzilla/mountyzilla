/** *****************************************************************************
 *  SCIZ: fetch view data (trolls, bestiaire, treasures, mushrooms, traps,
 *  portals) into the shared row model, and replace MH event rows with SCIZ's
 *  versions on event pages.
 *******************************************************************************/

const SCIZ_URL = 'https://www.sciz.fr/api';
const SCIZ_EVENTS_MAX_DELTA = 5000; // ms tolerance when matching an MH event to a SCIZ one
const SCIZ_SHOW_EVENTS_KEY = 'SCIZ_SHOW_EVENTS';
const SCIZ_EVENT_STYLE_ID = 'mz-sciz-event-style';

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
        const logo = scizEventIcon('sciz-logo-quarter.png', 50);
        const img = logo.querySelector('img');
        img.style.cursor = 'pointer';
        img.style.opacity = showSciz ? '1' : '0.5';
        img.addEventListener('click', () => {
            showSciz = !showSciz;
            img.style.opacity = showSciz ? '1' : '0.5';
            applyEvents(showSciz);
            if (showSciz) app.storage.remove(SCIZ_SHOW_EVENTS_KEY);
            else app.storage.set(SCIZ_SHOW_EVENTS_KEY, false);
        });
        table.parentNode.insertBefore(logo, table.nextSibling);
    }
    ctx.log.info(`SCIZ : ${replaced}/${events.length} événement(s) remplacé(s)`);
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
