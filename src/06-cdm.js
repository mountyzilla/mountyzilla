/** *****************************************************************************
 *  CdM: fetch monster caracs for the view rows and store them in `row.detail`,
 *  insert the collapsible CdM block on MonsterView, and send CdM messages.
 *******************************************************************************/

const CDM_URL = 'https://mz.mh.raistlin.fr/mz/getCaracMonstre.php';
const CDM_SEND_URL = 'https://mz.mh.raistlin.fr/mz/cdmdispatcherV2.php';
const CDM_MAX_PER_REQUEST = 500;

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

/** Gowaps and hidden monsters have no CdM entry, like v1's `nivMZ_no`. */
const CDM_SKIPPED = /^[^\[]*(Gowap|Flou)/i;

/** Unique monsters in view order; duplicates (Nvoitdouble) are requested once. */
function cdmUniqueMonsters(monsters) {
    const seen = new Set();
    const unique = [];
    for (const row of monsters) {
        if (seen.has(row.id)) continue;
        seen.add(row.id);
        unique.push(row);
    }
    return unique;
}

/** Fetch one CDM batch, sharing the merged session cache with v1's `_merge` semantics. */
async function cdmRequest(rows) {
    const seen = new Set();
    const request = [];
    for (const [index, row] of rows.entries()) {
        if (seen.has(row.id)) continue;
        seen.add(row.id);
        request.push({ index, id: row.id, nom: row.base.nom });
    }
    return app.http.postJson(CDM_URL, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `l=${JSON.stringify(request)}`,
        cache: { store: app.cache, key: 'cdm', ttlMinutes: 5, merge: cdmMerge },
    });
}

/** CDM's timegmt is epoch seconds; enrich timestamps are milliseconds. */
function cdmUpdatedAt(fiche) {
    const raw = fiche?.timegmt;
    if (raw === undefined || raw === null || raw === '') return undefined;
    const ms = Number(raw) * 1000;
    return Number.isFinite(ms) ? ms : undefined;
}

/** Apply matching fiches to every view row; returns the newly processed unique ids. */
function cdmApplyFiches(model, monsters, unique, processed, data) {
    const fiches = new Map();
    for (const fiche of Array.isArray(data) ? data : []) {
        if ('id' in fiche) fiches.set(Number(fiche.id), fiche);
    }
    let newly = 0;
    for (const row of unique) {
        if (!fiches.has(Number(row.id))) continue;
        if (processed.has(row.id)) continue;
        processed.add(row.id);
        newly++;
    }
    for (const row of monsters) {
        const fiche = fiches.get(Number(row.id));
        if (!fiche) continue;
        vueSetDetail(row, VUE_SOURCE_CDM, fiche);
        vueMergeEnrich(row, {
            source: VUE_SOURCE_CDM,
            updatedAt: cdmUpdatedAt(fiche),
            values: vueCdmValeurs(fiche),
        });
    }
    vueRenderMonsters(model);
    vueExpose(model);
    return newly;
}

function cdmSetNextButton(button, lines) {
    button.replaceChildren(...lines.flatMap((line, index) => (index > 0 ? [app.ui.el('br'), line] : [line])));
}

function cdmNextButton() {
    const existing = document.getElementById('MZ_boutonSuiteCdM');
    if (existing) return existing;
    const button = app.ui.el('div', {
        attr: { id: 'MZ_boutonSuiteCdM' },
        style: {
            position: 'fixed',
            border: '1px solid black',
            bottom: app.ui.pick({ desktop: '10px', mobile: '55px' }),
            right: app.ui.pick({ desktop: '10px', mobile: '5px' }),
            fontSize: app.ui.pick({ desktop: 'large', mobile: 'small' }),
            padding: '5px',
            backgroundImage: 'url("/mountyhall/MH_Packs/packMH_parchemin/fond/fond2.jpg")',
            color: 'black',
            borderRadius: '10px',
            cursor: 'pointer',
            zIndex: '500',
        },
    });
    button.title = 'Shift-Click pour faire disparaitre ce bouton sans demander les CdMs';
    document.body.append(button);
    return button;
}

