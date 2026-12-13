// ==UserScript==
// @name        moutyzilla
// @namespace   MH
// @description Client MountyZilla
// @icon        data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMAUExURQAAAAUDBQwKBxQKBBwKEBkTBBwaJCQUBCQcCS4cBzASBDwWBDIeGCQGJDweLCwjETQkDjQqFDw0HDQqNDw2NEAeFEAlCkIsCkElF0EsFkwpEUwuHEQzFkw0ElwtH1w6BFQ1EVM8FVw5F14+GEEqLEwiNEE1J0wzLE88LFgsNFQzKV40Jl88KWw+HGQzN2E7N2w2NEQ+THA+QFRDIFZELFxCIFxKJFxNMl9VP2dEGmRLGXRLF2dEKWhMJ2ZENGdNOmJSLmxUK2xXP3RKLHdMP3BeKHdaL3pUInRfOnhVMWRaRGheSH9FR3dVQ3ZaQHReRnRmTHxhRn9pV39xZ4A8RIRMOIRXKYxWJIxfJ4xaPIBgKYFgNoNnNY9oMY1pPoRwNJBhNpFvPZxvPpxwMpx3P6RsOKRyPKR4O4RNSIxGVJBSRJZYT4NnRo9gRIRiVIxiXIRwR45wToRwVIR2WJBnTpxnRJR4QJx+RJJ4U5R+VJxwVpx9UIxqYIxyZI94YZJ+YJx+YpR+cKluSad6T6d+T6l+Qax6QLRuTLR+QLR6XKR4YKR+bJ+FObCEO52DXYyCZJCEbJyKfKOESqGNX6yFWK+MXbKER7GMSbyDRryNR7SFXLyLWbyTT7SUXbyaVKGDcayUYK6QbqSRda+YeLSaZLyWYbyZb7efd7ySfLqgZrymcMSRQcSRT8SXTcyXTMufU8maXMeVY9ShW9imX8agbcugYMyqbMSmfsimccqsf9ambNSrZdytZtSseNyybNyweOC3dey+f4yOnJSGiKyKhKyYiLSSlLCgiLSmjLylibSqlLasnryskLyyqLy2xMSihMWskc+0gceyl8i2mNS4k9S+mNy5ksi5psq+ptS8qNy+tOS+gOC+lNzClMzCrNTEp9TKrN/Eo9jFt9rMtuTEjOzDi/DLlPzKnPTVmuDLqO7NqOTOtuzSoePTuvDVsPvdtPzevPzisOTaw+zUwe/cwu3dzeTa1Pbjw/TmzPzmzvzuxPvr1Pzy2fz35/z+9AAAAEG26sQAAAEAdFJOU////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wBT9wclAAAACXBIWXMAAA7CAAAOwgEVKEqAAAAAGHRFWHRTb2Z0d2FyZQBwYWludC5uZXQgNC4wLjOM5pdQAAAGpElEQVRIS3WVD1wT5xnHwdUVWjacW9XQ4Ay6mipqV4MYyRlgeJBVtGrrXBKoiXRxBWxo1WXEqRXoulbSDUkiGqZAhVlJAiFX/oSYuI6mTLryJzUytTQ5SE0woHAsSd9j7EISTJT9Pnef5O6e7+d9nz/v80TMzKcJ4vZ6/f8f0byA2+QBAJsMPIVrPgC4unFsEP0POgoCb+YEwHyAt6fO9hWGT0+jk48QwNUzD4D3J4lu251O5323wxN45xcY+jP2OIBbSBKjpvl8/Q3tLac1ZAkAHNwB/DEAR2lS7YEDfHaaBBbobwQIL/EzeYNXiz/qNHCPMivfTaGvjIshQXACz9DqIqJLhMxhba/IvEDsMAwAU66b74jY8fE02s6XxLxqmCI3mKe9k6OD7cPVXHqWi1gnDJhAMeeO5zZGXXca9H36yuqa+N9ViD4UVUjlytPbIFENRtiEAhiKtZftQKVv3Ws8myNuq79YKTpDid4k5qZx2XDq7z/q9cUsFEBd7Tnxe77LO26WSYUFJ0XaUvFRFpmzS1TfWl8i7euz+QIQCngGoGcXbn5Qmd4ugeITV1MvZm08mgtxahrqilrtw87BKZ9RuA806o+//3bq5peTf/LzPSTG0qjVUAJLUl0vhaX3xlB0NsJhgGtVDHUXPTryiU//9feXYkm7agqfYRZIeq3adgxDv/HbhAL48Zi64Za9UYvWrGEyIRhyOHjiHSdQYL73wG2Z8GcwFAA26pC9hU1axjiULhR1s3giWFtd5PgcM1swy1zhhgKmz+82yzctJtcWFTR0pwspDL09Ncssue29iWFB+1AAN7VpK7kbY6Ph9LdS02tEsUkNPTRR20AtioGHp+8hgHc9ly7kMVY9sWzFy5bS/SIJZ8ni2B9JHA6LryLmNAeAgRN1EmHiD3+wujY5Op7COipnc5PJ5LQTJhBqPwcAy8d3jTr51lXH+h4c/+lpYZ4MptRB2hK4ogEPO0UBALi67C1NVQJ+cycy3MC+XCfN48HiZO5eurTPn7CggoBpuFOlbGxENE2I/njMSs4+saQoOyq1Gkq73D7PCvjN1hG1SqVSNjUXM0kLnqSXCugwi0rKkm6BOdqw5uEHQJdV5wNapBsWREZGbuTw8pI4/ByYDlfwc5tNjwHeyW57CwF0Nq+JjFwYtZDGgOvTuI1yAb/k/JH89485QohZAPx70K5TqzsNGd9bsGjRCgqtIO6AXNGmVZz9Y/5vX3yzuAaftZ1VALDZr3Yavn1/2ZMMiJ7CyTpDl6k62trUZ0/lv5KRnlHY+7DR+oH+HvzuvfG/rSdlCtj7c3icPq5cqdFfrpadyj+YuPPF7X/qm8u2H3Blf2azntwaBwnKeILSbtbFitN/RZDLFysOH8zftfXgkcYRR7D8ZoEZ0Lth/dq1MYvS+GV5PGl3Lixmy5s6Pvm44kj+YeHWQuSWEwumzw98d/PCH06KukzUndvgJEkuFyqAfoMYblsr39jOpK4vREbGgCuQPj/g6f3HByezPzicben5cHMydSmZxeLpjE5n9ivPpzNfKOkYGQdfYziOE67PAtO2C8UU8tIV8UuSsk7Umfp3xybmZiLG+wOJr65//mcZMt3I2HQtaefuWsIRHzBt2XMoDuKWyWT8fSkUyqYzPe8sZaXIDO6eTH7hwe2vNiFGO/72U8uXr81GfQMFdJGfSYK1ROY0KqWy/LUt8TuOQfp1ZYZxS+6l+uJzJUqdcWScxsjPf2P5bgIAJg68hDncqfQVn1KtuVKembghtyRFph9zceq1JeebEN1Ve83KPNmpvUUOEOEZ7dX/KmHgLqJUNaqUGm0rckWw8hfbEnhKg9OTxZFfamrp0F2tZu2vUr7OHyJ88Ixixl8Lh+7riNNwRYm0tSLKqn3wFnY5MuL97y9JcJ5coZALeLz3zr5e4psuEa5Dfbc4wtfM9mvGlsYqRUcH0qQSHJCX6+xW9PpiMo2Tk1dWXi57793SL2eTHdHPWsfJTYQozALxJY1GTVxqZXl5y1V9EZVMToI4ZQo1olYotOZAbUTMuBrERQlLoqOfejqOUXyuqpHYgEDxyY3eAfQbq9V6x2y+fcfhwnxDLgAAAMa+6v4L81wZn7WOkcFicY5+dAfz4tM4Tnxye9xTYX1mNtNegIOucWOnRrY/Ey6oG5xwT019gdps6KjLHdYBCPlricjeP4fG7deuIdKGUa9vcExd//QLFO1/2FODCgJet8VC7Hhg0BM0mQDA65uCjygIENuasKFE2w08/h/NzPwPOHaIyvrbq40AAAAASUVORK5CYII=
// @match       http://games.mountyhall.com/*
// @match       https://games.mountyhall.com/*
// @exclude     *trolls.ratibus.net*
// @exclude     *it.mh.raistlin.fr*
// @exclude     *mh2.mh.raistlin.fr*
// @exclude     *mhp.mh.raistlin.fr*
// @exclude     *mzdev.mh.raistlin.fr*
// @version     2.0.0
// @grant GM.getValue
// @grant GM.deleteValue
// @grant GM.setValue
// @grant GM.listValues
// ==/UserScript==

