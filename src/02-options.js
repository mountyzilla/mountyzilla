/** *****************************************************************************
 *  Options page: one collapsible block, one segment per feature group.
 *******************************************************************************/

/** Display title: capitalize the group key, no second label to keep in sync. */
function optionGroupTitle(group) {
    return group.charAt(0).toUpperCase() + group.slice(1);
}

function optionControlId(entry) {
    return `mz_opt_${entry.fullKey.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
}

/** Native control for one declared option; the browser validates the input. */
function createOptionControl(entry, value) {
    const { type } = entry.schema;
    const id = optionControlId(entry);

    if (type === 'bool') {
        const input = app.ui.el('input', {
            style: { margin: 0, accentColor: 'var(--color-link)' },
            attr: { id, type: 'checkbox', ...(value ? { checked: '' } : {}) },
        });
        return { id, node: input, read: () => input.checked };
    }

    if (type === 'text' || type === 'number' || type === 'password') {
        const input = app.ui.el('input', {
            class: 'TextboxV2',
            // Fixed basis, but allowed to shrink on narrow screens.
            style: { flex: '0 1 12em', width: '12em', minWidth: '6em', maxWidth: '100%', boxSizing: 'border-box' },
            attr: {
                id,
                type,
                // A password starts empty: an empty value means "unchanged".
                value: type === 'password' ? '' : String(value ?? ''),
                ...(type === 'number' ? { step: 'any', required: '' } : {}),
                ...(type === 'password' ? {
                    // An absent or empty value means there is nothing to keep.
                    placeholder: value ? '(inchangé)' : '(vide)',
                    autocomplete: 'new-password',
                } : {}),
            },
        });
        return {
            id,
            node: input,
            read: () => type === 'number' ? input.valueAsNumber : input.value,
        };
    }

    if (type === 'list') {
        // oneOf selects a single value, anyOf selects an array of values.
        const multiple = Array.isArray(entry.schema.anyOf);
        const choices = multiple ? entry.schema.anyOf : entry.schema.oneOf;
        const selected = multiple ? (Array.isArray(value) ? value : []) : [value];
        const options = choices.map((choice, index) => {
            const selectedAttr = selected.some((item) => item === choice) ? { selected: '' } : {};
            return app.ui.el('option', {
                text: String(choice),
                attr: { value: String(index), ...selectedAttr },
            });
        });
        const select = app.ui.el('select', {
            class: 'form-control',
            attr: {
                id,
                ...(multiple ? { multiple: '', size: '2' } : {}),
                required: '',
            },
        }, options);
        return {
            id,
            node: select,
            read: () => multiple
                ? [...select.selectedOptions].map((option) => choices[Number(option.value)])
                : choices[Number(select.value)],
        };
    }

    return undefined;
}

function createOptionRow(entry, value, onDirty) {
    const control = createOptionControl(entry, value);
    if (!control) {
        app.log.warn(`Options : type inconnu (${entry.schema.type}) pour ${entry.fullKey}`);
        return undefined;
    }

    const label = app.ui.el('label', {
        attr: { for: control.id },
        text: entry.schema.label,
        // A long label wraps in place; the control stays right next to it.
        style: { flex: '0 1 auto', minWidth: 0, overflowWrap: 'anywhere' },
    });
    control.node.addEventListener('input', () => onDirty(entry, control));
    control.node.addEventListener('change', () => onDirty(entry, control));

    // Checkboxes keep the box first; every other control follows its label.
    const children = entry.schema.type === 'bool' ? [control.node, label] : [label, control.node];
    const row = app.ui.el('div', {
        style: {
            display: 'flex',
            alignItems: 'center',
            gap: '4px 8px',
            padding: '4px 6px',
            minWidth: 0,
        },
    }, children);

    return { row, control };
}

/** Render the page once; edits stay in the DOM until the save button is used. */
function renderOptionsPage() {
    const insertPoint = app.ui.isDesktop
        ? app.ui.id('footer', 'footer1', 'footer2')
        : document.getElementsByTagName('main')[0]?.lastElementChild;
    if (!insertPoint?.parentNode) {
        app.log.warn("Options : point d'insertion introuvable");
        return;
    }

    const pending = new Map();
    let saving = false;
    const saveButton = app.ui.el('input', {
        class: 'mh_form_submit',
        style: { display: 'none', cursor: 'pointer' },
        attr: { type: 'button', value: 'Sauvegarder' },
        on: {
            click: (event) => {
                event.preventDefault();
                return save();
            },
        },
    });

    const refreshSave = () => {
        saveButton.style.display = pending.size ? '' : 'none';
    };

    const markDirty = (entry, control) => {
        if (entry.schema.type === 'password' && control.node.value === '') {
            pending.delete(entry.fullKey);
        } else {
            pending.set(entry.fullKey, { entry, control });
        }
        refreshSave();
    };

    async function save() {
        if (saving) return;
        saving = true;
        try {
            for (const [fullKey, { entry, control }] of [...pending]) {
                if (entry.schema.type === 'password' && control.node.value === '') {
                    pending.delete(fullKey);
                    continue;
                }
                if (!control.node.checkValidity()) {
                    control.node.reportValidity();
                    continue;
                }
                try {
                    await app.options.set(entry.featureId, entry.key, control.read());
                    if (entry.schema.type === 'password') control.node.value = '';
                    pending.delete(fullKey);
                } catch (exc) {
                    app.log.notify(`Option ${fullKey} : enregistrement impossible`, { exc });
                }
            }
        } finally {
            saving = false;
            refreshSave();
        }
    }

    const groups = new Map();
    for (const entry of app.options.list()) {
        if (entry.schema.visible && !entry.schema.visible()) continue;
        if (!groups.has(entry.group)) groups.set(entry.group, []);
        groups.get(entry.group).push(entry);
    }

    const inner = app.ui.el('div', { class: 'collapsible-content-inner' });
    if (groups.size === 0) {
        inner.append(app.ui.el('div', { text: 'Aucune option déclarée pour le moment.' }));
    }
    for (const [group, entries] of groups) {
        inner.append(app.ui.el('h3', {
            class: 'mh_tdtitre',
            text: optionGroupTitle(group),
            // Mobile list-entry look, inlined because the pack that provides it is not always loaded.
            ...(app.ui.isDesktop ? {} : {
                style: {
                    background: '#fff linear-gradient(#fff, #f1f1f1)',
                    border: '1px solid #ccc',
                    color: 'var(--color-5, #000)',
                    margin: '0 0 .5em',
                    padding: '.5em 1.1em',
                    textShadow: '0 1px 0 #eee',
                    textAlign: 'left',
                },
            }),
        }));

        const grid = app.ui.el('div', {
            style: {
                display: 'grid',
                // Rows sit in as many columns as fit and wrap to a new line when they do not.
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22em), 1fr))',
                gap: '2px 16px',
            },
        });
        for (const entry of entries) {
            let value = entry.schema.default;
            try { value = app.options.get(entry.featureId, entry.key); } catch { /* troll id unknown: default */ }
            const built = createOptionRow(entry, value, markDirty);
            if (built) grid.append(built.row);
        }
        inner.append(grid);
    }

    const block = app.ui.el('div', {
        class: 'mh_tdpage collapsible-wrap',
        style: { position: 'relative' },
        attr: { id: 'opts' },
    }, [
        // Native dropdowns ignore inline styles on <option>; the rule has to be a stylesheet.
        app.ui.el('style', {
            text: '#opts select option:checked, #opts select option[selected] { background-color: var(--color-link); color: var(--color-link-hover); }',
        }),
        app.ui.el('input', { class: 'toggle', attr: { id: 'mz_inner_opts', type: 'checkbox', checked: '' } }),
        app.ui.el('label', {
            class: 'lbl-toggle mh_tdtitre',
            attr: { for: 'mz_inner_opts' },
        }, [
            app.ui.el('h3', { text: 'Mountyzilla : Options' }),
            app.ui.el('div', {
                style: { display: 'inline-block', paddingLeft: '7px', paddingRight: '7px', cursor: 'default' },
            }, [saveButton]),
        ]),
        app.ui.el('div', { class: 'collapsible-content' }, [inner]),
    ]);

    insertPoint.parentNode.insertBefore(block, insertPoint);
    insertPoint.parentNode.insertBefore(app.ui.el('br'), block);
}

app.register({
    id: 'options-page',
    group: 'core',
    handlers: [{
        id: 'options-page/render',
        match: (page) => page.is('MH_Play/Options/Play_o_Interface') || page.is('installPack'),
        phase: PHASE.render,
        guards: [],
        run() {
            updateTroll(); // the page carries the troll id; per-troll options need it
            renderOptionsPage();
        },
    }],
});