/** Monster name and id from MonsterView's title, with v1's dead-monster fallback. */
function cdmMonsterTitle() {
    const node = document.evaluate(
        "//div[@class='view']//thead//h2", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null,
    ).singleNodeValue;
    let texte = node?.firstChild?.nodeValue ?? '';
    if (texte !== '' && !texte.includes('existe pas')) return texte;
    for (const event of document.getElementsByClassName('mh_tdpage MORT')) {
        const monstreMort = event.getElementsByClassName('monstre');
        if (monstreMort.length === 0) continue;
        const eltNom = monstreMort[0];
        texte = eltNom.textContent;
        let current = eltNom;
        while ((current = current.parentNode)) {
            const sibling = current.nextSibling;
            if (!sibling || sibling.nodeType !== Node.TEXT_NODE) continue;
            texte = `${texte} ${sibling.textContent.replace(/[ .]/g, '')}`;
            break;
        }
    }
    return texte;
}

/** v1 `traiteMonstre`: insert the CdM block (collapsed) before the MonsterView h3. */
async function cdmMonsterView(ctx) {
    let texte;
    try {
        texte = cdmMonsterTitle();
    } catch (exc) {
        ctx.log.warn('Impossible de lire le nom du monstre', exc);
        return;
    }
    if (!texte) {
        ctx.log.warn('Impossible de trouver le nom du monstre');
        return;
    }
    let nom = texte.slice(0, texte.indexOf('(') - 1);
    if (nom.includes(']')) nom = nom.slice(0, nom.indexOf(']') + 1);
    const match = texte.match(/[^\]]\].*\((\d+)\)/) || texte.match(/\((\d+)\)/);
    if (!match) {
        ctx.log.warn(`Impossible de trouver l'id du monstre dans le nom ${texte}`);
        return;
    }
    const id = Number(match[1]);

    let fiche = (app.cache.get('cdm') ?? [])
        .find((entry) => 'id' in entry && Number(entry.id) === id);
    if (!fiche) {
        // shortcut: a cache miss is not written back to the CdM cache; add it if MonsterView becomes common.
        const data = await app.http.postJson(CDM_URL, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `l=${JSON.stringify([{ index: 0, id, nom }])}`,
        });
        fiche = (Array.isArray(data) ? data : [])
            .find((entry) => 'id' in entry && Number(entry.id) === id);
    }
    if (!fiche) {
        ctx.log.info('CdM : aucune fiche pour ce monstre');
        return;
    }

    const nodeInsert = document.evaluate(
        "//div[@class='view']//h3", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null,
    ).singleNodeValue;
    if (!nodeInsert?.parentNode) {
        ctx.log.warn("CdM : point d'insertion introuvable");
        return;
    }
    const body = app.ui.el('div', { style: { display: 'none' } }, vueMonsterPopupBody(fiche, { base: { nom } }));
    const block = app.ui.el('div', {
        attr: { id: 'mz-cdm-monster' },
        class: 'mh_tdpage',
        style: { width: '350px', maxWidth: '100%', margin: '5px auto', border: '1px solid var(--color-dark)' },
    }, [
        app.ui.el('div', {
            class: 'mh_tdtitre',
            text: `CdM de ${nom} (N° ${id})`,
            style: { cursor: 'pointer', padding: '5px' },
            on: {
                click: () => {
                    body.style.display = body.style.display === 'none' ? '' : 'none';
                },
            },
        }),
        body,
    ]);
    nodeInsert.parentNode.insertBefore(block, nodeInsert);
}

/** Walk a CdM message and collect v1's `tabCdM` lines plus the wound/PV rows. */
function cdmAnalyseElement(element, result, log) {
    for (const child of element.childNodes) {
        let text;
        switch (child.nodeName) {
            case '#text':
                text = child.nodeValue;
                // falls through
            case 'P':
            case 'B':
                if (text === undefined) text = child.innerText || child.textContent || '';
                text = text.trim();
                if (text !== '') {
                    if (/aux *alentours* *de/i.test(text)) result.txtHeure = text;
                    if (/Connaissance *des* *Monstres/i.test(text)) result.ok = true;
                    result.tabCdM.push(text);
                }
                break;
            case 'TABLE':
                for (const row of child.rows) {
                    const cells = [];
                    for (const cell of row.cells) {
                        cells.push((cell.innerText || cell.textContent || '').trim());
                    }
                    if (cells.length >= 2) {
                        if (/Blessure/i.test(cells[0])) {
                            result.trBlessure = row;
                            result.txtBlessure = cells[1];
                        } else if (/Points* *de *Vie/i.test(cells[0])) {
                            result.txtPv = cells[1];
                        }
                    }
                    result.tabCdM.push(cells);
                }
                break;
            case 'DIV':
                cdmAnalyseElement(child, result, log);
                break;
            case 'BR':
            case '#comment':
            case 'STYLE':
            case 'SCRIPT':
                break;
            case 'A':
                if (child.title === 'Copier le texte') break;
                // falls through
            default:
                text = child.innerText || child.textContent || '';
                if (text !== '') result.tabCdM.push(text);
                log.warn(`CdM : type d'élément non traité (${child.nodeName})`);
                break;
        }
    }
}