/** *****************************************************************************
 *  This file is part of Mountyzilla.                                           *
 *                                                                              *
 *  Mountyzilla is free software; you can redistribute it and/or modify         *
 *  it under the terms of the GNU General Public License as published by        *
 *  the Free Software Foundation; either version 2 of the License, or           *
 *  (at your option) any later version.                                         *
 *                                                                              *
 *  Mountyzilla is distributed in the hope that it will be useful,              *
 *  but WITHOUT ANY WARRANTY; without even the implied warranty of              *
 *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the               *
 *  GNU General Public License for more details.                                *
 *                                                                              *
 *  You should have received a copy of the GNU General Public License           *
 *  along with Mountyzilla; if not, write to the Free Software                  *
 *  Foundation, Inc., 51 Franklin St, Fifth Floor, Boston, MA  02110-1301  USA  *
 *******************************************************************************/

/** *****************************************************************************
 *  Entry: userscript metadata, licence notice, and the IIFE opening.
 *******************************************************************************/

(() => {
   'use strict';
/** *****************************************************************************
 *  Base: logger, environment, storage, cache, http, options and UI, plus the
 *  handler/option registries, the app object and the core troll/log features.
 *******************************************************************************/

const MZ_VERSION = (typeof GM_info !== 'undefined' && GM_info?.script?.version) || '2.0.0';
// Isolate v2 from a v1 running alongside: every key lives under "v<major>.".
const STORAGE_PREFIX = `v${MZ_VERSION.split('.')[0]}.`;

const LOG_LEVELS = Object.freeze({ debug: 10, info: 20, warn: 30, error: 40 });
const LOG_MIN_LEVEL = LOG_LEVELS.debug; // lower to LOG_LEVELS.debug while developing

const PHASE = Object.freeze({ parse: 100, fetch: 200, render: 300, late: 400 });
const GUARD_NAMES = Object.freeze(['troll', 'desktopOnly', 'optionEnabled', 'pageVersion']);
const OPTION_TYPES = Object.freeze(['bool', 'text', 'number', 'password']);
const OPTION_SCOPES = Object.freeze(['global', 'troll']);
const OPTION_HASHES = Object.freeze(['md5', 'sha-1', 'sha-256', 'sha-512']);
// shortcut: optionEnabled/pageVersion are named but not implemented yet; their handlers are skipped.
const GUARDS = Object.freeze({
    troll: (ctx) => ctx.numTroll !== undefined,
    desktopOnly: (ctx) => ctx.isDesktop,
});

/**
 * Remove the warning box with this number (v1 `tueAvertissement`).
 * Numbers are unique, so closing one never removes another.
 */
let noticeCount = 0;

function dismissNotice(num) {
    const notices = document.getElementsByName('avertissement');
    for (const notice of notices) {
        if (notice.num === num) {
            notice.parentNode.removeChild(notice);
            return;
        }
    }
}

/**
  * Build a logger. `with()` chains scopes, e.g. "vue/cdm".
  * Messages are French, scopes and identifiers are English.
  */
function createLogger(scope) {
    const tag = `[MZ|${MZ_VERSION}${scope ? `|${scope}` : ''}]`;
    const emit = (level, write, message, exc) => {
        if (LOG_LEVELS[level] < LOG_MIN_LEVEL) return;
        if (exc !== undefined) write(`${tag} ${message}\n---`, exc);
        else write(`${tag} ${message}`);
    };
    return Object.freeze({
        debug: (message, exc) => emit('debug', console.debug, message, exc),
        info: (message, exc) => emit('info', console.info, message, exc),
        warn: (message, exc) => emit('warn', console.warn, message, exc),
        error: (message, exc) => emit('error', console.error, message, exc),
        with: (child) => createLogger(scope ? `${scope}/${child}` : child),
        /**
         * Ported from v1 `avertissement`: log, then show a dismissible red box.
         * `duration` in ms (default 15 s); `blocking` disables click-to-close;
         * `exc` adds the console hint, or the stack when `log.stackInNotify` is on;
         * `title` becomes the bar label.
         */
        notify: (message, { duration, blocking, exc, title } = {}) => {
            const suffix = duration ? ` pour (${duration} ms)` : '';
            const label = `Avertissement${title ? ` ${title}` : ''}: ${message}${suffix}`;
            emit('error', console.error, label, exc);

            // Notifications can fire before a troll id exists (login page): default off then.
            let stackInNotify = false;
            try { stackInNotify = app.options.get('log', 'stackInNotify'); } catch { /* troll id unknown */ }
            const showHint = exc !== undefined && !stackInNotify;

            try {
                const wait = duration || 15000;
                const index = document.getElementsByName('avertissement').length;
                const num = noticeCount++;
                const box = app.ui.el('div', {
                    // Same look as the profile page blocks: brown title bar over a page body.
                    class: 'mh_tdpage',
                    attr: { name: 'avertissement' },
                    style: {
                        position: 'fixed',
                        // Stack upwards from the bottom, newest last.
                        bottom: `${10 + app.ui.pick({ desktop: 0, mobile: 45 }) + 45 * index}px`,
                        marginInline: '10px',
                        border: '3px solid red',
                        borderRadius: '7px',
                        overflow: 'hidden',
                        // Fallback when the play pack stylesheet is absent (login page).
                        backgroundColor: 'rgb(229, 222, 203)',
                        zIndex: 2 + index,
                        cursor: 'pointer',
                        fontSize: 'large',
                    },
                    on: blocking ? undefined : { click: () => dismissNotice(num) },
                }, [
                    title ? app.ui.el('div', { class: 'mh_tdtitre', style: { padding: '5px' } }, [
                        app.ui.el('h3', { text: title, style: { margin: '0' } }),
                    ]) : null,
                    app.ui.el('div', {
                        text: `${message}${showHint ? ' - Plus de détails en console (F12)' : ''}`,
                        style: { padding: '6px 24px 6px 6px' },
                    }),
                    stackInNotify && exc !== undefined ? app.ui.el('pre', {
                        text: `---\n${exc.message}\n${exc.stack}`,
                        style: { margin: '0', padding: '0 24px 6px 6px', whiteSpace: 'pre-wrap' },
                    }) : null,
                    app.ui.el('div', {
                        text: ' × ',
                        style: {
                            position: 'absolute',
                            top: '0',
                            right: '0',
                            color: 'black',
                            fontSize: 'inherit',
                            cursor: 'pointer',
                            zIndex: 2 + index,
                        },
                    }),
                ]);
                box.num = num;
                document.body.append(box);
                window.setTimeout(() => dismissNotice(num), wait);
            } catch (exc) {
                // Rendering must never mask the error being reported (e.g. no body at document-start).
                console.error('Avertissement : affichage impossible', exc);
            }
        },
    });
}

/** Desktop vs mobile, same heuristic as the 1.x code. */
function isDesktopView() {
    const nav = document.getElementsByTagName('nav');
    if (nav.length === 0) return true;
    return nav[0].className === 'compact mh_h' || nav[0].innerText.includes('|');
}

/** ViolentMonkey/Greasemonkey, integrated MH extension, or plain injection. */
function detectEnvironment() {
    if (typeof GM !== 'undefined' && typeof GM.getValue === 'function') return 'greasemonkey';
    if (typeof MH_mountyzilla_json !== 'undefined') return 'integrated';
    return 'none';
}

/** Page snapshot used by matchers; semantics fixed once, here. */
function createPage() {
    const pathname = location.pathname;
    const params = new URLSearchParams(location.search);
    const page = {
        path: pathname,
        url: location.href,
        params,
        is(route) {
            return pathname.indexOf(`/mountyhall/${route}`) === 0;
        },
        isWith({ url, params: expected }) {
            if (url !== undefined && !page.is(url)) return false;
            if (expected) {
                for (const [key, value] of Object.entries(expected)) {
                    if (params.get(key) !== value) return false;
                }
            }
            return true;
        },
    };
    return Object.freeze(page);
}

/**
 * UI vocabulary: one element builder plus the view differences worth hiding.
 * Value differences use `pick`; lookup differences use `id`; structural
 * differences stay in the feature with `isDesktop`.
 */
const ui = Object.freeze({
    isDesktop: isDesktopView(),

    pick({ desktop, mobile }) {
        return ui.isDesktop ? desktop : mobile;
    },

    /** Build an element from plain data. `class` may be a string or an array. */
    el(tag, { class: className, style, text, attr, on } = {}, children = []) {
        const node = document.createElement(tag);
        if (className !== undefined) node.className = Array.isArray(className) ? className.join(' ') : className;
        if (style) for (const [key, value] of Object.entries(style)) node.style[key] = value;
        if (text !== undefined) node.textContent = text;
        if (attr) for (const [key, value] of Object.entries(attr)) node.setAttribute(key, value);
        if (on) for (const [type, handler] of Object.entries(on)) node.addEventListener(type, handler);
        for (const child of [].concat(children)) {
            if (child === null || child === undefined || child === false) continue;
            node.append(child);
        }
        return node;
    },

    /** First element that exists among these ids (e.g. footer, footer1, footer2). */
    id(...ids) {
        for (const id of ids) {
            const node = document.getElementById(id);
            if (node) return node;
        }
        return undefined;
    },
});

/** Troll id exposed by the page, if any. */
function readNumTrollFromDom() {
    const body = document.body;
    let raw = body?.dataset?.idtroll;
    if (raw === undefined) {
        const el = document.getElementById('id') || document.getElementById('footer');
        raw = el?.getAttribute('data-id');
    }
    const id = Number.parseInt(raw, 10);
    return Number.isNaN(id) ? undefined : id;
}

/** Troll name exposed by the page, if any. */
function readNomTrollFromDom() {
    const nom = document.getElementById('id')?.innerText?.trim();
    return !nom || nom === 'Troll' ? undefined : nom;
}

/** Troll id from v2 storage; the shell starts from this. */
function storedNumTroll(storage) {
    const id = Number.parseInt(storage.get('NUM_TROLL'), 10);
    return Number.isNaN(id) ? undefined : id;
}

/**
  * Raw key/value storage: synchronous, never throws, no defaults, no coercion.
  * Keys are "v<major>.<key>" (global) and "v<major>.<numTroll>.<key>" (per troll),
  * so a v1 running alongside keeps its own namespace.
  */
function createStorage(log) {
    const gm = (typeof GM !== 'undefined' && typeof GM.getValue === 'function') ? GM : undefined;

    const gmCall = (method, ...args) => {
        if (!gm || typeof gm[method] !== 'function') return;
        try {
            Promise.resolve(gm[method](...args))
                .catch((exc) => log.warn(`Stockage : ${method} a échoué`, exc));
        } catch (exc) {
            log.warn(`Stockage : ${method} a échoué`, exc);
        }
    };

    // shortcut: 1.x values are raw strings, not JSON; decode what decodes, keep the rest.
    const decode = (raw) => {
        if (raw === null) return undefined;
        try { return JSON.parse(raw); } catch { return raw; }
    };

    const createStore = (prefix) => {
        const fullKey = (key) => `${prefix}${key}`;
        const store = {
            get(key) {
                try {
                    const raw = window.localStorage.getItem(fullKey(key));
                    log.debug(`Stockage : lecture ${fullKey(key)} = ${raw}`);
                    return decode(raw);
                } catch (exc) {
                    log.warn(`Stockage : lecture impossible de ${fullKey(key)}`, exc);
                    return undefined;
                }
            },
            set(key, value) {
                if (value === undefined) { store.remove(key); return; }
                const raw = JSON.stringify(value);
                try {
                    window.localStorage.setItem(fullKey(key), raw);
                } catch (exc) {
                    log.warn(`Stockage : écriture impossible de ${fullKey(key)}`, exc);
                }
                log.debug(`Stockage : écriture ${fullKey(key)} = ${raw}`);
                gmCall('setValue', fullKey(key), raw);
            },
            remove(key) {
                try {
                    window.localStorage.removeItem(fullKey(key));
                } catch (exc) {
                    log.warn(`Stockage : suppression impossible de ${fullKey(key)}`, exc);
                }
                log.debug(`Stockage : suppression ${fullKey(key)}`);
                gmCall('deleteValue', fullKey(key));
            },
            with(scope) {
                return createStore(`${prefix}${scope}.`);
            },
        };
        return Object.freeze(store);
    };

    const globalStore = createStore(STORAGE_PREFIX);
    let trollStore = null;

    /** Restore GM values lost from localStorage (e.g. cleared by the Poissotron). */
    const hydrate = async () => {
        if (!gm || typeof gm.listValues !== 'function') return;
        try {
            const restored = [];
            for (const key of await gm.listValues()) {
                if (window.localStorage.getItem(key) !== null) continue;
                const value = await gm.getValue(key);
                if (value === undefined) continue;
                window.localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
                restored.push(key);
            }
            if (restored.length) {
                log.info(`Stockage : ${restored.length} valeur(s) restaurée(s) depuis GM (${restored.join(', ')})`);
            }
        } catch (exc) {
            log.warn('Stockage : restauration depuis GM impossible', exc);
        }
    };

    const storage = {
        ...globalStore,
        set(key, value) {
            globalStore.set(key, value);
            if (key === 'NUM_TROLL') trollStore = null;
        },
        remove(key) {
            globalStore.remove(key);
            if (key === 'NUM_TROLL') trollStore = null;
        },
        // Fail loudly until the shell has saved a troll id (login/logged-out pages).
        get troll() {
            if (!trollStore) {
                const id = globalStore.get('NUM_TROLL');
                if (!Number.isInteger(id)) {
                    log.error('Stockage : numéro de troll inconnu, accès au stockage par troll impossible');
                    throw new Error('MZ storage: troll id unknown');
                }
                trollStore = createStore(`${STORAGE_PREFIX}${id}.`);
            }
            return trollStore;
        },
        ready: hydrate(),
    };
    return Object.freeze(storage);
}

/**
 * Session cache with TTL: entries expire, losing them is harmless.
 * Keys are "v<major>.cache.<key>" and "v<major>.cache.<numTroll>.<key>".
 */
function createCache(log, storage) {
    const CACHE_PREFIX = `${STORAGE_PREFIX}cache.`;

    const removeRaw = (name) => {
        try {
            window.sessionStorage.removeItem(name);
        } catch (exc) {
            log.warn(`Cache : suppression impossible de ${name}`, exc);
        }
    };

    const readEntry = (name) => {
        let raw;
        try {
            raw = window.sessionStorage.getItem(name);
        } catch (exc) {
            log.warn(`Cache : lecture impossible de ${name}`, exc);
            return undefined;
        }
        if (raw === null) return undefined;
        try {
            return JSON.parse(raw);
        } catch (exc) {
            log.warn(`Cache : entrée corrompue ${name}`, exc);
            removeRaw(name);
            return undefined;
        }
    };

    const createStore = (prefix) => {
        const fullKey = (key) => `${prefix}${key}`;
        const store = {
            get(key) {
                const name = fullKey(key);
                const entry = readEntry(name);
                if (entry === undefined) {
                    log.debug(`Cache : ${name} absent`);
                    return undefined;
                }
                if (new Date(entry.expirationDate) > new Date()) {
                    log.debug(`Cache : lecture ${name}`);
                    return entry.data;
                }
                removeRaw(name);
                log.debug(`Cache : ${name} expiré`);
                return undefined;
            },
            set(key, value, ttlMinutes = 3) {
                if (value === undefined) { store.remove(key); return; }
                const name = fullKey(key);
                const now = Date.now();
                let expiration = now + 60000 * ttlMinutes;
                let maxExpiration = now + 60000 * 2 * ttlMinutes;
                // Cap at the first write's max so repeated refresh cannot keep an entry alive forever.
                const previous = readEntry(name);
                const previousMax = previous && new Date(previous.maxExpirationDate).getTime();
                if (previousMax > now && expiration > previousMax) {
                    expiration = previousMax;
                    maxExpiration = previousMax;
                }
                const entry = {
                    data: value,
                    expirationDate: new Date(expiration).toISOString(),
                    maxExpirationDate: new Date(maxExpiration).toISOString(),
                };
                try {
                    window.sessionStorage.setItem(name, JSON.stringify(entry));
                    log.debug(`Cache : écriture ${name} (${ttlMinutes} min)`);
                } catch (exc) {
                    log.warn(`Cache : écriture impossible de ${name}`, exc);
                }
            },
            remove(key) {
                removeRaw(fullKey(key));
                log.debug(`Cache : suppression ${fullKey(key)}`);
            },
            with(scope) {
                return createStore(`${prefix}${scope}.`);
            },
        };
        return Object.freeze(store);
    };

    const globalStore = createStore(CACHE_PREFIX);
    return Object.freeze({
        ...globalStore,
        // Not memoized: NUM_TROLL can be resolved after the first access.
        get troll() {
            const id = storage.get('NUM_TROLL');
            if (!Number.isInteger(id)) {
                log.error('Cache : numéro de troll inconnu, accès au cache par troll impossible');
                throw new Error('MZ cache: troll id unknown');
            }
            return createStore(`${CACHE_PREFIX}${id}.`);
        },
    });
}

/**
 * Promise-based fetch wrapper. No policy: no retry, no timeout, no notification.
 * Callers opt into caching with a descriptor, and dispatch reports a rejected
 * promise returned by a handler.
 */
function createHttp(log) {
    const send = async (method, url, { headers, body, type = 'text', cache } = {}) => {
        let cached;
        if (cache) {
            cached = cache.store.get(cache.key);
            // A merge marker means the cached payload is complete (v1 `_merge` semantics).
            const mergeReady = cache.merge ? cache.store.get(`${cache.key}_merge`) !== undefined : true;
            if (cached !== undefined && mergeReady) {
                log.debug(`HTTP ${method} ${url} : cache ${cache.key}`);
                return cached;
            }
        }

        let response;
        try {
            response = await fetch(url, { method, headers, body });
        } catch (exc) {
            throw new Error(`HTTP ${method} ${url} : réseau indisponible`, { cause: exc });
        }
        if (!response.ok) {
            throw new Error(`HTTP ${method} ${url} : ${response.status} ${response.statusText}`);
        }

        let data = type === 'json' ? await response.json() : await response.text();
        if (cache) {
            // Ported from v1: merge new data into the cached payload, then remember the
            // merged ids so the next call can use the cache without a request.
            if (cache.merge && cached !== undefined) {
                try {
                    const [merged, ids] = cache.merge(data, cached);
                    data = merged;
                    cache.store.set(`${cache.key}_merge`, [...new Set(ids ?? [])], cache.ttlMinutes);
                } catch (exc) {
                    log.warn(`HTTP ${method} ${url} : fusion du cache impossible`, exc);
                }
            }
            cache.store.set(cache.key, data, cache.ttlMinutes);
        }
        return data;
    };

    return Object.freeze({
        get: (url, options) => send('GET', url, options),
        post: (url, options) => send('POST', url, options),
        getJson: (url, options = {}) => send('GET', url, { ...options, type: 'json' }),
        postJson: (url, options = {}) => send('POST', url, { ...options, type: 'json' }),
    });
}

/**
 * Lowercase hex MD5, the one digest WebCrypto does not provide.
 * Kept for the Bricol'Troll compatibility path (`hash: 'md5'`), and byte-for-byte
 * identical to v1: its `chrsz = 8` hashes one byte per UTF-16 code unit, so
 * non-ASCII passwords are truncated, not UTF-8 encoded.
 */
function md5Hex(text) {
    const bytes = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i) & 0xFF;
    const padded = new Uint8Array((((bytes.length + 8) >>> 6) + 1) * 64);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    const bits = bytes.length * 8;
    view.setUint32(padded.length - 8, bits >>> 0, true);
    view.setUint32(padded.length - 4, Math.floor(bits / 0x100000000), true);

    const shifts = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
    const constants = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);
    let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;

    for (let offset = 0; offset < padded.length; offset += 64) {
        let a = a0, b = b0, c = c0, d = d0;
        for (let i = 0; i < 64; i++) {
            const round = i >> 4;
            let f, g;
            if (round === 0) { f = (b & c) | (~b & d); g = i; }
            else if (round === 1) { f = (d & b) | (~d & c); g = (5 * i + 1) % 16; }
            else if (round === 2) { f = b ^ c ^ d; g = (3 * i + 5) % 16; }
            else { f = c ^ (b | ~d); g = (7 * i) % 16; }
            const sum = (a + f + constants[i] + view.getUint32(offset + g * 4, true)) >>> 0;
            const shift = shifts[(round * 4) + (i % 4)];
            a = d;
            d = c;
            c = b;
            b = (b + ((sum << shift) | (sum >>> (32 - shift)))) >>> 0;
        }
        a0 = (a0 + a) >>> 0; b0 = (b0 + b) >>> 0; c0 = (c0 + c) >>> 0; d0 = (d0 + d) >>> 0;
    }

    return [a0, b0, c0, d0].map((word) => {
        const hex = word.toString(16).padStart(8, '0');
        return hex.match(/../g).reverse().join('');
    }).join('');
}

