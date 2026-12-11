/** *****************************************************************************
 *  Dispatch: run matching handlers in phase order, with guards and isolation.
 *******************************************************************************/

function dispatch() {
    dispatchStarted = true;
    try {
        const page = createPage();
        const state = {};

        // Evaluate matchers per handler: a broken matcher must not starve the others.
        const ordered = [];
        for (const handler of handlers) {
            try {
                if (handler.match(page)) ordered.push(handler);
            } catch (exc) {
                app.log.notify(`Handler ${handler.id} : match en échec`, { exc });
            }
        }
        ordered.sort((a, b) => a.phase - b.phase || a.order - b.order || a.id.localeCompare(b.id));

        app.log.debug(`Ordre des handlers : ${ordered.map((h) => h.id).join(' → ') || '(aucun)'}`);

        for (const handler of ordered) {
            // One failing feature must not cancel the others.
            try {
                const ctx = {
                    page,
                    numTroll,
                    params: page.params,
                    isDesktop: vue === 'desktop',
                    handler,
                    log: app.log.with(handler.id),
                    state,
                };

                let allowed = true;
                for (const name of handler.guards) {
                    const guard = GUARDS[name];
                    if (!guard) {
                        app.log.warn(`Garde non implémentée : ${name} (handler ${handler.id})`);
                        allowed = false;
                        break;
                    }
                    if (!guard(ctx)) { allowed = false; break; }
                }
                if (!allowed) continue;

                const result = handler.run(ctx);
                // Async handlers are allowed: report a rejected promise like a sync throw.
                if (result !== undefined && typeof result.then === 'function') {
                    result.catch((exc) => app.log.notify(`Handler ${handler.id} en échec`, { exc }));
                }
            } catch (exc) {
                app.log.notify(`Handler ${handler.id} en échec`, { exc });
            }
        }
    } catch (exc) {
        app.log.notify('Répartition : échec inattendu', { exc });
    }
}

dispatch();