/** v1 `MZ_analyseCdM`: parse one CdM container, `ignoreAbsent` for optional elements. */
function cdmParseCdm(id, log, ignoreAbsent = false) {
    const element = document.getElementById(id);
    if (!element) {
        return ignoreAbsent ? { ok: false } : { ok: false, error: `Pas d'elt ${id}` };
    }
    const result = { ok: false, tabCdM: [] };
    cdmAnalyseElement(element, result, log);
    return result;
}

/** v1 `insertButtonCdm`: add the send button, mobile template clone first. */
function cdmInsertButton(nextName, onClick, text = 'Participer au bestiaire MZ') {
    const template = document.getElementsByName(nextName)[0];
    const container = template?.parentNode;
    if (container) {
        const clone = container.cloneNode(true);
        const spans = [...clone.getElementsByTagName('span')];
        if (spans.length > 0 && spans.every((span) => span.getElementsByTagName('span').length === 0)) {
            for (const span of spans) span.textContent = text;
            const input = clone.getElementsByTagName('input')[0];
            if (input) {
                input.addEventListener('click', onClick);
                input.value = text;
                input.type = 'button';
                container.parentNode?.insertBefore(clone, container);
                return input;
            }
        }
    }

    let target = template ?? document.getElementById(nextName);
    if (!target) target = document.getElementsByTagName('tfoot')[0]?.getElementsByTagName('a')[0];
    if (!target?.parentNode) return undefined;
    const button = app.ui.el('a', {
        class: ['submit', 'ui-btn'],
        text,
        attr: { href: '#' },
        style: { marginLeft: '3px' },
        on: {
            click: (event) => {
                event.preventDefault();
                onClick(event);
            },
        },
    });
    target.parentNode.insertBefore(button, target);
    return button;
}

/** Green status line inserted before the action's button, like v1 `MZ_comp_addMessage`. */
function cdmAddMessage(log, nextName, message, id) {
    let target = document.getElementsByName(nextName)[0];
    if (target) target = target.parentNode;
    else target = document.getElementById(nextName);
    if (!target?.parentNode) {
        log.warn(`CdM : impossible d'ajouter le message, pas de ${nextName}`);
        return undefined;
    }
    const paragraph = app.ui.el('p', {
        text: message,
        style: { color: 'green' },
        ...(id ? { attr: { id } } : {}),
    });
    target.parentNode.insertBefore(paragraph, target);
    return paragraph;
}

/** v1 `getPVsRestants`: remaining PV text for the "Points de Vie restants" row. */
function cdmPvsRestantsText(pvText, blessText) {
    const bless = Number(String(blessText ?? '').match(/\d+/)?.[0]);
    if (!bless) return undefined;
    const numbers = (String(pvText ?? '').match(/\d+/g) ?? []).map(Number);
    if (numbers.length === 0) return undefined;
    const rest = vuePvsRestants({ min: numbers[0], max: numbers[1] }, bless);
    let value;
    if (rest.min) value = rest.max ? `Entre ${rest.min} et ${rest.max}` : `\u2A7E${rest.min}`;
    else value = rest.max ? `\u2A7D${rest.max}` : 'inconnu';
    return { label: 'Points de Vie restants : ', value };
}

/** v1 `MZ_comp_addPvRestant`: append the estimated remaining PV row after the wound row. */
function cdmAddPvRestant(result, log) {
    if (result.txtBlessure === undefined || result.txtPv === undefined || !result.trBlessure) return;
    const pv = cdmPvsRestantsText(result.txtPv, result.txtBlessure);
    if (!pv) return;
    const tr = app.ui.el('tr');
    const th = app.ui.el('th', { text: pv.label });
    th.className = result.trBlessure.cells[0]?.className ?? '';
    const td = app.ui.el('td', {}, [
        pv.value,
        app.ui.el('span', {
            text: ' (Calculé par Mountyzilla)',
            style: { fontSize: 'small', fontStyle: 'italic' },
        }),
    ]);
    tr.append(th, td);
    result.trBlessure.parentNode.insertBefore(tr, result.trBlessure.nextSibling);
    log.debug(`CdM : PV restants estimés ${pv.value}`);
}