/** Hex digest of a password. SHA-* uses WebCrypto, so it needs a secure context. */
async function hashHex(text, algorithm) {
    if (algorithm === 'md5') return md5Hex(text);
    if (typeof crypto === 'undefined' || !crypto.subtle) {
        throw new Error(`Hachage ${algorithm} : WebCrypto indisponible (HTTPS requis)`);
    }
    const digest = await crypto.subtle.digest(algorithm.toUpperCase(), new TextEncoder().encode(text));
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Declared user settings over storage: defaults and namespacing.
 * Keys are "<group>.<featureId>.<key>" in the global store, or in the
 * per-troll store when the schema declares `scope: 'troll'`.
 * Values keep their native JSON types; the options page validates with HTML inputs.
 */
function createOptions(log, storage) {
    const entryOf = (featureId, key) => {
        const group = featureGroups.get(featureId) ?? 'divers';
        const fullKey = `${group}.${featureId}.${key}`;
        const entry = optionSchemas.get(fullKey);
        if (!entry) log.warn(`Option inconnue : ${fullKey}`);
        return entry;
    };

    const storeOf = (schema) => schema.scope === 'troll' ? storage.troll : storage;

    const options = {
        get(featureId, key) {
            const entry = entryOf(featureId, key);
            if (!entry) return undefined;
            const stored = storeOf(entry.schema).get(entry.fullKey);
            return stored === undefined ? entry.schema.default : stored;
        },
        set(featureId, key, value) {
            const entry = entryOf(featureId, key);
            if (!entry) return undefined;
            // An empty password means "unchanged", here too: never erase the stored digest.
            if (entry.schema.type === 'password' && value === '') return undefined;
            const store = storeOf(entry.schema);
            const algorithm = entry.schema.hash;
            // Plaintext in, hex digest stored; callers await the returned promise.
            if (algorithm && typeof value === 'string' && value !== '') {
                return hashHex(value, algorithm).then((digest) => { store.set(entry.fullKey, digest); });
            }
            store.set(entry.fullKey, value);
            return undefined;
        },
        remove(featureId, key) {
            const entry = entryOf(featureId, key);
            if (!entry) return;
            storeOf(entry.schema).remove(entry.fullKey);
        },
        /** Registered schemas, for the options page renderer. */
        list() {
            return [...optionSchemas.values()];
        },
    };
    return Object.freeze(options);
}

// Registries: handlers run in phase order; option schemas are namespaced by group then feature.
const handlers = [];
const optionSchemas = new Map();
const featureGroups = new Map();
let dispatchStarted = false; // set by the dispatcher, after which register() is too late

function registerHandler(featureId, handler) {
    const id = handler?.id;
    const reject = (reason) => app.log.warn(`Handler ignoré${id ? ` ${id}` : ''} (${featureId}) : ${reason}`);

    if (typeof id !== 'string' || id === '') { reject('identifiant manquant'); return; }
    if (typeof handler.match !== 'function') { reject('match doit être une fonction'); return; }
    if (typeof handler.run !== 'function') { reject('run doit être une fonction'); return; }
    if (!Object.values(PHASE).includes(handler.phase)) { reject(`phase inconnue (${handler.phase})`); return; }
    if (handler.order !== undefined && !Number.isFinite(handler.order)) { reject('order doit être un nombre'); return; }

    const guards = handler.guards ?? [];
    if (!Array.isArray(guards)) { reject('guards doit être un tableau'); return; }
    const unknownGuard = guards.find((guard) => !GUARD_NAMES.includes(guard));
    if (unknownGuard !== undefined) { reject(`garde inconnue (${unknownGuard})`); return; }

    if (handlers.some((registered) => registered.id === id)) { reject('identifiant déjà enregistré'); return; }

    const order = handler.order ?? 0;
    const colliding = handlers.filter((registered) => registered.phase === handler.phase && registered.order === order);
    if (colliding.length > 0) {
        app.log.warn(`Ordre ambigu : ${id} et ${colliding.map((h) => h.id).join(', ')} partagent la phase ${handler.phase} et order ${order}`);
    }

    handlers.push({ ...handler, featureId, order, guards });
}

function registerOption(group, featureId, key, schema) {
    const fullKey = `${group}.${featureId}.${key}`;
    const reject = (reason) => app.log.warn(`Option ignorée ${fullKey} : ${reason}`);

    if (schema === null || typeof schema !== 'object' || Array.isArray(schema)) { reject('schéma invalide'); return; }
    if (!OPTION_TYPES.includes(schema.type)) { reject(`type inconnu (${schema.type})`); return; }
    if (typeof schema.label !== 'string' || schema.label === '') { reject('label manquant'); return; }

    const scope = schema.scope ?? 'global';
    if (!OPTION_SCOPES.includes(scope)) { reject(`portée inconnue (${schema.scope})`); return; }
    if (schema.type === 'password') {
        // Never store a clear-text credential: a password option must say how it is hashed.
        if (schema.hash === undefined) { reject('hachage manquant pour un mot de passe'); return; }
        if (!OPTION_HASHES.includes(schema.hash)) { reject(`hachage inconnu (${schema.hash})`); return; }
    } else if (schema.hash !== undefined) {
        reject(`hachage réservé aux mots de passe (${schema.hash})`);
        return;
    }
    if (optionSchemas.has(fullKey)) { reject('clé déjà enregistrée'); return; }

    const normalized = { ...schema, scope };
    optionSchemas.set(fullKey, { group, featureId, key, fullKey, schema: normalized });
}

const storage = createStorage(createLogger('storage'));
const options = createOptions(createLogger('options'), storage);

const app = {
    log: createLogger(),
    storage,
    options,
    cache: createCache(createLogger('cache'), storage),
    http: createHttp(createLogger('http')),
    ui,

    register(feature) {
        const featureId = feature?.id;
        if (dispatchStarted) {
            app.log.warn(`Enregistrement tardif ignoré : ${featureId ?? '?'} (la répartition a déjà commencé)`);
            return;
        }
        if (typeof featureId !== 'string' || featureId === '') {
            app.log.warn('Enregistrement ignoré : identifiant de fonctionnalité manquant');
            return;
        }
        if (feature.group !== undefined && (typeof feature.group !== 'string' || feature.group === '')) {
            app.log.warn(`Enregistrement ignoré : groupe invalide (${featureId})`);
            return;
        }

        const existingGroup = featureGroups.get(featureId);
        const group = existingGroup ?? feature.group ?? 'divers';
        if (existingGroup !== undefined && feature.group !== undefined && feature.group !== existingGroup) {
            app.log.warn(`Groupe contradictoire pour ${featureId} : ${feature.group} ignoré, ${existingGroup} conservé`);
        }
        if (existingGroup === undefined) featureGroups.set(featureId, group);

        if (feature.handlers !== undefined) {
            if (Array.isArray(feature.handlers)) {
                for (const handler of feature.handlers) registerHandler(featureId, handler);
            } else {
                app.log.warn(`Enregistrement ignoré : handlers doit être un tableau (${featureId})`);
            }
        }

        if (feature.options !== undefined) {
            if (feature.options !== null && typeof feature.options === 'object' && !Array.isArray(feature.options)) {
                for (const [key, schema] of Object.entries(feature.options)) registerOption(group, featureId, key, schema);
            } else {
                app.log.warn(`Enregistrement ignoré : options doit être un objet (${featureId})`);
            }
        }
    },
};

// Maintainer trolls, who alone may turn on the experimental displays.
const MAINTAINER_IDS = new Set([
    62333, // disciple
    91305, // Rouletabille
    112873, // And You Will Know My Name Is The Trõll
    113190, // gatharot
]);

let numTroll = storedNumTroll(app.storage);

/** Developer mode: `allowed` is the maintainer permission, `enabled` the stored switch. */
app.dev = Object.freeze({
    get allowed() { return MAINTAINER_IDS.has(numTroll); },
    get enabled() { return app.dev.allowed && app.options.get('dev', 'enabled') === true; },
});

// Exposed for manual checks from the console during the first runs.
window.MZ = app;

const vue = app.ui.isDesktop ? 'desktop' : 'mobile';
const where = `${location.protocol}//${location.host}${location.pathname}`;

switch (detectEnvironment()) {
    case 'greasemonkey':
        app.log.info(`Fonctionnement dans Greasemonkey (vue ${vue}, ${where})`);
        break;
    case 'integrated':
        app.log.info(`Fonctionnement intégré MH (vue ${vue}, ${where})`);
        break;
    default:
        app.log.info(`Fonctionnement hors Greasemonkey (vue ${vue}, ${where})`);
}

/** Read the troll identity exposed by the page, and save what is available. */
function updateTroll() {
    // throw new Error('Test : updateTroll'); // temporary: to test the dispatch notification
    const id = readNumTrollFromDom();
    if (id === undefined) {
        app.log.warn('Troll : numéro introuvable sur cette page');
    } else {
        if (app.storage.get('NUM_TROLL') !== id) app.storage.set('NUM_TROLL', id);
        numTroll = id;
    }

    const nom = readNomTrollFromDom();
    if (nom !== undefined && app.storage.get('NOM_TROLL') !== nom) {
        app.storage.set('NOM_TROLL', nom);
        app.log.debug(`Troll : nom ${nom} enregistré`);
    }
}

app.register({
    id: 'troll',
    group: 'core',
    handlers: [{
        id: 'troll/update',
        match: (page) => page.is('MH_Play/TurnStart') || page.is('MH_Play/Play_menu'),
        phase: PHASE.parse,
        order: -100, // before any troll-guarded handler
        guards: [],
        run: updateTroll,
    }],
});

app.register({
    id: 'log',
    group: 'core',
    options: {
        stackInNotify: {
            type: 'bool',
            label: "Joindre les rapports d'erreurs aux avertissements",
            default: false,
            scope: 'troll',
        },
    },
});

app.register({
    id: 'dev',
    group: 'core',
    options: {
        enabled: {
            type: 'bool',
            label: 'Mode développeur',
            default: false,
            // Hidden from everyone else: the option would do nothing for them anyway.
            visible: () => app.dev.allowed,
        },
    },
});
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

    const row = app.ui.el('div', {
        style: {
            display: 'flex',
            alignItems: 'center',
            gap: '4px 8px',
            padding: '4px 6px',
            minWidth: 0,
        },
    }, [control.node, label]);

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
    const saveButton = app.ui.el('button', {
        class: 'btn',
        style: {
            display: 'none',
            position: 'absolute',
            right: '10px',
            top: '6px',
            zIndex: 1,
            // The mobile pack gives submit buttons a tall padded box; keep ours inside the header.
            ...(app.ui.isDesktop ? {} : {
                top: '1px',
                border: '2px solid var(--color-link-troll-inactif)',  // #008040
                background: 'rgba(0, 128, 64, .1)',  // #008040
                fontSize: '10px',
                lineHeight: '1',
                whiteSpace: 'nowrap',
                alignItems: 'center',
                boxSizing: 'border-box',
            }),
        },
        attr: { type: 'submit', name: app.ui.isDesktop ? 'as_Action' : 'as_action' },
        text: 'Sauvegarder',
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
        app.ui.el('input', { class: 'toggle', attr: { id: 'mz_inner_opts', type: 'checkbox', checked: '' } }),
        app.ui.el('label', {
            class: 'lbl-toggle mh_tdtitre',
            style: { paddingRight: '10em', boxSizing: 'border-box' },
            attr: { for: 'mz_inner_opts' },
        }, [
            app.ui.el('h3', { text: 'Mountyzilla : Options' }),
        ]),
        app.ui.el('div', { class: 'collapsible-content' }, [inner]),
        // After the content on purpose: keeps `input + label + .collapsible-content` intact.
        saveButton,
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
/** *****************************************************************************
 *  Profil: one caracs/position snapshot per troll, plus the additions shown on
 *  the profile page (averages, age, nearby places, experience, Anatrolliseur
 *  link, fatigue, wound time and tour margin). Caracs are scraped once here and
 *  later read back by the tactical analysis, which is why they are kept whole
 *  in a single key instead of one key per field.
 *  Display-only cells (current-turn deltas, DLA durations, ratios) are read from
 *  the page at render time and never stored.
 *******************************************************************************/

// [snapshot field, MH selector]; base value plus its bonus and malus parts.
const PROFIL_CARACS_FIELDS = [
    ['attaque', '#carac #att'],
    ['attaqueBmp', '#carac #att_p'],
    ['attaqueBmm', '#carac #att_m'],
    ['esquive', '#carac #esq'],
    ['esquiveBmp', '#carac #esq_p'],
    ['esquiveBmm', '#carac #esq_m'],
    ['esquiveTour', '#carac #esq_tour_d'],
    ['degats', '#carac #deg'],
    ['degatsBmp', '#carac #deg_p'],
    ['degatsBmm', '#carac #deg_m'],
    ['armure', '#carac #arm'],
    ['armureBmp', '#carac #arm_p'],
    ['armureBmm', '#carac #arm_m'],
    ['vue', '#carac #vue_unit'],
    ['vueBmp', '#carac #vue_p'],
    ['vueBmm', '#carac #vue_m'],
    ['regeneration', '#carac #reg'],
    ['regenerationBmp', '#carac #reg_p'],
    ['regenerationBmm', '#carac #reg_m'],
    ['rm', '#carac #rm'],
    ['rmBmp', '#carac #rm_p'],
    ['rmBmm', '#carac #rm_m'],
    ['mm', '#carac #mm'],
    ['mmBmp', '#carac #mm_p'],
    ['mmBmm', '#carac #mm_m'],
    ['pvBase', '#carac #pv'],
    ['pvMax', '#carac #pv_tot'],
    ['pv', '#pos #pv_courant'],
];

// Current and max PV are display facts; the analysis only needs the base.
// The per-turn dodge malus is absent when there is none, so it defaults to 0.
const PROFIL_CARACS_REQUIRED = PROFIL_CARACS_FIELDS
    .map(([name]) => name)
    .filter((name) => name !== 'pv' && name !== 'pvMax' && name !== 'esquiveTour');

function profilInt(doc, selector) {
    const node = doc.querySelector(selector);
    if (!node) return undefined;
    const value = Number.parseInt(node.textContent, 10);
    // v1 read an empty cell as 0; only an absent cell means the page is not understood.
    return Number.isNaN(value) ? 0 : value;
}

function profilText(doc, selector) {
    const text = doc.querySelector(selector)?.textContent.trim();
    return text || undefined;
}

/**
 * Mastery percentage per talent level, indexed by level, as MH stores it in `data-json`.
 * Multi-level talents keep every level: the analysis weights each level's bonus by its own
 * percentage, so collapsing to the last level would lose it.
 */
function profilTalents(doc) {
    const talents = {};
    let count = 0;
    for (const row of doc.querySelectorAll('#comp table#competences>tbody>tr, #sort table#sortileges>tbody>tr')) {
        const raw = row.getAttribute('data-json');
        if (!raw) continue;
        let info;
        try { info = JSON.parse(raw); } catch { continue; }
        const levels = info?.maitrise;
        // A single entry means the talent has no learnt level (e.g. an inactive Ogham).
        if (!Array.isArray(levels) || levels.length < 2) continue;
        const bonus = Number(info.bonus) || 0;
        // Index 0 is the unused level sentinel MH sends; v1 added the bonus to every level.
        const values = levels.map((percent, level) => level === 0 ? 0 : Number(percent) + bonus);
        if (!values.every(Number.isFinite)) continue;
        talents[info.nom] = values;
        count++;
    }
    // An empty list means the page could not be read, not that talents were lost.
    return count > 0 ? talents : undefined;
}

/** Base values plus bonus and malus; `missing` lists what the page did not provide. */
function profilCaracs(doc) {
    const caracs = {};
    for (const [name, selector] of PROFIL_CARACS_FIELDS) {
        const value = profilInt(doc, selector);
        if (value !== undefined) caracs[name] = value;
    }
    // MH omits the cell when the current-turn modifier is zero.
    if (caracs.esquiveTour === undefined) caracs.esquiveTour = 0;
    const missing = PROFIL_CARACS_REQUIRED.filter((name) => caracs[name] === undefined);
    return { caracs, missing };
}

function profilPosition(doc, extractionDate) {
    const x = profilInt(doc, '#pos #x');
    const y = profilInt(doc, '#pos #y');
    const n = profilInt(doc, '#pos #n');
    if (x === undefined || y === undefined || n === undefined) return undefined;
    return { x, y, n, extractionDate };
}

function profilSave(ctx) {
    const store = app.storage.troll;
    const extractionDate = Date.now();

    // Position is independent: save it even when the caracs cannot be read.
    const position = profilPosition(document, extractionDate);
    if (position) store.set('position', position);

    const { caracs, missing } = profilCaracs(document);
    if (missing.length > 0) {
        // Keep the previous snapshot: a partial page must not erase known caracs.
        ctx.log.warn(`Profil : caractéristiques incomplètes (${missing.join(', ')}), instantané non enregistré`);
        return;
    }

    const previous = store.get('profil');
    const talents = profilTalents(document) ?? previous?.talents;
    store.set('profil', {
        extractionDate,
        race: profilText(document, '#descr #race'),
        niveau: profilInt(document, '#exp #niv'),
        caracs,
        ...(talents ? { talents } : {}),
    });
    ctx.log.info(`Profil : instantané enregistré (${Object.keys(caracs).length} caractéristiques, ${talents ? Object.keys(talents).length : 0} talents)`);
}

/* -[ Page renderings ]------------------------------------------------------- */

/** Minutes in a duration cell ("9 h 18 m", "- 2 h 30 m"); absent or unreadable → 0. */
function profilMinutes(doc, selector) {
    const text = doc.querySelector(selector)?.textContent;
    const [heures = 0, minutes = 0] = (text?.match(/\d+/g) ?? []).map(Number);
    const total = heures * 60 + minutes;
    return text?.includes('-') ? -total : total;
}

/** "+ 1 h 22 m", "- 1 h 22 m", "0 m": v1 `MZ_FormatHeureMinute(marge, true)`. */
function profilHeureMinute(minutes) {
    const signe = minutes < 0 ? '- ' : minutes > 0 ? '+ ' : '';
    const heures = Math.floor(Math.abs(minutes) / 60);
    return `${signe}${heures ? `${heures} h ` : ''}${Math.abs(minutes) % 60} m`;
}

/** Insert a `<tr class="detail">` after `row` (the mobile detail shape) and return it. */
function profilDetailRow(row, label, text, tdAttr) {
    const detail = app.ui.el('tr', { class: 'detail' }, [
        app.ui.el('th', { text: label }),
        app.ui.el('td', { text, ...(tdAttr ? { attr: tdAttr } : {}) }),
    ]);
    row.after(detail);
    return detail;
}

/** Replace a "Total" cell with the die average, plus the current-turn value when it differs. */
function profilMoyenne(cell, moyenne, moyenneTour) {
    if (!cell) return false;
    cell.replaceChildren(app.ui.el('i', { text: moyenne }));
    if (moyenneTour === undefined || moyenneTour === moyenne) return false;
    cell.append(` (${moyenneTour})`);
    return true;
}

/** v1 `setInfosCaracteristiques`: averages in the characteristics "Total" column. */
function profilRenderCaracs(doc) {
    const header = doc.querySelector('#carac table#caracs thead th:nth-child(6)');
    if (!header) return;

    const read = (selector) => profilInt(doc, selector) ?? 0;
    const total = (selector) => doc.querySelector(selector)?.closest('tr')?.cells[5];
    // The header only mentions the current turn when a row actually shows it.
    const perTour = [];

    // Attaque: 3.5 per die; the AdA percentage applies to the current-turn base.
    const att = read('#carac #att');
    const attP = read('#carac #att_p');
    const attM = read('#carac #att_m');
    const attBonus = Math.floor((att + read('#carac #att_tour_d')) * read('#carac #att_tour') / 100);
    perTour.push(profilMoyenne(total('#carac #att'),
        3.5 * att + attP + attM,
        3.5 * (att + attBonus) + attP + attM));

    // Esquive: the signed current-turn malus applies to the base before averaging.
    const esq = read('#carac #esq');
    const esqP = read('#carac #esq_p');
    const esqM = read('#carac #esq_m');
    perTour.push(profilMoyenne(total('#carac #esq'),
        3.5 * esq + esqP + esqM,
        3.5 * (esq + read('#carac #esq_tour_d')) + esqP + esqM));

    // Dégâts: 2 per die, the critical half of the roll doubles again.
    const deg = read('#carac #deg');
    const degP = read('#carac #deg_p');
    const degM = read('#carac #deg_m');
    const degMoy = 2 * deg + degP + degM;
    const degCrit = 2 * (deg + Math.floor(deg / 2)) + degP + degM;
    const degMoyTour = 2 * (deg + Math.floor(deg * read('#carac #deg_tour') / 100)) + degP + degM;
    perTour.push(profilMoyenne(total('#carac #deg'),
        `${degMoy}/${degCrit}`,
        `${degMoyTour}/${degMoyTour + 2 * Math.floor(deg / 2)}`));

    // Régénération: 2 per die.
    perTour.push(profilMoyenne(total('#carac #reg'),
        2 * read('#carac #reg') + read('#carac #reg_p') + read('#carac #reg_m')));

    // Armure: 2 per die; the current-turn malus cannot take the base below 0.
    const arm = read('#carac #arm');
    const armP = read('#carac #arm_p');
    const armM = read('#carac #arm_m');
    perTour.push(profilMoyenne(total('#carac #arm'),
        2 * arm + armP + armM,
        2 * Math.max(arm + read('#carac #arm_tour_d'), 0) + armP + armM));

    header.textContent = perTour.some(Boolean) ? 'Moyenne (ce tour)' : 'Moyenne';
}

// v1 `MZ_BMfat.fatOptimaleTxt`: the fatigue levels worth sacrificing PV for.
const PROFIL_FATIGUE_OPTIMALE = '29 / 23 / 18 / 14 / 11 / 8 / 6 / 4';

/** v1 `setInfosFatiguesOptimiales`; a detail row on both views, no mouseover. */
function profilRenderFatigue(doc) {
    const row = doc.querySelector('#pos #fatigue')?.closest('tr');
    if (!row) return;
    profilDetailRow(row, '[MZ] Fat. optimale', PROFIL_FATIGUE_OPTIMALE);
}

/** v1 `setInfosEtatPV`: time lost per wound, compensation headroom, and the tour margin. */
function profilRenderVie(doc) {
    const pv = profilInt(doc, '#pos #pv_courant');
    const pvMax = profilInt(doc, '#carac #pv_tot');
    const vie = doc.querySelector('#pos #pv_courant')?.closest('tr');
    if (pv === undefined || !pvMax || !vie) return;

    // Trõll time is 250 minutes for a full bar of PV.
    const sec = Math.floor(15000 / pvMax) % 60;
    const blessure = `1 PV de perdu = +${Math.floor(250 / pvMax)} min${sec ? ` ${sec} sec` : ''}`;
    const derniere = profilDetailRow(vie, '[MZ] Durée de blessure', blessure);

    if (pv <= 0) return;

    // Time already spent outside wounds: reserve, equipment weight and flies.
    const horsBlessure = profilMinutes(doc, '#dla #bm')
        + profilMinutes(doc, '#dla #reserve')
        + profilMinutes(doc, '#dla #poids')
        + profilMinutes(doc, '#dla #bmequipement')
        + profilMinutes(doc, '#dla #mouche');
    const disponible = pv - pvMax - Math.ceil(horsBlessure * pvMax / 250);
    let texte;
    if (horsBlessure >= 0) texte = 'Vous ne pouvez compenser aucune blessure actuellement.';
    else if (disponible > 0) texte = `Vous pouvez encore perdre ${Math.min(disponible, pv)} PV sans malus de temps.`;
    else if (disponible < 0) texte = `Il vous manque ${-disponible} PV pour ne plus avoir de malus de temps.`;
    else texte = "Vous êtes à l'équilibre en temps (±30 sec).";
    profilDetailRow(derniere, '[MZ] Compensation', texte);

    // Tour margin: positive means the next tour starts later than the nominal duration.
    const marge = horsBlessure + profilMinutes(doc, '#dla #blessure');
    const tbody = doc.querySelector('#dla #duree')?.closest('tbody');
    if (!tbody) return;
    tbody.append(app.ui.el('tr', {
        class: 'detail',
        ...(marge > 0 ? { style: { color: 'red' } } : {}),
    }, [
        app.ui.el('th', { text: marge <= 0 ? '[MZ] Marge' : '[MZ] Augmentation' }),
        app.ui.el('td', { text: profilHeureMinute(marge) }),
    ]));
}

/** Days since the troll was created, v1 `NBjours`; undefined when the date is unreadable. */
function profilJoursDansHall(doc) {
    const texte = doc.querySelector('#descr td#crea>span')?.textContent;
    const date = texte?.match(/\d{1,2}\/\d{1,2}\/\d{4}/)?.[0];
    if (!date) return undefined;
    // MH dates are dd/mm/yyyy, Date() reads mm/dd/yyyy.
    const creation = new Date(date.replace(/^(\d+)\/(\d+)/, '$2/$1'));
    if (Number.isNaN(creation.getTime())) return undefined;
    return Math.floor((Date.now() - creation) / 86400000) + 1;
}

/** v1 `setInfoDescription`: age of the troll after its creation date. */
function profilRenderDescription(doc) {
    const crea = doc.querySelector('#descr td#crea');
    const jours = profilJoursDansHall(doc);
    if (!crea || jours === undefined) return;
    crea.append(jours === 1
        ? ' (Bienvenue à toi pour ton premier jour dans le hall)'
        : ` (${jours} jours dans le hall)`);
}

// Bricol'Troll is served directly or through the HTTPS relay, as in v1.
const PROFIL_BRICOL_URL = location.protocol === 'https:' ? 'https://it.mh.raistlin.fr/' : 'http://trolls.ratibus.net/';

/** v1 `setInfosEtatLieux`: nearby places of the Bricol'Troll IT. */
function profilRenderLieux(doc) {
    const cellule = doc.querySelector('#pos #x')?.closest('td');
    const x = profilInt(doc, '#pos #x');
    const y = profilInt(doc, '#pos #y');
    const n = profilInt(doc, '#pos #n');
    if (!cellule || x === undefined || y === undefined || n === undefined) return;
    cellule.append(app.ui.el('br'), app.ui.el('a', {
        text: 'Lieux à proximité',
        attr: {
            href: `${PROFIL_BRICOL_URL}mountyhall/lieux.php?search=position&orderBy=distance&posx=${x}&posy=${y}&posn=${n}&typeLieu=3`,
            target: '_blank',
        },
    }));
}

// v1 `arrayTalents`: MH talent name (accents removed) → Anatrolliseur code.
const PROFIL_TALENT_CODES = Object.freeze({
    'Acceleration du Metabolisme': 'AM',
    'Attaque Precise': 'AP',
    'Balayage': 'Balayage',
    'Baroufle': 'Baroufle',
    'Bidouille': 'Bidouille',
    'Botte Secrete': 'BS',
    'Camouflage': 'Camou',
    'Charger': 'Charger',
    'Connaissance des Monstres': 'CdM',
    'Construire un Piege': 'Piege',
    'Piege a Feu': 'PiegeFeu',
    'Piege a Glue': 'PiegeGlue',
    'Contre-Attaquer': 'CA',
    'Coup de Butoir': 'CdB',
    'Course': 'Course',
    'Deplacement Eclair': 'DE',
    'Dressage': 'Dressage',
    'Ecriture Magique': 'EM',
    'Frenesie': 'Frenesie',
    'Golemologie': 'Golemo',
    'Golem de cuir': 'GolemCuir',
    'Golem de metal': 'GolemMetal',
    'Golem de mithril': 'GolemMithril',
    'Golem de papier': 'GolemPapier',
    'Grattage': 'Grattage',
    'Hurlement Effrayant': 'HE',
    'Identification des Champignons': 'IdC',
    'Insultes': 'Insultes',
    'Lancer de Potions': 'LdP',
    'Marquage': 'Marquage',
    'Melange Magique': 'Melange',
    'Miner': 'Miner',
    'Travail de la Pierre': 'Pierre',
    'Necromancie': 'Necro',
    'Painthure de Guerre': 'PG',
    'Parer': 'Parer',
    'Pistage': 'Pistage',
    'Planter un Champignon': 'PuC',
    'Regeneration Accrue': 'RA',
    'Reparation': 'Reparation',
    'Retraite': 'Retraite',
    'RotoBaffe': 'RB',
    'Shamaner': 'Shamaner',
    "S'interposer": 'SInterposer',
    'Tailler': 'Tailler',
    'Analyse Anatomique': 'AA',
    'Armure Etheree': 'AE',
    'Augmentation de l´Attaque': 'AdA',
    "Augmentation de l'Attaque": 'AdA',
    'Augmentation de l´Esquive': 'AdE',
    'Augmentation des Degats': 'AdD',
    'Bulle Anti-Magie': 'BAM',
    'Bulle Magique': 'BuM',
    'Explosion': 'Explo',
    'Faiblesse Passagere': 'FP',
    'Flash Aveuglant': 'FA',
    'Glue': 'Glue',
    'Griffe du Sorcier': 'GdS',
    'Hypnotisme': 'Hypno',
    'Identification des Tresors': 'IdT',
    'Invisibilite': 'Invi',
    'Levitation': 'Levitation',
    'Precision Magique': 'PreM',
    'Projectile Magique': 'Projo',
    'Projection': 'Proj',
    'Puissance Magique': 'PuM',
    'Rafale Psychique': 'Rafale',
    'Sacrifice': 'Sacro',
    'Siphon des ames': 'Siphon',
    'Telekinesie': 'Telek',
    'Teleportation': 'TP',
    'Vampirisme': 'Vampi',
    'Vision Accrue': 'VA',
    'Vision lointaine': 'VL',
    'Voir le Cache': 'VlC',
    'Vue Troublee': 'VT',
});

// v1 `arrayModifAnatroll`: codes the tool lists under another name.
const PROFIL_TALENT_TOOL_NAMES = Object.freeze({
    Glue: 'Glu',
    PuM: 'PuiM',
    HE: 'Hurlement',
    Pistage: 'Pist',
    PuC: 'Planter',
    Golemo: 'Golem',
});

// v1 `setTalent`: these codes name each level ("CdM2", "Parer1").
const PROFIL_TALENT_LEVEL_CODES = new Set(['AP', 'CdB', 'CdM', 'Parer', 'Retraite', 'RB', 'SInterposer']);

/** v1 `epure`: drop the accents the talent table keys do not have. */
function profilEpure(texte) {
    return texte
        .replace(/[àâä]/g, 'a')
        .replace(/Â/g, 'A')
        .replace(/ç/g, 'c')
        .replace(/[éêèë]/g, 'e')
        .replace(/[ïî]/g, 'i')
        .replace(/[ôöõ]/g, 'o')
        .replace(/[ùûü]/g, 'u');
}

/**
 * v1 `setTalent`: the talent tokens the tool checks, in page order and one per level.
 * Without them the tool keeps its own "Connaissance des Monstres 1" default and
 * undercounts the spent PI, so the level in its summary is wrong.
 */
function profilTalentTokens(doc) {
    const tokens = [];
    for (const row of doc.querySelectorAll('#comp table#competences>tbody>tr, #sort table#sortileges>tbody>tr')) {
        const raw = row.getAttribute('data-json');
        if (!raw) continue;
        let info;
        try { info = JSON.parse(raw); } catch { continue; }
        const levels = info?.maitrise;
        // A single entry means the talent has no learnt level (e.g. an inactive Ogham).
        if (!Array.isArray(levels) || levels.length < 2) continue;
        const code = PROFIL_TALENT_CODES[profilEpure(info.nom ?? '')];
        if (!code) continue;
        for (let niveau = 1; niveau < levels.length; niveau++) {
            if (code === 'Insultes') {
                tokens.push(`Insu${niveau}`);
            } else if (code === 'Piege') {
                // The tool wants the picked traps, not the talent itself.
                const sous = info.peintures || info.pieges || info.notes;
                if (!Array.isArray(sous)) continue;
                for (const competence of sous) tokens.push(PROFIL_TALENT_TOOL_NAMES[competence] ?? competence);
            } else {
                const nom = PROFIL_TALENT_LEVEL_CODES.has(code) ? code + niveau : code;
                tokens.push(PROFIL_TALENT_TOOL_NAMES[nom] ?? nom);
            }
        }
    }
    return [...new Set(tokens)];
}

const PROFIL_ANATROLL_URL = 'http://mountyhall.dispas.net/dynamic/outils_anatrolliseur.php?anatrolliseur=v8';

/** v1 `setLienAnatrolliseur`: the full carac and talent URL of the Anatrolliseur. */
function profilRenderAnatrolliseur(doc) {
    const paragraphe = doc.querySelector('#carac>div>p, #carac>div>div>p, #carac>div>div>div>p');
    const race = profilText(doc, '#descr #race')?.toLowerCase();
    const dtb = profilMinutes(doc, '#dla #tour');
    // Read the page rather than the snapshot: it is the same table just scraped and always
    // current, while `pv_p_m`, `rm_tot` and `mm_tot` have no stored equivalent.
    const ids = ['att', 'att_p', 'att_m', 'esq', 'esq_p', 'esq_m', 'deg', 'deg_p', 'deg_m',
        'reg', 'reg_p', 'reg_m', 'arm', 'arm_p', 'arm_m', 'vue_unit', 'vue_p', 'vue_m',
        'pv', 'pv_p_m', 'rm_tot', 'mm_tot'];
    const valeurs = ids.map((id) => profilInt(doc, `#carac #${id}`));
    if (!paragraphe || !race || dtb <= 0 || valeurs.includes(undefined)) return;

    const [att, attP, attM, esq, esqP, esqM, deg, degP, degM, reg, regP, regM,
        arm, armP, armM, vue, vueP, vueM, pv, pvPm, rmTotal, mmTotal] = valeurs;

    // v1 budgets the troll's build from the base caracs; each race has one off-by-one.
    const amelioDtb = dtb > 555
        ? Math.floor((21 - Math.sqrt(8 * dtb / 3 - 1479)) / 2)
        : 10 + Math.ceil((555 - dtb) / 2.5);
    let amelioPv = Math.floor(pv / 10) - 3;
    let amelioVue = vue - 3;
    let amelioAtt = att - 3;
    let amelioEsq = esq - 3;
    let amelioDeg = deg - 3;
    let amelioReg = reg - 1;
    let amelioArm = arm - 1;
    if (race === 'darkling') amelioReg--;
    if (race === 'durakuir') amelioPv--;
    if (race === 'kastar') amelioDeg--;
    if (race === 'skrim') amelioAtt--;
    if (race === 'tomawak') amelioVue--;

    const url = `${PROFIL_ANATROLL_URL}|r=${race}|dla=${amelioDtb}|pv=${amelioPv},${pvPm},0`
        + `|vue=${amelioVue},${vueP},${vueM}|att=${amelioAtt},${attP},${attM}|esq=${amelioEsq},${esqP},${esqM}`
        + `|deg=${amelioDeg},${degP},${degM}|reg=${amelioReg},${regP},${regM}|arm=${amelioArm},${armP},${armM}`
        + `|mm=${mmTotal}|rm=${rmTotal}|`
        + profilTalentTokens(doc).map((token) => `${token}|`).join('');
    paragraphe.append(' - ', app.ui.el('a', {
        text: 'Anatrolliser',
        attr: { href: url, target: '_blank' },
    }));
}

/** v1 `setInfosExp`: target level and remaining PX in one small line, per-day figures in parentheses. */
function profilRenderExp(doc) {
    const niveau = profilInt(doc, '#exp #niv');
    const ligne = doc.querySelector('#exp #niv')?.closest('tr');
    if (niveau !== undefined && ligne) {
        const px = (profilInt(doc, '#exp #px') ?? 0)
            + (profilInt(doc, '#exp #px_perso') ?? 0)
            - 2 * niveau;
        const reste = px >= 0 ? ` Il vous restera ${px} PX.` : '';
        profilDetailRow(ligne, '[MZ] Cibles',
            `Niveau ${Math.ceil((2 * niveau - 10) / 3)} minimum pour gagner des PX.${reste}`,
            { colspan: '2' });
    }

    const jours = profilJoursDansHall(doc);
    if (jours === undefined) return;

    const pi = (profilInt(doc, '#exp #pitot') ?? 0)
        + (profilInt(doc, '#exp #px') ?? 0)
        + (profilInt(doc, '#exp #px_perso') ?? 0);
    doc.querySelector('#exp #pitot')?.append(` (${Math.round(10 * pi / jours) / 10} PI/jour)`);

    for (const [selector, libelle] of [['#exp #kill', 'kill'], ['#exp #mort', 'mort']]) {
        const nombre = profilInt(doc, selector);
        // Zero kills or deaths would show an infinite ratio.
        if (nombre === undefined || nombre === 0) continue;
        doc.querySelector(selector)?.append(` (${Math.round(10 * jours / nombre) / 10} jours/${libelle})`);
    }
}

/** Page additions only; the storage snapshot above is independent, so failing here loses nothing. */
function profilRender() {
    profilRenderCaracs(document);
    profilRenderDescription(document);
    profilRenderLieux(document);
    profilRenderExp(document);
    profilRenderAnatrolliseur(document);
    profilRenderFatigue(document);
    profilRenderVie(document);
}

app.register({
    id: 'profil',
    group: 'profil',
    handlers: [
        {
            id: 'profil/caracs',
            // Prefix match: covers Play_profil and Play_profil2.
            match: (page) => page.is('MH_Play/Play_profil'),
            phase: PHASE.parse,
            guards: ['troll'],
            run: profilSave,
        },
        {
            id: 'profil/render',
            match: (page) => page.is('MH_Play/Play_profil'),
            phase: PHASE.render,
            guards: [],
            run: profilRender,
        },
    ],
});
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
                const keys = ['optionBool', 'optionText', 'optionNumber', 'optionPassword'];
                const button = app.ui.id('opts')?.querySelector('button');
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
    },
});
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
}) ();
