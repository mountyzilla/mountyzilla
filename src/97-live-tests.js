/** *****************************************************************************
 *  Live-only checks: options round-trip. Delete when done.
 *******************************************************************************/

app.register({
    id: 'live-tests',
    group: 'testing',
    handlers: [
        {
            id: 'live-tests/options',
            match: (page) => page.is('MH_Play/Options/Play_o_Interface') || page.is('installPack'),
            phase: PHASE.late,
            guards: [],
            run(ctx) {
                const keys = ['optionBool', 'optionText', 'optionNumber', 'optionPassword', 'optionListOne', 'optionListAny', 'optionRecords'];
                const button = app.ui.id('opts')?.querySelector('input.mh_form_submit');
                if (!button) { ctx.log.warn('Options de test : bouton Sauvegarder introuvable'); return; }
                // The save is async; read once its writes have settled, then report.
                button.addEventListener('click', () => window.setTimeout(() => {
                    try {
                        const dump = keys.map((key) => `${key}=${JSON.stringify(app.options.get('live-tests', key))}`).join(', ');
                        ctx.log.notify(`dump : ${dump}`, {title: 'Options de test'});
                    } catch (exc) {
                        ctx.log.notify('Options de test : lecture impossible', { exc });
                    }
                }, 0));
            },
        },
    ],
    options: {
        optionBool: {
            type: 'bool',
            label: "Option test booléen",
            default: false,
            scope: 'troll',
        },
        optionText: {
            type: 'text',
            label: "Option test texte",
            scope: 'troll',
        },
        optionNumber: {
            type: 'number',
            label: "Option test nombre",
            default: 0,
            scope: 'troll',
        },
        optionPassword: {
            type: 'password',
            label: "Option test mot de passe",
            // v1-compatible MD5: one byte per UTF-16 code unit, not UTF-8 (see md5Hex).
            hash: 'md5',
            scope: 'troll',
        },
        optionListOne: {
            type: 'list',
            label: "Option test liste (choix unique)",
            oneOf: ['choix 1', 'choix 2', 'choix 3'],
            default: 'choix 1',
            scope: 'troll',
        },
        optionListAny: {
            type: 'list',
            label: "Option test liste (choix multiple)",
            anyOf: ['choix 1', 'choix 2', 'choix 3'],
            default: ['choix 1', 'choix 3'],
            scope: 'troll',
        },
        optionRecords: {
            type: 'records',
            label: "Option test enregistrements répétables",
            default: [],
            scope: 'troll',
            fields: {
                active: {
                    type: 'bool',
                    label: 'Booléen',
                    default: false,
                },
                name: {
                    type: 'text',
                    label: 'Texte',
                },
                count: {
                    type: 'number',
                    label: 'Nombre',
                    default: 0,
                },
            },
        },
    },
});