/** POST `cdm_json` to MZ and write the server answer into the button or status message. */
async function cdmSend(ctx, data, { button, message } = {}) {
    const setText = (text) => {
        if (button) {
            if (button.nodeName === 'INPUT' || button.nodeName === 'BUTTON') button.value = text;
            else button.textContent = text;
            if (button.parentNode?.firstChild?.nodeName === 'SPAN') {
                button.parentNode.firstChild.textContent = text;
            }
        }
        if (message) {
            message.textContent = `Envoi à MZ : ${text}`;
            message.style.textAlign = 'center';
            message.style.fontSize = 'smaller';
        }
    };
    try {
        const response = await app.http.post(CDM_SEND_URL, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `cdm_json=${encodeURIComponent(JSON.stringify(data))}`,
        });
        // v1 cleared the cached CdM list after a send so the next view fetches fresh data.
        app.cache.remove('cdm');
        app.cache.remove('cdm_merge');
        setText(response);
        if (button) button.disabled = true;
        ctx.log.info(`CdM : envoi accepté (${response})`);
    } catch (exc) {
        setText(`Erreur MZ ${exc.message ?? 'inconnue'}`);
        ctx.log.warn('CdM : envoi impossible', exc);
    }
}

/** Competence or talent result page: parse `msgEffet`/`msgDiv`, auto-send or offer a button. */
async function cdmSendComp(ctx) {
    let result = cdmParseCdm('msgEffet', ctx.log, true);
    if (!result.ok) result = cdmParseCdm('msgDiv', ctx.log, true);
    if (!result.ok) {
        ctx.log.debug('CdM : aucune CdM trouvée sur le résultat');
        return;
    }
    cdmAddPvRestant(result, ctx.log);

    const data = { tabCdM: result.tabCdM, idTroll: ctx.numTroll };
    const hserveur = document.getElementById('hserveur');
    if (hserveur) {
        const tstamp = hserveur.innerText || hserveur.textContent;
        if (tstamp !== undefined) data.tstamp = tstamp.replace(/\]/, '').trim();
    }

    if (app.options.get('cdm', 'autoSend')) {
        const message = cdmAddMessage(ctx.log, 'termAction', 'CdM envoyée vers la base MountyZilla !', 'MZ_msgCdM');
        await cdmSend(ctx, data, { message });
        return;
    }
    const button = cdmInsertButton('termAction', () => cdmSend(ctx, data, { button }));
    if (!button) ctx.log.warn("CdM : point d'insertion du bouton d'envoi introuvable");
}

/** Bot message: parse `messageContent`, require a timestamp, offer v1's manual send button. */
async function cdmSendBot(ctx) {
    const result = cdmParseCdm('messageContent', ctx.log);
    if (!result.ok) {
        if (result.error) {
            ctx.log.warn(`CdM : ${result.error}`);
            cdmAddMessage(ctx.log, 'bForward', `Erreur MZ, ${result.error}`);
        }
        return;
    }
    cdmAddPvRestant(result, ctx.log);

    let txtHeure = result.txtHeure;
    if (!txtHeure) {
        const etimestamp = document.getElementById('messageDateHeure');
        if (etimestamp) txtHeure = etimestamp.innerText || etimestamp.textContent || '';
    }
    const match = txtHeure?.match(/\d+\/\d+\/\d+ +\d+:\d+:\d+/);
    if (!match) {
        ctx.log.warn('CdM : pas de date/heure dans le message du bot');
        cdmAddMessage(ctx.log, 'bForward', "Impossible d'envoyer la CdM à MZ, pas de date/heure");
        return;
    }

    const data = { tabCdM: result.tabCdM, idTroll: ctx.numTroll, tstamp: match[0].trim(), bMsgBot: 1 };
    // v1 keeps bot messages manual even when auto-send is enabled.
    const button = cdmInsertButton('bForward', () => cdmSend(ctx, data, { button }));
    if (!button) ctx.log.warn("CdM : point d'insertion du bouton d'envoi introuvable");
}

app.register({
    id: 'cdm',
    group: 'vue',
    options: {
        autoSend: {
            type: 'bool',
            label: 'Envoyer automatiquement les CdM vers la base MountyZilla',
            default: true,
            scope: 'troll',
            // shortcut: switch hidden until auto-send is validated on live pages, show it again then.
            visible: () => false,
        },
    },
    handlers: [{
        id: 'cdm/caracs',
        match: (page) => page.is('MH_Play/Play_vue'),
        phase: PHASE.fetch,
        guards: ['troll'],
        async run(ctx) {
            if (!ctx.state.vueReady) return;
            const model = await ctx.state.vueReady;
            const monsters = [...model.values()]
                .filter((row) => row.type === 'monstres' && !CDM_SKIPPED.test(row.base.nom ?? ''));
            if (monsters.length === 0) {
                ctx.log.info('CdM : aucun monstre demandable dans la vue');
                return;
            }

            const unique = cdmUniqueMonsters(monsters);
            const total = unique.length;
            const processed = new Set();
            const remaining = () => unique.filter((row) => !processed.has(row.id));
            const data = await cdmRequest(unique.slice(0, CDM_MAX_PER_REQUEST));
            const matched = cdmApplyFiches(model, monsters, unique, processed, data);
            let rest = remaining();
            if (rest.length === 0) {
                ctx.log.info(`CdM : ${processed.size}/${total} fiche(s) associée(s)`);
                return;
            }
            ctx.log.info(`CdM : ${processed.size}/${total} fiche(s) associée(s), ${rest.length} restante(s)`);
            const button = cdmNextButton();
            const requestNext = async (event) => {
                if (event?.shiftKey) {
                    button.remove();
                    return;
                }
                button.style.cursor = '';
                button.onclick = (evt) => { if (evt?.shiftKey) button.remove(); };
                try {
                    while (remaining().length > 0) {
                        const pending = remaining();
                        cdmSetNextButton(button, [`en cours ${processed.size}/${total}`]);
                        app.cache.remove('cdm_merge');
                        const before = processed.size;
                        const nextData = await cdmRequest(pending.slice(0, CDM_MAX_PER_REQUEST));
                        cdmApplyFiches(model, monsters, unique, processed, nextData);
                        if (processed.size === before) {
                            ctx.log.warn(`CdM : aucun résultat pour ${pending.slice(0, CDM_MAX_PER_REQUEST).length} monstre(s)`);
                            break;
                        }
                    }
                } catch (exc) {
                    ctx.log.warn('CdM : récupération des CdM restantes impossible', exc);
                }
                rest = remaining();
                if (rest.length === 0) {
                    button.remove();
                    ctx.log.info(`CdM : ${processed.size}/${total} fiche(s) associée(s)`);
                    return;
                }
                cdmSetNextButton(button, [
                    `${processed.size} CdM(s) récupérées`,
                    'Cliquer ici pour demander les CdMs',
                    `des ${rest.length} monstres restants`,
                ]);
                button.style.cursor = 'pointer';
                button.onclick = requestNext;
            };
            cdmSetNextButton(button, [
                `${matched} CdM(s) récupérées`,
                'Cliquer ici pour demander les CdMs',
                `des ${rest.length} monstres restants`,
            ]);
            button.onclick = requestNext;
        },
    }, {
        id: 'cdm/monster-view',
        match: (page) => page.is('View/MonsterView'),
        phase: PHASE.fetch,
        order: 1,
        run: cdmMonsterView,
    }, {
        id: 'cdm/send',
        match: (page) => page.is('MH_Play/Play_a_ActionResult')
            || page.is('MH_Play/Play_a_TalentResult')
            || page.is('Messagerie/ViewMessageBot'),
        phase: PHASE.render,
        order: 20,
        guards: ['troll'],
        async run(ctx) {
            if (ctx.page.is('MH_Play/Play_a_ActionResult')) {
                if (document.body?.id !== 'p_comptenceconnaissancedesmonstres') return;
                await cdmSendComp(ctx);
            } else if (ctx.page.is('MH_Play/Play_a_TalentResult')) {
                await cdmSendComp(ctx);
            } else {
                await cdmSendBot(ctx);
            }
        },
    }],
});
