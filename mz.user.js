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
const OPTION_TYPES = Object.freeze(['bool', 'text', 'number', 'password', 'list', 'records']);
const RECORD_FIELD_TYPES = Object.freeze(['bool', 'text', 'number', 'password']);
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
                        text: '\u00a0×\u00a0',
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

// Tabler Icons (https://tabler.io/icons): MIT, 24x24 grid, 2px outline stroke.
// Copy each icon's path `d` data (or a list for multi-path icons) from its icon page SVG.
const TABLER_ICONS = Object.freeze({
    script: 'M17 20h-11a3 3 0 0 1 0 -6h11a3 3 0 0 0 0 6h1a3 3 0 0 0 3 -3v-11a2 2 0 0 0 -2 -2h-10a2 2 0 0 0 -2 2v8',
    'clock-play': [
        'M12 7v5l2 2',
        'M17 22l5 -3l-5 -3l0 6',
        'M13.017 20.943a9 9 0 1 1 7.831 -7.292',
    ],
    'eye-dotted': [
        'M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0',
        'M21 12h.01',
        'M3 12h.01',
        'M5 15h.01',
        'M5 9h.01',
        'M19 15h.01',
        'M12 18h.01',
        'M12 6h.01',
        'M8 17h.01',
        'M8 7h.01',
        'M16 17h.01',
        'M16 7h.01',
        'M19 9h.01',
    ],
    'circle-number-0': [
        'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
        'M10 10v4a2 2 0 1 0 4 0v-4a2 2 0 1 0 -4 0',
    ],
    'circle-number-1': [
        'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
        'M10 10l2 -2v8',
    ],
    'circle-number-2': [
        'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
        'M10 8h3a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 0 -1 1v2a1 1 0 0 0 1 1h3',
    ],
    'circle-number-3': [
        'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
        'M10 9a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1',
    ],
    'circle-number-4': [
        'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
        'M10 8v3a1 1 0 0 0 1 1h3',
        'M14 8v8',
    ],
    'circle-number-5': [
        'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
        'M10 15a1 1 0 0 0 1 1h2a1 1 0 0 0 1 -1v-2a1 1 0 0 0 -1 -1h-3v-4h4',
    ],
    'circle-number-6': [
        'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
        'M14 9a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2a1 1 0 0 0 1 -1v-2a1 1 0 0 0 -1 -1h-3',
    ],
    'input-x': [
        'M20 13v-4a2 2 0 0 0 -2 -2h-12a2 2 0 0 0 -2 2v5a2 2 0 0 0 2 2h7',
        'M22 22l-5 -5',
        'M17 22l5 -5',
    ],
    'row-insert-bottom': [
        'M20 6v4a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1',
        'M12 15l0 4',
        'M14 17l-4 0',
    ],
    'window-maximize': [
        'M3 17a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1l0 -3',
        'M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-6',
        'M12 8h4v4',
        'M16 8l-5 5',
    ],
    'window-minimize': [
        'M3 17a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1l0 -3',
        'M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-6',
        'M15 13h-4v-4',
        'M11 13l5 -5',
    ],
});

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

    /** Inline Tabler SVG icon; inherits `currentColor` and takes no CDN request. */
    icon(name, { size = 24, title } = {}) {
        const paths = [].concat(TABLER_ICONS[name] ?? []);
        if (paths.length === 0) return undefined;
        const svgNs = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNs, 'svg');
        svg.setAttribute('width', String(size));
        svg.setAttribute('height', String(size));
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        if (title) {
            svg.setAttribute('role', 'img');
            const titleNode = document.createElementNS(svgNs, 'title');
            titleNode.textContent = title;
            svg.append(titleNode);
        } else {
            svg.setAttribute('aria-hidden', 'true');
        }
        for (const d of paths) {
            const path = document.createElementNS(svgNs, 'path');
            path.setAttribute('d', d);
            svg.append(path);
        }
        return svg;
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
        const fullKey = (key) => `${prefix}${String(key).toLowerCase()}`;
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
 * Keys are lowercase "<group>.<key>" when group and featureId match, else
 * "<group>.<featureId>.<key>", in the global store or the per-troll store when
 * the schema declares `scope: 'troll'`.
 * Values keep their native JSON types; the options page validates with HTML inputs.
 */
function optionKeyPath(group, featureId, key) {
    const owner = String(group).toLowerCase();
    const feature = String(featureId).toLowerCase();
    const prefix = owner === feature ? owner : `${owner}.${feature}`;
    return `${prefix}.${String(key).toLowerCase()}`;
}

/** Resolve record fields: apply defaults and hash passwords; `{ keep }` keeps a digest. */
async function resolveRecordValues(schema, records) {
    return Promise.all(records.map(async (record) => {
        const resolved = {};
        for (const [name, field] of Object.entries(schema.fields)) {
            let value = record?.[name];
            if (field.type === 'password') {
                if (value !== null && typeof value === 'object' && typeof value.keep === 'string') {
                    resolved[name] = value.keep;
                } else if (value === undefined || value === null || value === '') {
                    resolved[name] = '';
                } else if (field.hash && typeof value === 'string') {
                    resolved[name] = await hashHex(value, field.hash);
                } else {
                    resolved[name] = value;
                }
                continue;
            }
            if (value === undefined && field.default !== undefined) value = field.default;
            resolved[name] = value;
        }
        return resolved;
    }));
}

function createOptions(log, storage) {
    const entryOf = (featureId, key) => {
        const group = featureGroups.get(featureId) ?? 'divers';
        const fullKey = optionKeyPath(group, featureId, key);
        const entry = optionSchemas.get(fullKey);
        if (!entry) log.warn(`Option inconnue : ${fullKey}`);
        return entry;
    };

    const storeOf = (schema) => schema.scope === 'troll' ? storage.troll : storage;
    const recordKey = (entry, index) => `${entry.fullKey}.${index}`;
    const recordCountKey = (entry) => `${entry.fullKey}.count`;
    const recordCount = (store, entry) => {
        const count = store.get(recordCountKey(entry));
        return Number.isInteger(count) && count >= 0 ? count : 0;
    };
    const clearRecords = (store, entry) => {
        const count = recordCount(store, entry);
        for (let index = 1; index <= count; index++) store.remove(recordKey(entry, index));
        store.remove(recordCountKey(entry));
        // Old single-key record arrays (pre key-per-record) must not linger.
        if (Array.isArray(store.get(entry.fullKey))) store.remove(entry.fullKey);
    };

    const options = {
        get(featureId, key) {
            const entry = entryOf(featureId, key);
            if (!entry) return undefined;
            const store = storeOf(entry.schema);
            if (entry.schema.type === 'records') {
                const legacy = store.get(entry.fullKey);
                if (Array.isArray(legacy)) return legacy;
                const count = store.get(recordCountKey(entry));
                if (count === undefined) return entry.schema.default;
                if (!Number.isInteger(count) || count < 0) return entry.schema.default;
                const records = [];
                for (let index = 1; index <= count; index++) {
                    const record = store.get(recordKey(entry, index));
                    if (record !== undefined) records.push(record);
                }
                return records;
            }
            const stored = store.get(entry.fullKey);
            return stored === undefined ? entry.schema.default : stored;
        },
        set(featureId, key, value) {
            const entry = entryOf(featureId, key);
            if (!entry) return undefined;
            // An empty password means "unchanged", here too: never erase the stored digest.
            if (entry.schema.type === 'password' && value === '') return undefined;
            const store = storeOf(entry.schema);
            if (entry.schema.type === 'records') {
                return resolveRecordValues(entry.schema, value).then((records) => {
                    const previousCount = recordCount(store, entry);
                    for (let index = records.length + 1; index <= previousCount; index++) {
                        store.remove(recordKey(entry, index));
                    }
                    const legacy = store.get(entry.fullKey);
                    if (Array.isArray(legacy)) store.remove(entry.fullKey);
                    records.forEach((record, index) => store.set(recordKey(entry, index + 1), record));
                    store.set(recordCountKey(entry), records.length);
                });
            }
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
            const store = storeOf(entry.schema);
            if (entry.schema.type === 'records') {
                clearRecords(store, entry);
                return;
            }
            store.remove(entry.fullKey);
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
    const fullKey = optionKeyPath(group, featureId, key);
    const reject = (reason) => app.log.warn(`Option ignorée ${fullKey} : ${reason}`);

    if (schema === null || typeof schema !== 'object' || Array.isArray(schema)) { reject('schéma invalide'); return; }
    if (!OPTION_TYPES.includes(schema.type)) { reject(`type inconnu (${schema.type})`); return; }
    if (typeof schema.label !== 'string' || schema.label === '') { reject('label manquant'); return; }

    const scope = schema.scope ?? 'global';
    if (!OPTION_SCOPES.includes(scope)) { reject(`portée inconnue (${schema.scope})`); return; }
    if (schema.type === 'password') {
        // Without `hash` the value is stored as typed, for tokens read back as-is (v1 compat).
        if (schema.hash !== undefined && !OPTION_HASHES.includes(schema.hash)) {
            reject(`hachage inconnu (${schema.hash})`);
            return;
        }
    } else if (schema.hash !== undefined) {
        reject(`hachage réservé aux mots de passe (${schema.hash})`);
        return;
    }
    if (schema.type === 'list') {
        const hasOneOf = schema.oneOf !== undefined;
        const hasAnyOf = schema.anyOf !== undefined;
        if (hasOneOf === hasAnyOf) { reject('liste : déclarer soit oneOf soit anyOf'); return; }
        const choices = hasOneOf ? schema.oneOf : schema.anyOf;
        if (!Array.isArray(choices) || choices.length === 0
            || choices.some((choice) => choice === null || choice === undefined
                || choice === '' || typeof choice === 'object')) {
            reject('liste : choix invalide');
            return;
        }
        if (schema.default !== undefined) {
            const validDefault = hasOneOf
                ? choices.includes(schema.default)
                : Array.isArray(schema.default) && schema.default.every((choice) => choices.includes(choice));
            if (!validDefault) { reject('liste : valeur par défaut invalide'); return; }
        }
    }
    if (schema.type === 'records') {
        if (schema.fields === null || typeof schema.fields !== 'object' || Array.isArray(schema.fields)
            || Object.keys(schema.fields).length === 0) {
            reject('enregistrements : champs manquants');
            return;
        }
        for (const [name, field] of Object.entries(schema.fields)) {
            if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name)) { reject(`enregistrements : nom de champ invalide (${name})`); return; }
            if (field === null || typeof field !== 'object' || Array.isArray(field)) {
                reject(`enregistrements : schéma de champ invalide (${name})`);
                return;
            }
            if (!RECORD_FIELD_TYPES.includes(field.type)) { reject(`enregistrements : type de champ invalide (${name})`); return; }
            if (typeof field.label !== 'string' || field.label === '') { reject(`enregistrements : label de champ manquant (${name})`); return; }
            if (field.hash !== undefined) {
                if (field.type !== 'password') { reject(`hachage réservé aux mots de passe (${name})`); return; }
                if (!OPTION_HASHES.includes(field.hash)) { reject(`hachage inconnu (${name})`); return; }
            }
        }
        if (schema.default !== undefined && !Array.isArray(schema.default)) {
            reject('enregistrements : valeur par défaut invalide');
            return;
        }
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

/** Native control for one scalar schema; the browser validates the input. */
function createValueControl(id, schema, value) {
    const { type } = schema;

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
        const control = {
            id,
            node: input,
            read: () => type === 'number' ? input.valueAsNumber : input.value,
        };
        if (type === 'password') {
            control.reset = (stored) => {
                input.value = '';
                input.setAttribute('placeholder', stored ? '(inchangé)' : '(vide)');
            };
        }
        return control;
    }

    return undefined;
}

let recordFieldUid = 0;

/** Native control for one declared option; the browser validates the input. */
function createOptionControl(entry, value, onChange) {
    const { type } = entry.schema;
    const id = optionControlId(entry);

    if (type !== 'list' && type !== 'records') {
        return createValueControl(id, entry.schema, value);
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

    // records: repeatable rows of declared fields.
    const rows = app.ui.el('div', {
        style: { display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0, width: '100%' },
    });
    const rowStates = [];
    const addRow = (initial = {}) => {
        const state = { fields: {} };
        const line = app.ui.el('div', {
            style: {
                display: 'flex', alignItems: 'center', gap: '4px',
                minWidth: 0, width: '100%',
            },
        });
        const row = app.ui.el('div', {
            style: {
                display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 8px',
                padding: '4px', border: '1px solid #ccc', minWidth: 0,
                flex: '1 1 0', boxSizing: 'border-box',
            },
        });
        for (const [name, field] of Object.entries(entry.schema.fields)) {
            const initialValue = initial[name] ?? field.default;
            const fieldControl = createValueControl(
                `${id}_${++recordFieldUid}_${name}`, field, initialValue,
            );
            if (!fieldControl) continue;
            let stored = field.type === 'password' ? (initialValue ?? '') : undefined;
            state.fields[name] = {
                field,
                control: fieldControl,
                getStored: () => stored,
                setStored: (next) => { stored = next ?? ''; },
            };
            const fieldLabel = app.ui.el('label', {
                attr: { for: fieldControl.id },
                text: field.label,
                style: { flex: '0 1 auto', minWidth: 0, overflowWrap: 'anywhere' },
            });
            const children = field.type === 'bool' ? [fieldControl.node, fieldLabel] : [fieldLabel, fieldControl.node];
            row.append(app.ui.el('span', {
                style: {
                    display: 'flex', alignItems: 'center', gap: '4px 8px', minWidth: 0,
                    flex: field.type === 'bool' ? '0 0 auto' : '1 1 16em',
                },
            }, children));
        }
        const remove = app.ui.el('button', {
            class: 'mz-opt-records-action',
            attr: {
                type: 'button',
                title: 'Supprimer cet enregistrement',
                'aria-label': 'Supprimer cet enregistrement',
            },
            style: { flex: '0 0 auto' },
            on: {
                click: () => {
                    line.remove();
                    rowStates.splice(rowStates.indexOf(state), 1);
                    onChange?.();
                },
            },
        }, [app.ui.icon('input-x', { size: 18 })]);
        line.append(remove, row);
        state.node = line;
        rowStates.push(state);
        rows.append(line);
    };
    for (const record of Array.isArray(value) ? value : []) addRow(record);

    const addButton = app.ui.el('button', {
        class: 'mz-opt-records-action',
        attr: {
            type: 'button',
            title: 'Ajouter un enregistrement',
            'aria-label': 'Ajouter un enregistrement',
        },
        style: { flex: '0 0 auto' },
        on: { click: () => { addRow(); onChange?.(); } },
    }, [app.ui.icon('row-insert-bottom', { size: 18 })]);
    const fieldset = app.ui.el('fieldset', {
        style: {
            border: 0, margin: 0, padding: 0, minWidth: 0, width: '100%', boxSizing: 'border-box',
            display: 'flex', flexDirection: 'column', gap: '4px',
        },
    }, [rows]);
    fieldset.id = id;

    const control = {
        id,
        node: fieldset,
        addButton,
        read: () => rowStates.map((state) => {
            const record = {};
            for (const [name, info] of Object.entries(state.fields)) {
                const valueRead = info.control.read();
                if (info.field.type === 'password' && (valueRead === '' || valueRead === undefined || valueRead === null)) {
                    const stored = info.getStored();
                    record[name] = stored ? { keep: stored } : '';
                } else {
                    record[name] = valueRead;
                }
            }
            return record;
        }),
        commit: (savedRecords) => {
            rowStates.forEach((state, index) => {
                for (const [name, info] of Object.entries(state.fields)) {
                    if (info.field.type !== 'password') continue;
                    const stored = savedRecords?.[index]?.[name] ?? '';
                    info.setStored(stored);
                    info.control.reset(stored);
                }
            });
        },
    };
    return control;
}

function createOptionRow(entry, value, onDirty) {
    let control;
    control = createOptionControl(entry, value, () => onDirty(entry, control));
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

    const records = entry.schema.type === 'records';
    // Checkboxes keep the box first; every other control follows its label.
    const labelNodes = records
        ? [app.ui.el('div', {
            style: { display: 'flex', alignItems: 'center', gap: '4px 8px', minWidth: 0 },
        }, [label, control.addButton])]
        : [label];
    const children = entry.schema.type === 'bool'
        ? [control.node, label]
        : [...labelNodes, control.node];
    const row = app.ui.el('div', {
        style: {
            display: 'flex',
            flexDirection: records ? 'column' : 'row',
            alignItems: records ? 'stretch' : 'center',
            gap: '4px 8px',
            padding: '4px 6px',
            minWidth: 0,
            ...(records ? { gridColumn: '1 / -1' } : {}),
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
                    if (entry.schema.type === 'password') {
                        control.reset?.(app.options.get(entry.featureId, entry.key));
                    } else if (entry.schema.type === 'records') {
                        control.commit?.(app.options.get(entry.featureId, entry.key));
                    }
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
            text: `#opts select option:checked, #opts select option[selected] { background-color: var(--color-link); color: var(--color-link-hover); }
#opts .mz-opt-records-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 2px;
    border: 0;
    border-radius: 4px;
    background: rgba(127, 127, 127, 0.1);
    color: var(--color-link);
    cursor: pointer;
    opacity: 0.65;
    transition: opacity 0.15s, background-color 0.15s;
}
#opts .mz-opt-records-action:hover { opacity: 1; background: rgba(127, 127, 127, 0.2); }
#opts .mz-opt-records-action svg { display: block; }`,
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
function profilDetailRow(row, label, text, tdAttr, pre = false) {
    const cell = app.ui.el('td', { ...(pre ? {} : { text }), ...(tdAttr ? { attr: tdAttr } : {}) });
    if (pre) cell.append(app.ui.el('pre', { text }));
    const detail = app.ui.el('tr', { class: 'detail' }, [
        app.ui.el('th', { text: label }),
        cell,
    ]);
    // FooTable moves a row's hidden cells into a sibling detail row and hides the
    // other rows at mobile breakpoints: join that nested table when it exists.
    const footable = row.nextElementSibling?.matches('tr.footable-detail-row')
        ? row.nextElementSibling.querySelector('table.footable-details > tbody')
        : null;
    if (footable) footable.append(detail);
    else row.after(detail);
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

/* -[ Mode accéléré Kastar ]-------------------------------------------------- */

/** MH date ("14/12/2026 à 18:48:00") → Date; undefined when unreadable. */
function profilDate(texte) {
    const match = texte?.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]*(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (!match) return undefined;
    const [, jour, mois, annee, heure = '0', minute = '0', seconde = '0'] = match;
    const date = new Date(Number(annee), Number(mois) - 1, Number(jour),
        Number(heure), Number(minute), Number(seconde));
    // Date() rolls invalid days over (31/02 → March); reject instead.
    if (date.getDate() !== Number(jour) || date.getMonth() !== Number(mois) - 1) return undefined;
    return date;
}

/** "14/12/2026 18:48:00", the shape v1 displayed and stored. */
function profilDateTexte(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} `
        + `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

/** v1 `dureeHM`: "1h05min", "30min", "-" for zero. */
function profilDureeHM(minutes) {
    const total = Math.floor(minutes);
    if (total <= 0) return '-';
    const heures = Math.floor(total / 60);
    const mins = total % 60;
    if (!heures) return `${mins}min`;
    return `${heures}h${mins ? `${String(mins).padStart(2, '0')}min` : ''}`;
}

/** v1 `retourAZero`: number of turns before fatigue reaches zero. */
function profilRetourAZero(fatigue) {
    let tours = 0;
    for (let fat = fatigue; fat > 0; fat = Math.floor(fat / 1.25)) tours++;
    return tours;
}

/** v1 `minParPVsac`: [base, with fatigue BM] minutes gained per PV sacrificed. */
function profilMinParPV(fatigue, bm) {
    const minutes = (fat) => fat > 4 ? Math.floor(120 / (fat * (1 + Math.floor(fat / 10)))) : 30;
    const out = [minutes(fatigue) || 1];
    if (bm > 0) out[1] = minutes(fatigue + bm);
    return out;
}

/** First value from the v2 store, else the v1 key of a v1/v2 side-by-side install. */
function profilStored(numTroll, key, legacyKey) {
    if (numTroll === undefined) return undefined;
    try {
        const value = app.storage.troll.get(key);
        if (value !== undefined) return value;
    } catch { /* troll id unknown */ }
    try {
        return window.localStorage.getItem(`${numTroll}.${legacyKey}`) ?? undefined;
    } catch {
        return undefined;
    }
}

/** v1 `MZ_BMfat`: the stored fatigue BM per turn, or the worst-case guess. */
function profilBmFatigue(bmFatigue, numTroll) {
    const list = [];
    let fresh = false;
    if (bmFatigue > 0) {
        // Both v1 and v2 store "tour-fatigue;" per turn; fall back to the v1 key.
        const entries = String(profilStored(numTroll, 'bm.fatigue', 'bm.fatigue') ?? '')
            .split(';')
            .filter(Boolean)
            .map((part) => (part.match(/\d+/g) ?? []).map(Number))
            .filter(([tour, fatigue]) => Number.isInteger(tour) && Number.isInteger(fatigue))
            .sort((a, b) => a[0] - b[0]);
        let tour = 0;
        for (const [index, fatigue] of entries) {
            while (tour <= index) list[tour++] = fatigue;
        }
        fresh = list[0] === bmFatigue;
    } else {
        fresh = true;
    }
    if (!fresh) return { fresh, list: bmFatigue === 15 ? [15, 15, 15] : [30, 30, 15] };
    return { fresh, list };
}

/** Stored date, or the v1 key of a v1/v2 side-by-side install; undefined when unreadable. */
function profilReadDate(numTroll, key, legacyKey) {
    const raw = profilStored(numTroll, key, legacyKey);
    if (raw === undefined || raw === null) return undefined;
    const french = profilDate(String(raw));
    if (french) return french;
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? undefined : date;
}

function profilStoreDate(numTroll, key, date) {
    if (numTroll === undefined) return;
    try {
        app.storage.troll.set(key, date.toISOString());
    } catch { /* best effort: the page keeps its value */ }
}

/** v1 `updateData`: when the DLA moves forward, the previous one becomes the last started turn. */
function profilTrackDla(dla, numTroll) {
    if (!dla || numTroll === undefined) return;
    const enCours = profilReadDate(numTroll, 'dla.courante', 'DLA.encours');
    if (enCours && dla.getTime() > enCours.getTime()) {
        profilStoreDate(numTroll, 'dla.ancienne', enCours);
    }
    profilStoreDate(numTroll, 'dla.courante', dla);
}

/** v1 `setAccel` + `refreshAccel`: DLA and PV acceleration, Kastar only unless dev mode. */
function profilRenderAccel(doc, ctx) {
    const race = profilText(doc, '#descr #race');
    if (race !== 'Kastar' && !app.dev.enabled) return;

    const dla = profilDate(doc.querySelector('#dla #dla>b')?.textContent);
    if (!dla) {
        ctx.log.warn('Kastar : DLA introuvable, mode accéléré ignoré');
        return;
    }
    const next = profilDate(doc.querySelector('#dla #dla_next')?.textContent);
    const serverTime = profilDate(doc.querySelector('#hserveur')?.textContent) ?? new Date();
    const fatigue = profilInt(doc, '#pos #fatigue') ?? 0;
    const bmFatigue = profilInt(doc, '#pos #fatiguebm') ?? 0;
    const pv = profilInt(doc, '#pos #pv_courant') ?? 0;
    const pvMax = profilInt(doc, '#carac #pv_tot') ?? 0;
    const reg = 2 * (profilInt(doc, '#carac #reg') ?? 0)
        + (profilInt(doc, '#carac #reg_p') ?? 0)
        + (profilInt(doc, '#carac #reg_m') ?? 0);

    // Over-DLA: the page still shows the previous turn; estimate from the next DLA.
    const overDla = serverTime.getTime() > dla.getTime() + 300000;
    if (!overDla) profilTrackDla(dla, ctx.numTroll);
    let fat = overDla ? Math.floor(fatigue / 1.25) : fatigue;
    const accelDla = overDla ? (next ?? dla) : dla;
    let lastDla = overDla ? dla : profilReadDate(ctx.numTroll, 'dla.ancienne', 'DLA.ancienne');
    const pvActuel = overDla ? Math.min(pv + reg, pvMax) : pv;
    const bm = profilBmFatigue(bmFatigue, ctx.numTroll);
    if (overDla) bm.list.shift();
    let minPpv = profilMinParPV(fat, bm.list[0]);
    // v1 used the BM value even when it was 0; clamp so the divisions stay finite.
    const minParPV = bm.list[0] === undefined
        ? minPpv[0]
        : Math.max(1, minPpv[1] ?? minPpv[0]);

    const tbody = doc.querySelector('#pos table > tbody');
    if (!tbody) return;
    const insertPt = app.ui.el('td');
    const row = app.ui.el('tr', {}, [
        app.ui.el('th', { text: '[MZ] Fatigue et AM' }),
        insertPt,
    ]);
    tbody.append(row);

    if (overDla) {
        insertPt.append(app.ui.el('b', {
            text: 'Votre DLA est dépassée, calculs basés sur des estimations.',
            style: { color: 'red' },
        }), app.ui.el('br'));
        profilStoreDate(ctx.numTroll, 'dla.ancienne', dla);
    }

    let skip = false;
    if (pv <= 0) {
        insertPt.append('Aucun calcul possible : vous êtes mort voyons !');
        skip = true;
    }

    let lastZone;
    let lastLabel;
    let maxZone;
    let cumulZone;

    function refresh() {
        let pvsmax;
        if (lastDla) {
            pvsmax = Math.min(pvActuel - 1,
                Math.ceil(Math.floor((accelDla - lastDla) / 60000) / minParPV));
            maxZone.textContent = `${pvsmax} PV`;
        } else {
            pvsmax = pvActuel - 1;
            maxZone.textContent = 'inconnue';
        }
        const pvs = Math.ceil(Math.ceil((accelDla - serverTime) / 60000) / minParPV);
        cumulZone.replaceChildren();
        if (pvs <= pvsmax) {
            cumulZone.append("Vous devez accélérer d'au moins ",
                app.ui.el('b', { text: `${pvs} PV` }),
                ' pour activer immédiatement un nouveau tour.');
            if (pvs !== 1) {
                const gainSec = Math.floor((accelDla - serverTime) / 1000) - (pvs - 1) * 60 * minParPV;
                cumulZone.append(` (${pvs - 1} PV dans ${Math.floor(gainSec / 60)}min`
                    + `${String(gainSec % 60).padStart(2, '0')}s)`);
            }
        } else {
            const avant = accelDla - serverTime - pvsmax * minParPV * 60000;
            cumulZone.append('Après votre accélération maximale, il vous faudra encore attendre '
                + `${profilDureeHM(avant / 60000)} avant de réactiver.`);
        }
    }

    function inputMode() {
        const base = lastDla ?? accelDla;
        const field = (value, size, maxLength) => app.ui.el('input', {
            class: 'TextboxV2',
            style: { width: `${size + 2}ch` },
            attr: {
                type: 'text',
                inputmode: 'numeric',
                size: String(size),
                maxlength: String(maxLength),
                value: String(value),
            },
        });
        const day = field(base.getDate(), 2, 2);
        const month = field(base.getMonth() + 1, 2, 2);
        const year = field(base.getFullYear(), 4, 4);
        const hour = field(base.getHours(), 2, 2);
        const minute = field(base.getMinutes(), 2, 2);
        const second = field(base.getSeconds(), 2, 2);
        const save = app.ui.el('input', {
            class: 'mh_form_submit',
            style: { cursor: 'pointer' },
            attr: { type: 'button', value: 'Enregistrer' },
            on: {
                click: () => {
                    const [j, m, a, h, min, s] = [day, month, year, hour, minute, second]
                        .map((input) => Number.parseInt(input.value, 10));
                    const date = new Date(a, m - 1, j, h, min, s);
                    if ([j, m, a, h, min, s].some(Number.isNaN)
                        || date.getDate() !== j || date.getMonth() !== m - 1) {
                        ctx.log.notify('Kastar : date de DLA invalide');
                        return;
                    }
                    lastDla = date;
                    profilStoreDate(ctx.numTroll, 'dla.ancienne', date);
                    lastLabel.textContent = profilDateTexte(date);
                    lastZone.replaceChildren(lastLabel);
                    refresh();
                },
            },
        });
        lastZone.replaceChildren(day, '/', month, '/', year, ' - ',
            hour, ':', minute, ':', second, ' - ', save);
    }

    if (!skip) {
        insertPt.append('Dernière DLA enregistrée : ');
        lastZone = app.ui.el('span', { style: { cursor: 'pointer' } });
        lastLabel = app.ui.el('b', { text: lastDla ? profilDateTexte(lastDla) : 'aucune' });
        lastLabel.addEventListener('click', inputMode);
        lastZone.append(lastLabel);
        insertPt.append(lastZone, app.ui.el('br'));

        insertPt.append('Accélération maximale possible : ');
        maxZone = app.ui.el('b');
        insertPt.append(maxZone, app.ui.el('br'));
        cumulZone = app.ui.el('span');
        insertPt.append(cumulZone);
        refresh();
    }

    if (!(fat > 0 || bm.list[0] > 0)) return;

    const errorNode = app.ui.el('div');
    insertPt.append(errorNode);

    const desktop = app.ui.isDesktop;
    let tourRow;
    let fatRow;
    let minRow;
    let detailCursor = row;
    const nbsp = '\u00A0';
    const labelCell = (line, text, className) => line.append(app.ui.el('td', {
        class: className,
        text,
        style: { fontWeight: 'bold', textAlign: 'left' },
    }));

    if (desktop) {
        const table = app.ui.el('table', {
            class: 'mh_tdborder',
            style: { textAlign: 'center' },
            attr: { border: '0', cellspacing: '1', cellpadding: '1' },
        });
        const tableBody = app.ui.el('tbody');
        table.append(tableBody);
        tourRow = app.ui.el('tr', { class: 'mh_tdtitre', style: { fontWeight: 'bold' } });
        fatRow = app.ui.el('tr', { class: 'mh_tdpage' });
        minRow = app.ui.el('tr', { class: 'mh_tdpage' });
        labelCell(tourRow, 'Tour :');
        labelCell(fatRow, 'Fatigue :', 'mh_tdtitre');
        labelCell(minRow, '1 PV =', 'mh_tdtitre');
        tableBody.append(tourRow, fatRow, minRow);
        // Under the deduced characteristics: the position table has no room for it.
        const target = doc.querySelector('#carac .collapsible-content-inner') ?? doc.querySelector('#pos');
        target?.append(app.ui.el('p'), app.ui.el('h3', { class: 'mh_tdtitre', text: '[MZ] Fatigue et AM' }), table);
    } else {
        detailCursor = profilDetailRow(row, '[MZ] Tour',
            `${'Fatigue'.padEnd(12, nbsp)}|${'1 PV ='.padStart(12, nbsp)}`, undefined, true);
    }

    let column = 0;
    while (column < 9 && (fat > 0 || bm.list[column])) {
        const tourText = column === 0 ? 'En cours' : `${nbsp}${nbsp}+${column}${nbsp}${nbsp}`;
        let fatText;
        let minText;
        if (bm.list[column]) {
            const known = bm.fresh || (!overDla && column === 0);
            const bmMinutes = Math.max(1, minPpv[1] ?? minPpv[0]);
            fatText = known ? `${fat}+${bm.list[column]}` : `${fat}+${bm.list[column]} (?)`;
            minText = known ? `${bmMinutes}'` : `${minPpv[1] ?? minPpv[0]}' (${minPpv[0]}')`;
        } else {
            fatText = `${fat}`;
            minText = `${minPpv[0]}'`;
        }
        if (desktop) {
            if (overDla && column === 0) {
                tourRow.append(app.ui.el('td', {}, [app.ui.el('i', { text: 'A activer' })]));
            } else {
                tourRow.append(app.ui.el('td', { text: tourText }));
            }
            fatRow.append(app.ui.el('td', { text: fatText }));
            minRow.append(app.ui.el('td', { text: minText }));
        } else {
            detailCursor = profilDetailRow(detailCursor, `[MZ] ${tourText}`,
                `${fatText.padEnd(12, nbsp)}|${minText.padStart(12, nbsp)}`, undefined, true);
        }
        column++;
        fat = Math.floor(fat / 1.25);
        minPpv = profilMinParPV(fat, bm.list[column]);
    }

    if (fat > 1 || (fat === 1 && !overDla)) {
        if (desktop) {
            tourRow.append(app.ui.el('td', { text: `${nbsp}${nbsp}...${nbsp}${nbsp}`, style: { fontWeight: 'bold' } }));
            fatRow.append(app.ui.el('td', { text: '-' }));
            minRow.append(app.ui.el('td', { text: '-' }));
        }
    }

    column = overDla
        ? Math.max(profilRetourAZero(fatigue) - 1, column)
        : Math.max(profilRetourAZero(fatigue), column);
    const finalTour = `${nbsp}${nbsp}+${column}${nbsp}${nbsp}`;
    if (desktop) {
        tourRow.append(app.ui.el('td', { text: finalTour }));
        fatRow.append(app.ui.el('td', { text: '0' }));
        minRow.append(app.ui.el('td', { text: "30'" }));
    } else {
        profilDetailRow(detailCursor, `[MZ] ${finalTour}`,
            `${'0'.padEnd(12, nbsp)}|${"30'".padStart(12, nbsp)}`, undefined, true);
    }

    if (!bm.fresh && bmFatigue) {
        errorNode.append(app.ui.el('b', {
            text: 'Attention, ce tableau est probablement faux. Visitez la page des Bonus/Malus '
                + 'pour mettre à jour votre fatigue.',
            style: { color: 'red' },
        }));
    }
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
    cellule.append(' - ', app.ui.el('a', {
        text: 'MappyTroll',
        attr: {
            href: `${PROFIL_BRICOL_URL}mountyhall/itineraireBis.php?x1=${x}&y1=${y}&n1=${n}`,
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
        profilDetailRow(ligne, '[MZ] Cibles',
            `Niveau ${Math.ceil((2 * niveau - 10) / 3)} minimum pour gagner des PX.`,
            { colspan: '2' });
        if (px >= 0) doc.querySelector('#msgentrainer')?.append(`\u00a0Il vous restera ${px} PX.`);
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
function profilRender(ctx) {
    profilRenderCaracs(document);
    profilRenderDescription(document);
    profilRenderLieux(document);
    profilRenderExp(document);
    profilRenderAnatrolliseur(document);
    profilRenderFatigue(document);
    profilRenderVie(document);
    profilRenderTalents(document);
    // v1 also ran the accelerated mode last: it adds a lot of DOM.
    profilRenderAccel(document, ctx);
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
        {
            // v1 `do_menu` → `updateData`: the menu carries the current DLA on every page,
            // so a turn change is seen even when the profile is never opened.
            id: 'profil/dla',
            match: (page) => page.is('MH_Play/Play_menu'),
            phase: PHASE.parse,
            guards: [],
            run: (ctx) => profilTrackDla(
                profilDate(document.querySelector('#DLA_xyn')?.textContent),
                ctx.numTroll ?? storedNumTroll(app.storage)),
        },
    ],
});
/** *****************************************************************************
 *  Compétences / sortilèges: the total mastery percentage in each table title,
 *  and v1's tooltip content shown inline as detail rows (no mouseover).
 *  Everything is read from the page at render time, so it follows this turn.
 *******************************************************************************/

/* -[ v1 formulas the effect texts use ]-------------------------------------- */

/** v1 `aff`: sign every delta. */
function talentAff(nb) {
    return nb >= 0 ? `+${nb}` : `${nb}`;
}

/** v1 `getPortee`: horizontal range from a view/PV budget. */
function talentPortee(param) {
    return Math.ceil(Math.sqrt(2 * Math.max(0, Number(param)) + 10.75) - 3.5);
}

/** v1 `resiste`: damage after resistance, with the optional magic malus. */
function talentResiste(des, bm) {
    return 2 * Math.floor(des / 2) + (bm ? Math.round(bm / 2) : 0);
}

/** v1 `coefDecumul`: share of a buff left after the nth casting. */
function talentDecumul(i) {
    return [0, 1, 0.67, 0.4, 0.25, 0.15][i] ?? 0.1;
}

/** v1 `minParPVsac`: minutes of metaphor per PV sacrificed at this fatigue. */
function talentMinParPV(fatigue) {
    const minutes = fatigue > 4 ? Math.floor(120 / (fatigue * (1 + Math.floor(fatigue / 10)))) : 30;
    return minutes || 1;
}

/** v1 `nbrAdX`: number of AdX casts the current percentage implies. */
function talentNbrAd(pc) {
    switch (Number(pc)) {
        case 0: return 0;
        case 20: return 1;
        case 33: return 2;
        case 41: return 3;
        case 46: return 4;
        default: return Math.floor((Number(pc) - 39) / 2);
    }
}

/** v1 `decumulPc` / `decumulFixe`: percentage and fixed die the nth AdX cast adds. */
function talentDecumulPc(n) {
    return [0, 20, 13, 8, 5, 3][n] ?? 2;
}

function talentDecumulFixe(bm, n) {
    switch (Number(n)) {
        case 1: return Math.max(1, bm);
        case 2: return Math.max(1, Math.round(bm * 6.7) / 10);
        case 3: return Math.max(1, Math.round(bm * 4) / 10);
        default: return 1;
    }
}

/** v1 `decumul_buff`: one row per cumulative casting, then the floor. */
function talentDecumulRows(nom, libelle, buff) {
    const rows = [{ label: `1re ${nom}`, text: `${libelle} +${buff}` }];
    let dec = buff;
    let total = buff;
    let i = 1;
    while (i < 6) {
        i++;
        dec = Math.floor(talentDecumul(i) * buff);
        if (dec <= 1 || i === 6) break;
        total += dec;
        rows.push({ label: `${i}e ${nom}`, text: `${libelle} +${dec} (+${total})` });
    }
    rows.push({ label: `${i}e et +`, text: `${libelle} +${dec}` });
    return rows;
}

/** "3 D6 +1D6 +2 → 27": one die roll, its current-turn part, bonus and average. */
function talentJet(des, bm, mod, moyenne, die = 6) {
    const tour = mod ? ` ${talentAff(mod)}D${die}` : '';
    return `${des} D${die}${tour} ${talentAff(bm)} → ${moyenne}`;
}

/** v1 AdA/AdD: talent groups a cast boosts, keyed by the base percentage they follow. */
const TALENT_AD_CATEGORIES = Object.freeze({
    attaque: {
        attx1: { AN: true, AP: 'AP1', Balayage: 'Balayage', Charge: 'Charger', CdB: 'CdB1', 'Frénésie': 'Frenesie', RB: 'RB1', GdS: 'GdS', Siphon: 'Siphon' },
        'attx2/3': { 'Botte Secrète': 'BS' },
        'attx1/2': { CA: 'CA', Parer: 'Parer1' },
        'degx2/3': { Vampirisme: 'Vampi' },
        vuex1: { 'Projectile Magique': 'Projo' },
    },
    degats: {
        'attx1/2': { 'Botte Secrète': 'BS' },
        degx1: { AN: true, AP: 'AP1', Charge: 'Charger', CA: 'CA', CdB: 'CdB1', 'Frénésie': 'Frenesie', RB: 'RB1', Rafale: 'Rafale', Vampi: 'Vampi' },
        'degx1/2': { 'Griffe du Sorcier': 'GdS' },
        'vuex1/2': { 'Projectile Magique': 'Projo' },
        regx1: { 'Siphon des Âmes': 'Siphon' },
    },
});

/** v1 AdA (attaque) and AdD (dégâts): the next three casts, listing the talents each boosts. */
function talentAdRows(c, kind, base) {
    const attaque = kind === 'attaque';
    const pcInit = attaque ? c.atttour : c.degtour;
    const nbr = talentNbrAd(pcInit);
    const rows = [];
    let pc = pcInit;
    let fixe = 0;
    for (let i = nbr + 1; i <= nbr + 3; i++) {
        pc += talentDecumulPc(i);
        fixe += talentDecumulFixe(attaque ? 3.5 : 2, i);
        const parts = [`${talentAff(pc)}% de Dés ${attaque ? "d'attaque" : 'de dégâts'}`];
        for (const [categorie, talents] of Object.entries(TALENT_AD_CATEGORIES[kind])) {
            const dsup = Math.floor(base[categorie] * pc / 100) - Math.floor(base[categorie] * pcInit / 100);
            const noms = Object.entries(talents)
                .filter(([, aptitude]) => c.getTalent(aptitude))
                .map(([nom]) => nom);
            if (noms.length === 0) continue;
            const die = attaque ? 6 : 3;
            const moyenne = Math.floor((attaque ? 3.5 : 2) * dsup + fixe);
            parts.push(`${noms.join(', ')} : ${talentAff(dsup)}D${die} ${talentAff(Math.floor(fixe))} (${talentAff(moyenne)})`);
        }
        rows.push({ label: `${i}e ${attaque ? 'AdA' : 'AdD'}`, text: parts.join(' · ') });
    }
    return rows;
}

/** v1 `MZ_BMfat` without the Bonus/Malus history: assume the worst fatigue malus. */
function talentBmFatigue(c) {
    if (!(c.bmfatigue > 0)) return { frais: true, liste: [] };
    return { frais: false, liste: c.bmfatigue === 15 ? [15, 15, 15] : [30, 30, 15] };
}

/** "1 case", "3 cases": v1 wrote the plural by hand after each range. */
function talentCases(n) {
    return `${n} case${n > 1 ? 's' : ''}`;
}

// v1 `Baroufle` tooltip: the ten coquillages, each with its effect.
const TALENT_BAROUFLE = Object.freeze([
    ['Badaboum', 'att +1'], ['Praaaouuut', 'reg -1'],
    ['Booong', 'deg +1 / esq -1'], ['Sssrileur', 'seuil 6, rend visible'],
    ['Gaaaw', 'Fatigue +1'], ['Tagadagada', 'augmente le nombre de tours (1 tour par tranche de 2)'],
    ['Ghimighimighimi', 'Impacte le baroufle'], ['Tuutuuuut', 'att -1'],
    ['Huutsch', 'deg -1'], ['Whaaag', 'augmente la portée horizontale (1 case par tranche de 4)'],
    ['Kliketiiik', 'esq -1 / concentration -1'], ['Whoooom', 'concentration +2'],
    ['Krouiiik', 'concentration -2'], ['Ytseukayndof', 'seuil 2, rend les bonus magiques'],
    ['Kssksss', 'esq +1'], ['Zbouing', 'reg +1'],
]);

/* -[ Page values ]----------------------------------------------------------- */

/** `data-json` of a talent row, or undefined when absent or unreadable. */
function talentJson(row) {
    const raw = row.getAttribute('data-json');
    if (!raw) return undefined;
    try { return JSON.parse(raw); } catch { return undefined; }
}

/**
 * v1 `getTalent`'s keys: the last-level percentage per talent, and every level
 * for the codes named level by level. The row bonus is part of the percentage.
 */
function talentStore(doc) {
    const store = {};
    for (const row of doc.querySelectorAll('#comp table#competences>tbody>tr, #sort table#sortileges>tbody>tr')) {
        const info = talentJson(row);
        const levels = info?.maitrise;
        // A single entry means the talent has no learnt level (e.g. an inactive Ogham).
        if (!Array.isArray(levels) || levels.length < 2) continue;
        const code = PROFIL_TALENT_CODES[profilEpure(info.nom ?? '')];
        if (!code) continue;
        const bonus = Number(info.bonus) || 0;
        const max = levels.length - 1;
        if (PROFIL_TALENT_LEVEL_CODES.has(code)) {
            for (let level = 1; level <= max; level++) store[code + level] = Number(levels[level]) + bonus;
        } else {
            // v1 rewrote the unsuffixed key at every level, so it held the last one.
            store[code] = Number(levels[max]) + bonus;
        }
    }
    return store;
}

/** The v1 globals the effect texts read, scraped from the profile page. */
function talentContext(doc) {
    const carac = (id) => profilInt(doc, `#carac #${id}`) ?? 0;
    const pos = (id) => profilInt(doc, `#pos #${id}`) ?? 0;
    const store = talentStore(doc);

    const c = {
        att: carac('att'), attbp: carac('att_p'), attbm: carac('att_m'),
        atttour: carac('att_tour'), atttourD: carac('att_tour_d'),
        esq: carac('esq'), esqbp: carac('esq_p'), esqbm: carac('esq_m'),
        deg: carac('deg'), degbp: carac('deg_p'), degbm: carac('deg_m'), degtour: carac('deg_tour'),
        reg: carac('reg'), vue: carac('vue_unit'), vuetotale: carac('vue_tot'),
        pvbase: carac('pv'), pvtotal: carac('pv_tot'), pvcourant: pos('pv_courant'),
        rm: carac('rm'), mm: carac('mm'),
        pitotal: profilInt(doc, '#exp #pitot') ?? 0,
        fatigue: pos('fatigue'), bmfatigue: pos('fatiguebm'),
        dtbm: profilMinutes(doc, '#dla #bm'),
        dtreserve: profilMinutes(doc, '#dla #reserve'),
        pdm: profilMinutes(doc, '#dla #poids'),
        bmt: profilMinutes(doc, '#dla #bmequipement'),
        bmmouche: profilMinutes(doc, '#dla #mouche'),
        posX: pos('x'), posY: pos('y'), posN: pos('n'),
    };

    c.attmoy = 3.5 * c.att + c.attbp + c.attbm;
    c.attmoytour = 3.5 * (c.att + Math.floor((c.att + c.atttourD) * c.atttour / 100)) + c.attbp + c.attbm;
    c.degmoy = 2 * c.deg + c.degbp + c.degbm;
    c.degmoycrit = 2 * (c.deg + Math.floor(c.deg / 2)) + c.degbp + c.degbm;
    c.degmoytour = 2 * (c.deg + Math.floor(c.deg * c.degtour / 100)) + c.degbp + c.degbm;
    c.degmoycrittour = c.degmoytour + 2 * Math.floor(c.deg / 2);
    c.minParPV = talentMinParPV(c.fatigue + Math.max(c.bmfatigue, 0));

    // v1 `getTalent`: `true` marks an always-known talent (AN); the rest read the store.
    c.getTalent = (name, level = 1) => {
        if (name === true) return true;
        const base = PROFIL_TALENT_CODES[profilEpure(String(name))] ?? String(name);
        return store[base + level] ?? store[base] ?? 0;
    };
    return c;
}

/* -[ Effect texts ]---------------------------------------------------------- */

/** All effect rows of one talent, in display order; `[]` when v1 showed nothing. */
function profilTalentRows(code, info, c) {
    const rows = [];
    const add = (label, text) => rows.push({ label, text: String(text) });
    const modA = c.atttour ? Math.floor((c.att + c.atttourD) * c.atttour / 100) : 0;
    const modD = c.degtour ? Math.floor(c.deg * c.degtour / 100) : 0;
    const niveau = info.maitrise.length - 1;

    switch (code) {
        case 'AM':
            // shortcut: the "(DLA dépassée)" warning needs the DLA deadline, not ported yet.
            add('Effet', `1 PV = ${c.minParPV} minute${c.minParPV > 1 ? 's' : ''}`);
            break;
        case 'AP': {
            let lastmax = 0;
            let espatt = 0;
            let notMaxedOut = false;
            for (let i = niveau; i > 0; i--) {
                const pc = c.getTalent(info.nom, i);
                if (lastmax !== 0 && pc <= lastmax) continue;
                const des = Math.min(Math.floor(c.att * 1.5), c.att + 3 * i);
                const jetatt = 3.5 * (des + modA) + c.attbp + c.attbm;
                espatt += (pc - lastmax) * jetatt;
                add(`Attaque niv. ${i} (${pc - lastmax}%)`, talentJet(des, c.attbp + c.attbm, modA, jetatt));
                lastmax = pc;
                if (i < niveau) notMaxedOut = true;
            }
            if (notMaxedOut && lastmax) add('Attaque moyenne (si réussite)', Math.floor(10 * espatt / lastmax) / 10);
            add('Dégâts', talentJet(c.deg, c.degbp + c.degbm, modD, `${c.degmoytour}/${c.degmoycrittour}`, 3));
            break;
        }
        case 'Balayage':
            add('Déstabilisation', talentJet(c.att, c.attbp + c.attbm, modA, c.attmoytour));
            add('Effet', "Met à terre l'adversaire.");
            break;
        case 'Baroufle':
            add('Effet', 'Ramassez quelques Coquillages, et en avant la musique !');
            for (const [nom, effet] of TALENT_BAROUFLE) add(nom, effet);
            break;
        case 'Bidouille':
            add('Effet', "Bidouiller un trésor permet de compléter le nom d'un objet de votre inventaire "
                + 'avec le texte de votre choix.');
            break;
        case 'BS': {
            const base = Math.floor(2 * c.att / 3);
            const bsModA = c.atttour ? Math.floor(base * c.atttour / 100) : 0;
            const bsModD = c.degtour ? Math.floor(Math.floor(c.att / 2) * c.degtour / 100) : 0;
            const bm = Math.floor((c.attbp + c.attbm) / 2);
            add('Attaque', talentJet(base, bm, bsModA, 3.5 * (base + bsModA + bm)));
            const degBase = Math.floor(c.att / 2);
            const jet = 2 * (degBase + bsModD) + Math.floor((c.degbp + c.degbm) / 2);
            add('Dégâts', talentJet(degBase, Math.floor((c.degbp + c.degbm) / 2), bsModD,
                `${jet}/${jet + 2 * Math.floor(degBase / 2)}`, 3));
            break;
        }
        case 'Camou': {
            const camou = c.getTalent('Camouflage');
            add('Effet', 'Pour conserver son camouflage, il faut réussir un jet sous :');
            add('Déplacement', `${Math.floor(0.75 * camou)}%`);
            add('Attaque', 'perte automatique');
            add('Projectile Magique', `${Math.floor(0.25 * camou)}%`);
            break;
        }
        case 'Charger': {
            if (c.pvcourant <= 0) { add('Effet', 'On ne peut charger personne quand on est mort !'); break; }
            const bm = talentBmFatigue(c);
            const porteeMax = talentPortee(c.reg + Math.floor(c.pvcourant / 10));
            const portee = [];
            let fatigue = c.fatigue;
            for (let tour = 0; tour < 20; tour++) {
                const fbm = bm.liste[tour] ?? 0;
                portee.push({
                    f: fatigue,
                    fbm,
                    p: Math.min(Math.max(porteeMax - Math.floor((fatigue + fbm) / 5), 1), c.vuetotale),
                });
                if (fatigue === 0 && fbm === 0) break;
                fatigue = Math.floor(fatigue / 1.25);
            }
            if (portee[0].p < 1) { add('Effet', 'Impossible de charger'); break; }
            add('Attaque', talentJet(c.att, c.attbp + c.attbm, modA, c.attmoytour));
            add('Dégâts', talentJet(c.deg, c.degbp + c.degbm, modD, `${c.degmoytour}/${c.degmoycrittour}`, 3));
            if (!bm.frais) {
                add('Attention', 'Ce tableau est probablement faux. Visitez la page des Bonus/Malus pour mettre '
                    + 'à jour votre fatigue.');
            }
            add('Tour', portee.map((p, i) => (i === 0 ? 'En cours' : `+${i}`)).join(' | '));
            add('Fatigue', portee.map((p) => `${p.f}${p.fbm ? `+${p.fbm}` : ''}`).join(' | '));
            add('Portée (cases)', portee.map((p) => p.p).join(' | '));
            break;
        }
        case 'CdM':
            add('Portée horizontale', talentCases(c.vuetotale));
            add('Portée verticale', talentCases(Math.ceil(c.vuetotale / 2)));
            break;
        case 'Piege':
        case 'PiegeFeu':
        case 'PiegeGlue':
            add('Piège à Glue', 'Et si vous colliez vos adversaires au sol ?');
            add('Piège à Feu', "À moins que vous ne préfériez les envoyer en l'air !");
            add('Dégâts du piège à feu', `${Math.floor((c.esq + c.vue) / 2)} D3 → `
                + `${2 * Math.floor((c.esq + c.vue) / 2)} (${talentResiste((c.esq + c.vue) / 2)})`);
            break;
        case 'CA': {
            const base = Math.floor(c.att / 2);
            const caModA = c.atttour ? Math.floor(base * c.atttour / 100) : 0;
            const bm = Math.floor((c.attbp + c.attbm) / 2);
            add('Attaque', talentJet(base, bm, caModA, 3.5 * (base + caModA + bm)));
            add('Dégâts', talentJet(c.deg, c.degbp + c.degbm, modD, `${c.degmoytour}/${c.degmoycrittour}`, 3));
            break;
        }
        case 'CdB': {
            add('Attaque', talentJet(c.att, c.attbp + c.attbm, modA, c.attmoytour));
            let lastmax = 0;
            let espdeg = 0;
            let notMaxedOut = false;
            for (let i = niveau; i > 0; i--) {
                const pc = c.getTalent(info.nom, i);
                if (lastmax !== 0 && pc <= lastmax) continue;
                const des = Math.min(Math.floor(c.deg * 1.5), c.deg + 3 * i);
                const jet = 2 * (des + modD) + c.degbp + c.degbm;
                espdeg += (pc - lastmax) * jet;
                add(`Dégâts niv. ${i} (${pc - lastmax}%)`,
                    talentJet(des, c.degbp + c.degbm, modD, `${jet}/${jet + 2 * Math.floor(c.deg / 2)}`, 3));
                lastmax = pc;
                if (i < niveau) notMaxedOut = true;
            }
            if (notMaxedOut && lastmax) {
                const moy = Math.floor(10 * espdeg / lastmax) / 10;
                add('Dégâts moyens (si réussite)', `${moy}/${moy + 2 * Math.floor(c.deg / 2)}`);
            }
            break;
        }
        case 'Course':
            add('Déplacement gratuit', `${Math.floor(c.getTalent('Course') / 2)} % de chance`);
            break;
        case 'DE':
            add('Effet', "Permet d'économiser 1 PA par rapport au déplacement classique.");
            break;
        case 'Dressage':
            add('Effet', "Le dressage permet d'apprivoiser un Gowap redevenu sauvage, un Mouch'oo Sauvage "
                + 'ou un Gnu Sauvage. La portée est de une case.');
            break;
        case 'EM':
            add('Effet', "Réaliser la copie d'un sortilège après en avoir découvert la formule nécessite de réunir "
                + "les composants de cette formule, d'obtenir un parchemin vierge sur lequel écrire, et de récupérer "
                + "un champignon adéquat pour confectionner l'encre.");
            break;
        case 'Frenesie':
            add('Attaque', talentJet(c.att, c.attbp + c.attbm, 0, c.attmoy));
            add('Dégâts', talentJet(c.deg, c.degbp + c.degbm, 0, `${c.degmoy}/${c.degmoycrit}`, 3));
            break;
        case 'Golemo':
        case 'GolemCuir':
        case 'GolemMetal':
        case 'GolemMithril':
        case 'GolemPapier':
            add('Effet', "Animez votre golem en assemblant divers matériaux autour d'un cerveau minéral.");
            break;
        case 'Grattage':
            add('Effet', "Permet de confectionner un Parchemin Vierge à partir de composants et de Gigots de Gob'.");
            break;
        case 'HE':
            add('Effet', 'Fait fuir un monstre si tout se passe bien. Lui donne de gros bonus sinon...');
            break;
        case 'IdC':
            add('Portée horizontale', talentCases(Math.floor(c.vuetotale / 2)));
            add('Portée verticale', talentCases(Math.floor(c.vuetotale / 4)));
            break;
        case 'Insultes':
            add('Portée horizontale', talentCases(Math.min(c.vuetotale, 1)));
            break;
        case 'SInterposer': {
            const base = Math.floor(2 * (c.esq + c.reg) / 3);
            add('Jet de réflexe', talentJet(base, c.esqbp + c.esqbm, 0, 3.5 * base + (c.esqbp + c.esqbm)));
            break;
        }
        case 'LdP':
            add('Portée', `${2 + Math.floor(c.vuetotale / 5)} cases`);
            break;
        case 'Marquage':
            add('Effet', 'Marquage permet de rajouter un sobriquet à un monstre. Il faut bien choisir le nom à '
                + 'ajouter car celui-ci sera définitif. Il faut se trouver dans la même caverne que le monstre '
                + 'pour le marquer.');
            break;
        case 'Melange':
            add('Effet', "Permet de combiner deux potions pour en réaliser une nouvelle dont l'effet est la "
                + 'somme des effets des potions initiales.');
            break;
        case 'Pierre':
            add('Miner (portée horizontale, officieuse)', `${2 * c.vuetotale} cases`);
            add('Miner (portée verticale, officieuse)', `${2 * Math.ceil(c.vuetotale / 2)} cases`);
            add('Tailler', "Permet d'augmenter sensiblement la valeur marchande de certains minerais. "
                + "Mais cette opération délicate n'est pas sans risques...");
            break;
        case 'Necro':
            add('Effet', "La Nécromancie permet à partir des composants d'un monstre de faire « revivre » ce monstre.");
            break;
        case 'PG':
            add('Effet', "Grimez vos potrõlls et réveillez l'esprit guerrier qui sommeille en eux ! Un peu d'encre, "
                + "une Tête Réduite pour s'inspirer, et laissez parler votre créativité.");
            break;
        case 'Parer': {
            const base = Math.floor(c.att / 2);
            const parModA = c.atttour ? Math.floor(base * c.atttour / 100) : 0;
            const bm = Math.floor((c.attbp + c.attbm) / 2);
            add('Jet de parade', talentJet(base, bm, parModA, 3.5 * (base + parModA) + bm));
            add('Equivalent esquive', talentJet(base + c.esq, bm + c.esqbp + c.esqbm, parModA,
                3.5 * (base + parModA + c.esq) + bm + c.esqbp + c.esqbm));
            break;
        }
        case 'Pistage':
            add('Portée horizontale', `${2 * c.vuetotale} cases`);
            add('Portée verticale', `${2 * Math.ceil(c.vuetotale / 2)} cases`);
            break;
        case 'PuC':
            add('Effet', 'Planter un Champignon est une compétence qui vous permet de créer des colonies d\'une '
                + 'variété donnée de champignon à partir de quelques exemplaires préalablement enterrés.');
            break;
        case 'RA':
            add('Régénération', `${Math.floor(c.pvtotal / 15)} D3 → +${2 * Math.floor(c.pvtotal / 15)} PV`);
            break;
        case 'Reparation':
            add('Effet', 'Marre de ces arnaqueurs de forgerons ? Prenez quelques outils, et réparez vous-même '
                + 'votre matériel !');
            break;
        case 'Retraite':
            add('Effet', "Vous jugez la situation avec sagesse et estimez qu'il serait préférable de préparer un "
                + "repli stratégique pour déconcerter l'ennemi et lui foutre une bonne branlée... plus tard. "
                + 'MOUAHAHA ! Quelle intelligence démoniaque.');
            break;
        case 'RB': {
            let dAtt = c.att;
            let vAttBm = c.attbp + c.attbm;
            let dDeg = c.deg;
            let vDegBm = c.degbp + c.degbm;
            let rbModA = modA;
            let rbModD = modD;
            let attaque = 1;
            for (let iNiveau = 0; iNiveau <= niveau; iNiveau++) {
                for (let i = 0; i < (iNiveau === 0 ? 1 : iNiveau); i++, attaque++) {
                    const jetAtt = 3.5 * (dAtt + rbModA) + vAttBm;
                    const jetDeg = 2 * (dDeg + rbModD) + vDegBm;
                    add(`Attaque n°${attaque}`,
                        `Attaque : ${talentJet(dAtt, vAttBm, rbModA, jetAtt)} - Dégâts : `
                        + talentJet(dDeg, vDegBm, rbModD, `${jetDeg}/${jetDeg + 2 * Math.floor(dDeg / 2)}`, 3));
                }
                rbModA = c.atttour ? Math.floor((dAtt + c.atttourD) * c.atttour / 100) : 0;
                dDeg = Math.floor(0.75 * dDeg);
                rbModD = c.degtour ? Math.floor(dDeg * c.degtour / 100) : 0;
                vDegBm = Math.floor(0.75 * vDegBm);
            }
            break;
        }
        case 'Shamaner':
            add('Effet', 'Permet de contrecarrer certains effets des pouvoirs spéciaux des monstres en utilisant '
                + 'des champignons (de 1 à 3).');
            break;
        case 'AA':
            add('Portée horizontale', talentCases(Math.floor(c.vuetotale / 2)));
            add('Portée verticale', talentCases(Math.floor((c.vuetotale + 1) / 4)));
            break;
        case 'AE':
            rows.push(...talentDecumulRows('AE', 'Armure magique', c.reg));
            break;
        case 'AdA':
            rows.push(...talentAdRows(c, 'attaque', {
                attx1: c.att,
                'attx2/3': Math.floor(2 * c.att / 3),
                'attx1/2': Math.floor(c.att / 2),
                'degx2/3': Math.floor(2 * c.deg / 3),
                vuex1: c.vue,
            }));
            break;
        case 'AdE': {
            let buff = 0;
            for (let i = 1; i <= 6; i++) {
                buff += Math.floor(talentDecumul(i) * 20);
                const nbD = Math.floor(c.esq * buff / 100 + i);
                add(`${i === 1 ? '1re' : `${i}e`} AdE`,
                    `Esquive +${i} D6 +${buff}% (+${nbD} D6, soit +${Math.floor(nbD * 3.5)}`
                    + `${i === 1 ? ', hors fragilisation' : ''})`);
            }
            break;
        }
        case 'AdD':
            rows.push(...talentAdRows(c, 'degats', {
                'attx1/2': Math.floor(c.att / 2),
                degx1: c.deg,
                'degx1/2': Math.floor(c.deg / 2),
                'vuex1/2': Math.floor(c.vue / 2),
                regx1: c.reg,
            }));
            break;
        case 'BAM':
            add('RM', `+${c.rm}`);
            add('MM', `-${c.mm}`);
            break;
        case 'BuM':
            add('RM', `-${c.rm}`);
            add('MM', `+${c.mm}`);
            break;
        case 'Explo': {
            const des = Math.floor(1 + (c.deg + Math.floor(c.pvbase / 10)) / 2);
            add('Dégâts', `${des} D3 → ${2 * des} (${talentResiste(des)})`);
            break;
        }
        case 'FP':
            if (c.pvcourant <= 0) { add('Effet', "Dans votre état, vous n'affaiblirez personne..."); break; }
            add('Portée horizontale', talentCases(Math.min(1, c.vuetotale)));
            add('Dégâts physiques', `-${Math.ceil((Math.floor(c.pvcourant / 10) + c.deg - 5) / 4)}`
                + ` (-${Math.ceil((Math.floor(c.pvcourant / 10) + c.deg - 5) / 8)})`);
            add('Dégâts magiques', `-${Math.floor((Math.floor(c.pvcourant / 10) + c.deg - 4) / 4)}`
                + ` (-${Math.floor((Math.floor(c.pvcourant / 10) + c.deg - 2) / 8)})`);
            break;
        case 'FA':
            add('Vue, Attaque, Esquive', `-${1 + Math.floor(c.vue / 5)}`);
            break;
        case 'Glue':
            add('Portée', talentCases(1 + Math.floor(c.vuetotale / 3)));
            break;
        case 'GdS': {
            const gModA = c.atttour ? Math.floor(c.att * c.atttour / 100) : 0;
            add('Attaque', talentJet(c.att, c.attbm, gModA, 3.5 * (c.att + gModA) + c.attbm));
            const gModD = c.degtour ? Math.floor(Math.floor(c.deg / 2) * c.degtour / 100) : 0;
            const d1 = Math.floor(c.deg / 2) + gModD;
            const d2 = Math.floor(c.deg / 2) + Math.floor(c.deg / 4) + gModD;
            add('Dégâts', talentJet(Math.floor(c.deg / 2), c.degbm, gModD,
                `${2 * d1 + c.degbm}/${2 * d2 + c.degbm}`
                + ` (${talentResiste(d1, c.degbm)}/${talentResiste(d2, c.degbm)})`, 3));
            const venin = (type, effet, duree) => {
                const reduite = Math.max(Math.floor(duree / 2), 1);
                add(`Venin ${type}`, `${effet} D3 pendant ${duree} tour${duree > 1 ? 's' : ''} → `
                    + `${2 * effet} x ${duree} = ${2 * effet * duree} (${2 * effet} x ${reduite} = ${2 * effet * reduite})`);
            };
            let effet = 1 + Math.floor((Math.floor(c.pvbase / 10) + c.reg) / 3);
            venin('insidieux', effet, 2 + Math.floor(c.vue / 5));
            effet = Math.floor(1.5 * effet);
            venin('virulent', effet, 1 + Math.floor(c.vue / 10));
            break;
        }
        case 'Hypno':
            add('Esquive', `-${Math.floor(1.5 * c.esq)} Dés (-${Math.floor(c.esq / 3)} Dés)`);
            break;
        case 'IdT':
            add('Effet', "Permet de connaître les caractéristiques et effets précis d'un trésor.");
            break;
        case 'Invi':
            add('Effet', 'Un troll invisible est indétectable même quand on se trouve sur sa zone. '
                + "Toute action physique ou sortilège d'attaque fait disparaître l'invisibilité.");
            break;
        case 'Levitation':
            add('Effet', "Prendre un peu de hauteur permet parfois d'éviter les ennuis. "
                + 'Comme les pièges ou les trous par exemple...');
            break;
        case 'Projo': {
            const pModA = c.atttour ? Math.floor(c.vue * c.atttour / 100) : 0;
            add('Attaque', talentJet(c.vue, c.attbm, pModA, 3.5 * (c.vue + pModA) + c.attbm));
            const pModD = c.degtour ? Math.floor(Math.floor(c.vue / 2) * c.degtour / 100) : 0;
            const d1 = Math.floor(c.vue / 2) + pModD;
            const d2 = Math.floor(1.5 * Math.floor(c.vue / 2)) + pModD;
            add('Dégâts', talentJet(Math.floor(c.vue / 2), c.degbm, pModD,
                `${2 * d1 + c.degbm}/${2 * d2 + c.degbm}`
                + ` (${talentResiste(d1, c.degbm)}/${talentResiste(d2, c.degbm)}) (+ 1D3 par bonus de portée)`, 3));
            add('Portée', talentCases(talentPortee(c.vuetotale)));
            break;
        }
        case 'Proj':
            add('Si le jet de résistance est raté', 'La victime est déplacée et perd 1D6 d\'Esquive.');
            add('Si le jet de résistance est réussi', 'La victime ne bouge pas mais perd 1D6 d\'Esquive.');
            break;
        case 'Rafale': {
            const rModD = c.degtour ? Math.floor(c.deg * c.degtour / 100) : 0;
            add('Dégâts', talentJet(c.deg, c.degbm, rModD,
                `${2 * (c.deg + rModD) + c.degbm} (${talentResiste(c.deg + rModD, c.degbm)})`, 3));
            add('Malus', `régénération -${c.deg + rModD}`);
            break;
        }
        case 'Sacro': {
            if (c.pvcourant <= 0) { add('Effet', 'Qui voulez-vous donc soigner ? Vous êtes mort !'); break; }
            const perte = (sac) => ` (-${sac + 2 * (1 + Math.floor(sac / 5))} PV)`;
            let sac = Math.floor((c.pvcourant - 1) / 2);
            add('Portée horizontale', talentCases(Math.min(1, c.vuetotale)));
            add('Soin max', `${sac} PV${perte(sac)}`);
            const horsBlessure = c.dtbm + c.dtreserve + c.pdm + c.bmt + c.bmmouche;
            const dispo = c.pvcourant - c.pvtotal - Math.ceil(horsBlessure * c.pvtotal / 250);
            sac = Math.floor((dispo - 2) * 5 / 7);
            add('Soin max (min malus DLA)', sac > 0
                ? `${sac} PV${perte(sac)}`
                : 'Vous ne pouvez pas compenser de blessures dues à un sacrifice');
            break;
        }
        case 'Siphon': {
            const sModA = c.atttour ? Math.floor(c.att * c.atttour / 100) : 0;
            add('Attaque', talentJet(c.att, c.attbm, sModA, 3.5 * (c.att + sModA) + c.attbm));
            const sModD = c.degtour ? Math.floor(c.reg * c.degtour / 100) : 0;
            add('Dégâts', talentJet(c.reg, c.degbm, sModD,
                `${2 * (c.reg + sModD) + c.degbm}/${2 * (Math.floor(1.5 * c.reg) + sModD) + c.degbm}`
                + ` (${talentResiste(c.reg + sModD, c.degbm)}/${talentResiste(1.5 * c.reg + sModD, c.degbm)})`, 3));
            add('Nécrose', `attaque magique -${c.reg + sModD}`);
            break;
        }
        case 'Telek': {
            let vt = Math.floor(c.vuetotale / 2) + 2;
            const types = ["d'une Plum' ou Très Léger", 'Léger', 'Moyen', 'Lourd', "Très Lourd ou d'une Ton'"];
            for (const type of types) {
                add(`Trésor ${type}`, talentCases(vt));
                vt = Math.max(0, vt - 1);
            }
            break;
        }
        case 'TP': {
            const portee = talentPortee(c.pitotal / 5);
            const pmh = 20 + c.vue + portee;
            const pmv = 3 + Math.floor(portee / 3);
            add('Portée horizontale', `${pmh} cases`);
            add('Portée verticale', `${pmv} cases`);
            add('X compris entre', `${c.posX - pmh} et ${c.posX + pmh}`);
            add('Y compris entre', `${c.posY - pmh} et ${c.posY + pmh}`);
            add('N compris entre', `${c.posN - pmv} et ${Math.min(-1, c.posN + pmv)}`);
            break;
        }
        case 'Vampi': {
            const base = Math.floor(2 * c.deg / 3);
            const vModA = c.atttour ? Math.floor(base * c.atttour / 100) : 0;
            add('Attaque', talentJet(base, c.attbm, vModA, 3.5 * (base + vModA) + c.attbm));
            const vModD = c.degtour ? Math.floor(c.deg * c.degtour / 100) : 0;
            add('Dégâts', talentJet(c.deg, c.degbm, vModD,
                `${2 * (c.deg + vModD) + c.degbm}/${2 * (Math.floor(1.5 * c.deg) + vModD) + c.degbm}`
                + ` (${talentResiste(c.deg + vModD, c.degbm)}/${talentResiste(1.5 * c.deg + vModD, c.degbm)})`, 3));
            break;
        }
        case 'VA':
            rows.push(...talentDecumulRows('VA', 'Vue', Math.floor(c.vue / 2)));
            break;
        case 'VL':
            add('Effet', "En ciblant une zone située n'importe où dans le Monde Souterrain, votre Trõll peut voir "
                + "comme s'il s'y trouvait.");
            break;
        case 'VlC':
            add('Sur soi', `Portée horizontale : ${Math.min(5, talentPortee(c.vue))} cases`);
            add('À distance', `Portée horizontale : ${talentPortee(c.vuetotale)} cases`);
            break;
        case 'VT':
            add('Portée horizontale', talentCases(Math.min(1, c.vuetotale)));
            add('Vue', `-${Math.floor(c.vue / 3)}`);
            break;
        default:
            break;
    }
    return rows;
}

/** Two tables: total percentage in the title, effect rows under each talent. */
function profilRenderTalents(doc) {
    if (!doc.querySelector('#comp table#competences, #sort table#sortileges')) return;
    const c = talentContext(doc);
    for (const [container, table, titre] of [
        ['#comp', 'table#competences', 'Compétences'],
        ['#sort', 'table#sortileges', 'Sortilèges'],
    ]) {
        const node = doc.querySelector(`${container} ${table}`);
        if (!node) continue;
        let total = 0;
        for (const row of node.querySelectorAll('tbody>tr')) {
            const info = talentJson(row);
            const levels = info?.maitrise;
            // A single entry means the talent has no learnt level (e.g. an inactive Ogham).
            if (!Array.isArray(levels) || levels.length < 2) continue;
            total += Number(levels[levels.length - 1]) || 0;
            const code = PROFIL_TALENT_CODES[profilEpure(info.nom ?? '')];
            if (!code) continue;
            let cursor = row;
            for (const { label, text } of profilTalentRows(code, info, c)) {
                cursor = profilDetailRow(cursor, label, text);
            }
        }
        const heading = doc.querySelector(`${container} .mh_tdtitre`);
        if (heading) heading.textContent = heading.textContent.replace(titre, `${titre} (Total : ${total}%)`);

        // FooTable creates a row's detail row on demand. When it appears after our
        // siblings, move them inside so mobile breakpoints keep them visible.
        const tbody = node.querySelector('tbody');
        if (tbody) new MutationObserver((records) => {
            for (const { addedNodes } of records) {
                for (const added of addedNodes) {
                    if (added.nodeType !== 1 || !added.matches('tr.footable-detail-row')) continue;
                    const details = added.querySelector('table.footable-details > tbody');
                    if (!details) continue;
                    while (added.nextElementSibling?.matches('tr.detail')) details.append(added.nextElementSibling);
                }
            }
        }).observe(tbody, { childList: true });
    }
}
/** *****************************************************************************
 *  Vue: extract the MH view tables into one plain snapshot per troll
 *  (`v2.<troll>.vue`) so other pages can use view data. No rendering yet:
 *  CDM, tactical, SCIZ and the rest build on this model.
 *******************************************************************************/

const VUE_TYPES = ['monstres', 'trolls', 'tresors', 'champignons', 'lieux', 'cenotaphes'];
const VUE_SNAPSHOT_KEY = 'vue';
const VUE_SOURCE_SCIZ = 'sciz';
const VUE_SOURCE_CDM = 'mz:cdm';
const VUE_LIFEBAR_STYLE_ID = 'mz-vue-lifebar-style';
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
        row = { id, type, base: base ?? {}, enrich: {}, detail: {} };
        model.set(key, row);
    }
    if (!row.enrich) row.enrich = {};
    if (!row.detail) row.detail = {};
    return row;
}

/** MH SQL dates are local time, like v1's SQLDateToObject; ISO offsets are honored. */
function vueTimestamp(value) {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value !== 'string' || value === '') return undefined;
    const sql = value.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})$/);
    if (sql) {
        const [, year, month, day, hours, minutes, seconds] = sql;
        const time = new Date(
            Number(year), Number(month) - 1, Number(day),
            Number(hours), Number(minutes), Number(seconds),
        ).getTime();
        return Number.isNaN(time) ? undefined : time;
    }
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? undefined : parsed;
}

/** A newer source wins; equal timestamps prefer SCIZ, otherwise keep the first writer. */
function vueEnrichWins(next, current) {
    if (!current) return true;
    if (next.updatedAt !== undefined || current.updatedAt !== undefined) {
        if (next.updatedAt === undefined) return false;
        if (current.updatedAt === undefined) return true;
        if (next.updatedAt !== current.updatedAt) return next.updatedAt > current.updatedAt;
    }
    return next.source === VUE_SOURCE_SCIZ && current.source !== VUE_SOURCE_SCIZ;
}

/** Resolve enrichment fields on write into canonical `{ value, updatedAt, source }` cells. */
function vueMergeEnrich(row, { source, updatedAt, values }) {
    if (!row.enrich) row.enrich = {};
    const at = vueTimestamp(updatedAt);
    for (const [key, value] of Object.entries(values ?? {})) {
        if (value === undefined || value === null) continue;
        const current = row.enrich[key];
        if (!vueEnrichWins({ source, updatedAt: at }, current)) continue;
        row.enrich[key] = { value, updatedAt: at, source };
    }
}

function vueEnrichValue(row, key) {
    return row.enrich?.[key]?.value;
}

/** Keep raw source payloads out of `enrich`; they are looked up by detail key. */
function vueSetDetail(row, source, payload) {
    if (!row.detail) row.detail = {};
    if (payload === undefined || payload === null) delete row.detail[source];
    else row.detail[source] = payload;
}

/** In-memory row model: MH's plain values, resolved enrich fields, and raw source details. */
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

/** Map an MZ CdM fiche to canonical French enrichment fields. */
function vueCdmValeurs(fiche) {
    const flag = (value) => (value === undefined || value === null ? undefined : Boolean(value));
    const cdm = fiche ?? {};
    return {
        niveau: cdm.niv,
        famille: cdm.fam,
        pouvoir: cdm.pouv,
        porteePouvoir: cdm.portpouv,
        pv: cdm.pv,
        attaque: cdm.att,
        esquive: cdm.esq,
        degats: cdm.deg,
        regeneration: cdm.reg,
        armurePhysique: cdm.armP,
        armureMagique: cdm.armM,
        armure: cdm.arm,
        mm: cdm.MM,
        rm: cdm.RM,
        vue: cdm.vue,
        duree: cdm.duree,
        blessure: cdm.bless,
        attaquesParTour: cdm.nb_att,
        attaqueMagique: flag(cdm.attm),
        attaqueDistance: flag(cdm.attd),
        vitesse: cdm.vit,
        equipement: cdm.charg,
        sangFroid: cdm.sangf,
        bonusMalus: cdm.bm,
        levite: flag(cdm.vole),
        voitCache: flag(cdm.vlc),
        generationPhoenix: cdm.gen,
    };
}

/** Raw CDM values with resolved canonical cells overriding them when present. */
function vueCdmResolved(cdm, row) {
    const values = vueCdmValeurs(cdm);
    if (!row?.enrich) return values;
    for (const key of Object.keys(values)) {
        if (row.enrich[key]) values[key] = row.enrich[key].value;
    }
    return values;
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
function vueBlessureText(values, cdm) {
    if (values.blessure === undefined || values.blessure === null) return undefined;
    let text = `${values.blessure}%`;
    if (values.blessure > 0 && values.pv?.min && values.pv?.max) {
        const rest = vuePvsRestants(values.pv, values.blessure);
        text += ` (${rest.min}-${rest.max})`;
    }
    if (cdm.timegmt) text += ` le ${new Date(cdm.timegmt * 1000).toLocaleString('fr-FR')}`;
    return text;
}

/** Level cell plus estimated PX kill gain when the profile level is known. */
function vueNiveauText(niveau) {
    const level = vueMinMax(niveau);
    if (!level) return undefined;
    let trollNiveau;
    try { trollNiveau = app.storage.troll.get('profil')?.niveau; } catch { /* troll unknown */ }
    if (trollNiveau === undefined) return `${level} → ? (visitez le profil privé)`;
    const px = {
        min: vueKillPx(niveau?.min, trollNiveau),
        max: vueKillPx(niveau?.max, trollNiveau),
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
function tactiqueAttaques(cdm, values, caracs, talents, nom, dist) {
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

        if (values.esquive) {
            if (values.esquive.min != null && values.esquive.max != null) {
                esqM = Math.ceil((values.esquive.min + values.esquive.max) / 2);
            } else if (values.esquive.max != null) {
                esqM = values.esquive.max;
                modEsq = '<';
                modArm = '<';
                modMag = '<';
            }
        }
        if (values.attaque) {
            if (values.attaque.min != null && values.attaque.max != null) {
                attM = Math.ceil((values.attaque.min + values.attaque.max) / 2);
            } else if (values.attaque.max != null) {
                attM = values.attaque.max;
            }
        }
        if (values.armureMagique) {
            if (values.armureMagique.min != null && values.armureMagique.max != null) {
                armMMag = Math.ceil((values.armureMagique.min + values.armureMagique.max) / 2);
            } else if (values.armureMagique.max != null) {
                armMMag = values.armureMagique.max;
                modArm = '<';
            }
            if (values.armurePhysique) {
                if (values.armurePhysique.min != null && values.armurePhysique.max != null) {
                    armMPhy = Math.ceil((values.armurePhysique.min + values.armurePhysique.max) / 2);
                } else if (values.armurePhysique.max != null) {
                    armMPhy = values.armurePhysique.max;
                    modArm = '<';
                }
                armMTot = armMMag + armMPhy;
            } else {
                armMTot = armMMag;
            }
        } else if (values.armure) {
            if (values.armure.min != null && values.armure.max != null) {
                armMTot = Math.ceil((values.armure.min + values.armure.max) / 2);
                armMMag = armMTot; // worst case
            } else if (values.armure.max != null) {
                armMTot = values.armure.max;
                armMMag = armMTot;
                modArm = '<';
            }
        }
        if (values.degats) {
            if (values.degats.min != null && values.degats.max != null) {
                degM = Math.ceil((values.degats.min + values.degats.max) / 2);
            } else if (values.degats.max != null) {
                degM = values.degats.max;
            }
        }
        if (values.rm) {
            if (values.rm.min != null && values.rm.max != null) {
                const rmM = Math.ceil((values.rm.min + values.rm.max) / 2);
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
function vueTactiqueNodes(cdm, row, values = vueCdmResolved(cdm, row)) {
    const profile = tactiqueProfile();
    if (!profile) return [];
    const nom = row?.base?.nom ?? '';
    const dist = row ? scizDistance(row.base)?.dist : undefined;
    const attacks = tactiqueAttaques(cdm, values, profile.caracs, profile.talents, nom, dist);
    if (!attacks || attacks.length === 0) return [];
    return [vueTactiqueTable(attacks)];
}

function vueMonsterPopupBody(cdm, row) {
    const values = vueCdmResolved(cdm, row);
    const rows = [
        vueCdmRow('Niveau', vueNiveauText(values.niveau)),
        vueCdmRow('Famille', values.famille),
        vueCdmRow('Blessure', vueBlessureText(values, cdm)),
        vueCdmMinMax('Points de Vie', values.pv, 'PV'),
        vueCdmMinMax('Attaque', values.attaque, 'D6'),
        vueCdmMinMax('Esquive', values.esquive, 'D6'),
        vueCdmMinMax('Dégâts', values.degats, 'D3'),
        vueCdmMinMax('Régénération', values.regeneration, 'D3'),
        vueCdmMinMax('Armure physique', values.armurePhysique),
        vueCdmMinMax('Armure magique', values.armureMagique),
        vueMinMaxPresent(values.armurePhysique) || vueMinMaxPresent(values.armureMagique) ? null : vueCdmMinMax('Armure totale', values.armure),
        vueCdmMinMax('Vue', values.vue, 'Case(s)'),
        vueCdmMinMax('MM', values.mm),
        vueCdmMinMax('RM', values.rm),
        vueCdmMinMax('Durée du tour', values.duree, 'heures'),
        vueCdmRow('Pouvoir', values.pouvoir, vuePouvoirNodes),
    ].filter(Boolean);
    if (rows.length === 0) return [app.ui.el('div', { text: 'Aucune donnée de CdM.', style: { padding: '6px' } })];
    const nodes = [
        app.ui.el('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: 'smaller', lineHeight: '0.8' } }, rows),
    ];
    const tactique = vueTactiqueNodes(cdm, row, values);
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
    const cdm = row.detail?.[VUE_SOURCE_CDM];
    if (!cdm) return;
    vueShowPopup(key, `CdM de ${row.base.nom} (N° ${row.id})`, vueMonsterPopupBody(cdm, row));
}

function vueLifebarStyle() {
    if (document.getElementById(VUE_LIFEBAR_STYLE_ID)) return;
    document.head.append(app.ui.el('link', {
        attr: {
            id: VUE_LIFEBAR_STYLE_ID,
            rel: 'stylesheet',
            href: '/mountyhall/libs/lifebar.css',
        },
    }));
}

function vueTrollLifebar(pv, pvMax) {
    const hasPv = pv !== null && pv !== undefined && pvMax !== null && pvMax !== undefined;
    const percent = hasPv && pvMax > 0 ? Math.min(100, Math.floor(pv / pvMax * 100)) : -1;
    const lifeClass = percent === -1 ? 'barre-vie' : percent > 66 ? 'barre-vie full-vie' : percent > 33 ? 'barre-vie vie' : 'barre-vie vie-critique';
    return app.ui.el('div', {
        style: {
            display: 'inline-block',
            verticalAlign: 'middle',
            width: '60px',
            maxWidth: '60px',
        },
    }, [
        app.ui.el('div', {
            class: 'barre',
            style: { height: '5px' },
            attr: percent === -1 ? {} : { title: `${percent}%` },
        }, [
            app.ui.el('div', {
                class: lifeClass,
                style: { width: `${percent === -1 ? 0 : percent}%` },
            }),
        ]),
        app.ui.el('div'),
    ]);
}

/** DLA displayed as dd/mm hh:mm; SQL dates are local time, ISO offsets are honored. */
function vueDlaText(value) {
    if (value === undefined || value === null || value === '') return undefined;
    const sql = String(value).match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    if (sql) return `${sql[3]}/${sql[2]} ${sql[4]}:${sql[5]}`;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const pad = (number) => String(number).padStart(2, '0');
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function vueTrollInlineNodes(row) {
    const pv = vueEnrichValue(row, 'pv');
    const pvMax = vueEnrichValue(row, 'pvMax');
    const dla = vueDlaText(vueEnrichValue(row, 'dla'));
    const pa = vueEnrichValue(row, 'pa');
    const hiddenLabels = [
        vueEnrichValue(row, 'invisible') && 'Invisible',
        vueEnrichValue(row, 'camoufle') && 'Camouflé',
    ].filter(Boolean);
    const baseStyle = { display: 'inline-block', verticalAlign: 'middle', whiteSpace: 'nowrap' };
    const blockStyle = {
        ...baseStyle,
        paddingLeft: '10px',
        marginLeft: '10px',
        borderLeft: '1px solid black',
    };
    const chunks = [];
    const addChunk = (children, attr) => {
        const style = chunks.length === 0 ? baseStyle : blockStyle;
        chunks.push(app.ui.el('span', { style, attr }, children));
    };
    if (pv !== null && pv !== undefined && pvMax !== null && pvMax !== undefined) {
        addChunk([
            vueTrollLifebar(pv, pvMax),
            ` ${pv}/${pvMax}`,
        ]);
    }
    if (dla !== undefined) {
        const icon = app.ui.icon('clock-play', { size: 16, title: 'DLA' });
        if (icon) icon.style.verticalAlign = 'middle';
        addChunk([icon, ` ${dla}`]);
    }
    if (pa !== null && pa !== undefined) {
        const count = Number(pa);
        const icon = Number.isInteger(count) && count >= 0 && count <= 6
            ? app.ui.icon(`circle-number-${count}`, { size: 18, title: `${pa} PA` })
            : undefined;
        if (icon) icon.style.verticalAlign = 'middle';
        addChunk([icon ?? `${pa} PA`], icon ? undefined : { title: `${pa} PA` });
    }
    if (hiddenLabels.length > 0) {
        const icon = app.ui.icon('eye-dotted', { size: 18, title: hiddenLabels.join(', ') });
        if (icon) icon.style.verticalAlign = 'middle';
        addChunk([icon], icon ? undefined : { title: hiddenLabels.join(', ') });
    }
    if (chunks.length === 0) return [];
    return [app.ui.el('span', {
        class: 'mz-vue-troll-inline',
        style: {
            display: 'inline-block',
            verticalAlign: 'middle',
            marginLeft: '4px',
            maxWidth: '100%',
            fontSize: app.ui.isDesktop ? 'inherit' : 'smaller',
        },
    }, chunks)];
}

/** Append or refresh canonical troll info in the name cell; independent of the data source. */
function vueRenderTrolls(model) {
    for (const row of model.values()) {
        if (row.type !== 'trolls' || !row.tr) continue;
        const table = row.tr.closest?.('table') ?? document.getElementById(`VUE_${row.type}`);
        const columns = table ? vueColumns(table) : undefined;
        const cell = columns?.nom === undefined ? undefined : row.tr.cells[columns.nom];
        if (!cell) continue;
        const existing = [...cell.children].find((node) => node.classList?.contains('mz-vue-troll-inline'));
        if (existing) existing.remove();
        const nodes = vueTrollInlineNodes(row);
        if (nodes.length === 0) continue;
        vueLifebarStyle();
        cell.append(...nodes);
    }
}

function vueRenderMonsterLevel(row) {
    const td = vueMonsterLevelCell(row);
    if (!td) return;
    const cdm = row.detail?.[VUE_SOURCE_CDM];
    td.textContent = '';
    td.title = '';
    td.style.color = '';
    td.style.cursor = '';
    td.onclick = null;
    if (!cdm) return;

    const niveau = vueEnrichValue(row, 'niveau') ?? cdm.niv;
    if (niveau?.max === -1 && cdm.Mode !== 'cdm') {
        td.textContent = 'Var.';
        td.title = "Ce monstre est variable : pas d'information sans CdM.";
        return;
    }
    td.textContent = vueMinMax(niveau) || '?';
    if (niveau && niveau.min !== undefined && niveau.max !== undefined && niveau.min > niveau.max) td.style.color = 'red';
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
    const total = pvMax === null || pvMax === undefined ? '?' : pvMax;
    const blockStyle = {
        display: 'inline-block',
        paddingLeft: '10px',
        marginLeft: '10px',
        borderLeft: '1px solid black',
        whiteSpace: 'pre-wrap',
    };
    const nodes = [
        vueTrollLifebar(pv, pvMax),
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
    vueLifebarStyle();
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
        if (!row.tr) continue;
        const table = scizRowTable(row);
        if (!table) continue;
        if (row.type === 'trolls') {
            const columns = vueColumns(table);
            const nom = columns?.nom === undefined ? undefined : row.tr.cells[columns.nom];
            const nodes = vueTrollInlineNodes(row);
            if (nom && nodes.length > 0) {
                scizCaptureCell(nom);
                inline.push({ cell: nom, append: true, render: () => nodes });
                tables.add(table);
                vueLifebarStyle();
            }
        }
        if (!row.detail?.[VUE_SOURCE_SCIZ]) continue;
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
                if (entry.append) {
                    entry.cell.append(...nodes);
                    continue;
                }
                const hasText = entry.cell.textContent.trim() !== '';
                entry.cell.append(app.ui.el('span', {
                    style: { fontSize: 'smaller' },
                }, [hasText ? ' · ' : '', ...nodes]));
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

// app.register({
//     id: 'sciz',
//     group: 'SCIZ',
//     handlers: [{
//         id: 'sciz/events',
//         match: (page) => page.is('View/PJView_Events')
//             || page.is('MH_Play/Play_news')
//             || page.is('MH_Play/Play_evenement')
//             || page.is('View/MonsterView'),
//         phase: PHASE.fetch,
//         order: 10,
//         guards: ['troll'],
//         run: scizEvents,
//     }, {
//         id: 'sciz/vue',
//         match: (page) => page.is('MH_Play/Play_vue'),
//         phase: PHASE.fetch,
//         order: 10,
//         guards: ['troll'],
//         async run(ctx) {
//             const jwt = app.options.get('sciz', 'jwt');
//             if (!jwt) {
//                 ctx.log.debug('SCIZ : jeton absent, données non demandées');
//                 return;
//             }
//             if (!ctx.state.vueReady) return;
//             const model = await ctx.state.vueReady;

//             const enabled = (key) => app.options.get('sciz', key);
//             const tasks = [
//                 enabled('trolls') && ['trolls', () => scizTrolls(model, jwt, ctx.numTroll, enabled('self'))],
//                 enabled('bestiaire') && ['bestiaire', () => scizBestiaire(model, jwt)],
//                 enabled('treasures') && ['trésors', () => scizTreasures(model, jwt)],
//                 enabled('mushrooms') && ['champignons', () => scizMushrooms(model, jwt)],
//                 enabled('traps') && ['pièges', () => scizTraps(model, jwt)],
//                 enabled('portals') && ['portails', () => scizPortals(model, jwt)],
//             ].filter(Boolean);
//             const results = await Promise.allSettled(tasks.map(([, task]) => task(model, jwt)));
//             results.forEach((result, index) => {
//                 if (result.status === 'rejected') {
//                     ctx.log.warn(`SCIZ : ${tasks[index][0]} en échec`, result.reason);
//                 }
//             });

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
/** *****************************************************************************
 *  Bricol'Troll: fetch the configured tactical systems' troll data into the
 *  shared view row model and render the inline troll info from canonical fields.
 *******************************************************************************/

const BRICOL_URL = location.protocol === 'https:' ? 'https://it.mh.raistlin.fr/' : 'http://trolls.ratibus.net/';

/** Configured sources with the fields required for a request, in option order. */
function bricolSources() {
    const sources = app.options.get('bricol', 'sources');
    if (!Array.isArray(sources)) return [];
    return sources
        .filter((source) => typeof source?.system === 'string' && source.system.trim() !== ''
            && typeof source.login === 'string' && source.login !== ''
            && typeof source.password === 'string' && source.password !== '')
        .map((source) => ({ ...source, system: source.system.trim() }));
}

function bricolUrl(source) {
    const system = encodeURIComponent(source.system);
    const login = encodeURIComponent(source.login);
    const password = encodeURIComponent(source.password);
    return `${BRICOL_URL}${system}/mz_json.php?login=${login}&password=${password}`;
}

async function bricolFetch(source) {
    const data = await app.http.getJson(bricolUrl(source));
    if (data?.error) return { source, error: String(data.error) };
    const trolls = data?.data?.trolls;
    if (!trolls || typeof trolls !== 'object') {
        return { source, error: 'réponse sans données de trolls' };
    }
    return { source, trolls };
}

function bricolInt(value) {
    const parsed = Number.parseInt(value, 10);
    return Number.isNaN(parsed) ? undefined : parsed;
}

/** Base row for a troll only Bricol'Troll knows (off-view troll). */
function bricolBase(infos) {
    return {
        nom: infos.nom ?? '',
        x: bricolInt(infos.x),
        y: bricolInt(infos.y),
        n: bricolInt(infos.n),
        guilde: infos.guilde ?? '',
        niveau: bricolInt(infos.niveau),
        race: infos.race ?? '',
    };
}

/** Store one source's payload and merge its canonical fields by timestamp. */
function bricolApplyRow(row, infos, source) {
    const sourceKey = `bt:${source.system}`;
    vueSetDetail(row, sourceKey, infos);
    vueMergeEnrich(row, {
        source: sourceKey,
        updatedAt: infos.updated_at,
        values: {
            pv: infos.pv,
            pvMax: infos.pv_max,
            pa: infos.pa,
            dla: infos.dla,
            camoufle: infos.camoufle === undefined ? undefined : Boolean(infos.camoufle),
            invisible: infos.invisible === undefined ? undefined : Boolean(infos.invisible),
        },
    });
}

function bricolApply(model, results) {
    let matched = 0;
    let added = 0;
    for (const { source, trolls } of results) {
        for (const [key, infos] of Object.entries(trolls)) {
            if (!infos || typeof infos !== 'object') continue;
            const id = bricolInt(infos.id ?? key);
            if (id === undefined) continue;
            let row = model.get(`trolls:${id}`);
            if (!row) {
                if (!source.showOffView) continue;
                row = vueUpsert(model, 'trolls', id, bricolBase(infos));
                added++;
            }
            matched++;
            bricolApplyRow(row, infos, source);
        }
    }
    return { matched, added };
}

async function bricolView(ctx) {
    const sources = bricolSources();
    if (sources.length === 0) {
        ctx.log.debug("Bricol'Troll : aucune source configurée");
        return;
    }
    if (!ctx.state.vueReady) return;
    const model = await ctx.state.vueReady;

    const settled = await Promise.allSettled(sources.map((source) => bricolFetch(source)));
    const results = [];
    settled.forEach((result, index) => {
        const source = sources[index];
        if (result.status === 'rejected') {
            ctx.log.warn(`Bricol'Troll (${source.system}) en échec`, result.reason);
            return;
        }
        if (result.value.error) {
            ctx.log.warn(`Bricol'Troll (${source.system}) : ${result.value.error}`);
            return;
        }
        results.push(result.value);
    });

    const { matched, added } = bricolApply(model, results);
    vueRenderTrolls(model);
    ctx.log.info(`Bricol'Troll : ${results.length}/${sources.length} source(s), `
        + `${matched} info(s) troll, ${added} troll(s) hors vue ajouté(s)`);
    vueExpose(model);
}

app.register({
    id: 'bricol',
    group: 'tactique',
    options: {
        sources: {
            type: 'records',
            label: "Systèmes tactiques Bricol'Troll",
            default: [],
            scope: 'troll',
            fields: {
                system: {
                    type: 'text',
                    label: 'Nom du système',
                },
                login: {
                    type: 'text',
                    label: 'Login du compte',
                },
                password: {
                    type: 'password',
                    label: 'Mot de passe du compte',
                    // v1-compatible MD5, like the other Bricol'Troll / v1 credentials.
                    hash: 'md5',
                },
                showOffView: {
                    type: 'bool',
                    label: 'Afficher les Trõlls hors vue',
                    default: false,
                },
            },
        },
    },
    handlers: [{
        id: 'bricol/vue',
        match: (page) => page.is('MH_Play/Play_vue'),
        phase: PHASE.fetch,
        order: 20,
        guards: ['troll'],
        run: bricolView,
    }],
});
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
/** *****************************************************************************
 *  Bonus/malus: cumulative per-turn summary with decumulation on Play_BM,
 *  plus fatigue BM refresh at TurnStart for the profile/Kastar mode.
 *******************************************************************************/

const BM_FATIGUE_KEY = 'bm.fatigue';
const BM_DETAIL_KEY = 'bm.detail';
const BM_HIDE_LIST_KEY = 'bm.hide_list';
const BM_CARAC_ORDER = Object.freeze([
    'ATT', 'ESQ', 'DEG', 'REG', 'Vue', 'TOUR', 'PV', 'Armure', 'RM', 'MM',
    'Concentration', 'Fatigue', "Dés d'attaque", 'Dés de dégâts',
]);

function bmAff(value) {
    return value >= 0 ? `+${value}` : `${value}`;
}

/** v1 `decumul`: repeated effects lose value by count, but keep at least ±1. */
function bmDecumul(base, count) {
    let reduced;
    if (!count || count < 2) reduced = base;
    else if (count === 2) reduced = Math.trunc(0.67 * base);
    else if (count === 3) reduced = Math.trunc(0.40 * base);
    else if (count === 4) reduced = Math.trunc(0.25 * base);
    else if (count === 5) reduced = Math.trunc(0.15 * base);
    else reduced = Math.trunc(0.1 * base);
    return base < 0 ? Math.min(-1, reduced) : Math.max(1, reduced);
}

/** Known caracs first in v1's display order, unknown ones after them. */
function bmCompareCaracs(a, b) {
    const rank = (carac) => {
        const index = BM_CARAC_ORDER.indexOf(carac);
        return index === -1 ? BM_CARAC_ORDER.length : index;
    };
    return rank(a) - rank(b);
}

/** Parse "CARAC : -6" or "DEG : +0\-5"; the value after a backslash wins. */
function bmEffectValue(part) {
    const match = part.match(/(-?\d+)(\\([+-]?\d+))?/);
    if (!match) return undefined;
    return Number(match[2] === undefined ? match[1] : match[3]);
}

/** Normalise parsed rows into v1's effect shape, including duration grouping. */
function bmEffects(listEffets) {
    const effects = [];
    const durees = new Set();
    for (const source of listEffets) {
        const duree = source.duree == null ? 1 : Number(source.duree);
        let nom = `${source.nom ?? ''}${source.phymag ?? ''}`;
        // Amnesia is a capacity but must not be decumulated.
        if (nom.includes('Amnésie')) nom = 'pasdedecumul';

        const effect = { duree, nom, type: undefined, caracs: {} };
        for (const part of source.effets ?? []) {
            const colon = part.indexOf(':');
            if (colon === -1) continue;
            const carac = part.substring(0, colon).trim();
            if (!carac) continue;
            if (carac === 'ATT' || carac === 'DEG' || carac === 'Armure') {
                effect.type = source.phymag;
            }
            const value = bmEffectValue(part);
            if (value === undefined) continue;
            effect.caracs[carac] = value;
            durees.add(duree);
        }
        effects.push(effect);
    }
    return { effects, durees: [...durees].sort((a, b) => b - a) };
}

/** Compute each duration's detail/summary rows and the fatigue BM string. */
function bmAnalyze(listEffets) {
    const { effects, durees } = bmEffects(listEffets);
    const rows = [];
    let fatigue = '';

    for (const tour of durees) {
        const effectsThisTurn = {};
        const decumuls = {};
        for (const effect of effects) {
            if (effect.duree < tour) continue;
            const nom = effect.nom;
            if (nom !== 'pasdedecumul') {
                decumuls[nom] = (decumuls[nom] ?? 0) + 1;
            }
            for (const [carac, value] of Object.entries(effect.caracs)) {
                if (carac === 'ATT' || carac === 'DEG' || carac === 'Armure') {
                    if (!effectsThisTurn[carac]) effectsThisTurn[carac] = { Physique: 0, Magique: 0 };
                    const bm = nom === 'pasdedecumul' ? value : bmDecumul(value, decumuls[nom]);
                    const type = effect.type;
                    effectsThisTurn[carac][type] = (effectsThisTurn[carac][type] ?? 0) + bm;
                } else {
                    if (!effectsThisTurn[carac]) effectsThisTurn[carac] = 0;
                    let bm;
                    if (nom === 'pasdedecumul' || carac === 'Fatigue') {
                        bm = value;
                    } else if (carac === 'TOUR') {
                        // MH durations are stored in half-minutes.
                        bm = bmDecumul(2 * value, decumuls[nom]) / 2;
                    } else {
                        bm = bmDecumul(value, decumuls[nom]);
                    }
                    effectsThisTurn[carac] += bm;
                }
            }
        }

        let detail = '';
        let summary = '';
        for (const carac of Object.keys(effectsThisTurn).sort(bmCompareCaracs)) {
            let text = '';
            switch (carac) {
                case 'ATT':
                case 'DEG':
                case 'Armure': {
                    const phy = effectsThisTurn[carac].Physique;
                    const mag = effectsThisTurn[carac].Magique;
                    if (phy || mag) detail += ` | ${carac} : ${bmAff(phy)}\\${bmAff(mag)}`;
                    if (phy + mag) summary += ` | ${carac} : ${bmAff(phy + mag)}`;
                    break;
                }
                case 'TOUR':
                    text = effectsThisTurn[carac] ? ` | TOUR : ${bmAff(effectsThisTurn[carac])} min` : '';
                    break;
                case 'Fatigue':
                    fatigue += `${tour}-${effectsThisTurn[carac]};`;
                    // fall through: fatigue is part of the displayed summary too
                case 'PV':
                case 'PVMax':
                case 'ESQ':
                case 'REG':
                case 'Vue':
                case 'VUE':
                case 'Voir le Caché':
                    text = effectsThisTurn[carac] ? ` | ${carac} : ${bmAff(effectsThisTurn[carac])}` : '';
                    break;
                default:
                    text = effectsThisTurn[carac] ? ` | ${carac} : ${bmAff(effectsThisTurn[carac])} %` : '';
            }
            if (text) {
                detail += text;
                summary += text;
            }
        }
        if (!detail) continue;
        rows.push({
            tour,
            detail: detail.substring(3),
            summary: summary ? summary.substring(3) : 'Aucun effet',
            label: tour > 1 ? `${tour} Tours` : `${tour} Tour`,
        });
    }
    return { rows, fatigue };
}

function bmSaveFatigue(fatigue) {
    if (fatigue) app.storage.troll.set(BM_FATIGUE_KEY, fatigue);
    else app.storage.troll.remove(BM_FATIGUE_KEY);
}

/** v1 `MZ_traiteMalus`: parse the `#bmm` table body for `bmAnalyze`. */
function bmParseRow(tr) {
    if (!tr.cells || tr.cells.length < 5) return undefined;
    const duree = (tr.cells[4].textContent ?? '').match(/\d+/);
    return {
        nom: (tr.cells[0].textContent ?? '').trim(),
        effets: (tr.cells[1].textContent ?? '').split(' | '),
        phymag: (tr.cells[3].textContent ?? '').trim(),
        duree: duree ? Number(duree[0]) : undefined,
    };
}

function bmHelpRow(tfoot) {
    for (const tr of tfoot.rows ?? []) {
        for (const td of tr.cells ?? []) {
            for (const node of td.childNodes ?? []) {
                if (node.nodeType === 3 && node.nodeValue.includes('décumul')) return tr;
            }
        }
    }
    return undefined;
}

/** Re-read `childNodes[2]` per row to keep v1's reversed, earliest-fade-first order. */
function bmInsertFooterRow(tfoot, tr) {
    const before = tfoot.childNodes[2];
    if (before) tfoot.insertBefore(tr, before);
    else tfoot.append(tr);
}

function bmRenderRows(table, rows, detailVisible) {
    const tfoot = table.tFoot ?? document.getElementsByTagName('tfoot')[0];
    if (!tfoot) return { tfoot: undefined, detailRows: [], summaryRows: [] };

    const thead = table.tHead ?? document.getElementsByTagName('thead')[0];
    const hiddenHeaders = [...(thead?.querySelectorAll?.('th') ?? [])]
        .filter((th) => th.style?.display === 'none').length;
    const colSpan = 4 - hiddenHeaders;
    const detailRows = [];
    const summaryRows = [];

    for (const row of rows) {
        const detail = app.ui.el('tr', {
            class: 'mh_tdpage BilanDetail',
            style: detailVisible ? undefined : { display: 'none' },
        });
        const detailTd = app.ui.el('td', { text: row.detail });
        detailTd.colSpan = colSpan;
        detail.append(detailTd, app.ui.el('td', { text: row.label, style: { textAlign: 'right' } }));
        bmInsertFooterRow(tfoot, detail);
        detailRows.push(detail);

        const summary = app.ui.el('tr', {
            class: 'mh_tdpage BilanSomme',
            style: detailVisible ? { display: 'none' } : undefined,
        });
        const summaryTd = app.ui.el('td', { text: row.summary });
        summaryTd.colSpan = colSpan;
        summary.append(summaryTd, app.ui.el('td', { text: row.label, style: { textAlign: 'right' } }));
        bmInsertFooterRow(tfoot, summary);
        summaryRows.push(summary);
    }
    return { tfoot, detailRows, summaryRows };
}

function bmWireList(table, tbody, tfoot, store) {
    const thead = table.tHead ?? document.getElementsByTagName('thead')[0];
    const rows = [...tbody.rows];
    const helpRow = tfoot ? bmHelpRow(tfoot) : undefined;
    if (helpRow) helpRow.id = 'trhelp';

    let hidden = store.get(BM_HIDE_LIST_KEY) === true;
    const apply = (next, persist) => {
        hidden = next;
        for (const tr of rows) tr.style.display = hidden ? 'none' : '';
        if (thead) thead.style.display = hidden ? 'none' : '';
        if (helpRow) helpRow.style.display = hidden ? 'none' : '';
        if (persist) store.set(BM_HIDE_LIST_KEY, hidden);
    };

    const title = document.getElementById('MHTitreH2');
    if (title) {
        title.style.cursor = 'pointer';
        title.addEventListener('click', () => apply(!hidden, true));
    }
    apply(hidden, false);
}

function runBmPage(ctx) {
    const table = document.getElementById('bmm');
    const tbody = table?.tBodies?.[0];
    if (!table || !tbody) {
        ctx.log.info('Bonus/Malus : table #bmm introuvable');
        return;
    }

    const listEffets = [...tbody.rows].map(bmParseRow).filter(Boolean);
    const { rows, fatigue } = bmAnalyze(listEffets);
    bmSaveFatigue(fatigue);

    const store = app.storage.troll;
    let detailVisible = store.get(BM_DETAIL_KEY) !== false;
    const { tfoot, detailRows, summaryRows } = bmRenderRows(table, rows, detailVisible);

    const applyDetail = (visible, persist) => {
        detailVisible = visible;
        for (const tr of detailRows) tr.style.display = visible ? '' : 'none';
        for (const tr of summaryRows) tr.style.display = visible ? 'none' : '';
        if (persist) store.set(BM_DETAIL_KEY, visible);
    };
    if (tfoot) {
        tfoot.style.cursor = 'pointer';
        tfoot.addEventListener('click', () => applyDetail(!detailVisible, true));
    }
    bmWireList(table, tbody, tfoot, store);
}

/** v1 `MZ_loadBMFatigueTurnstart`: refresh `bm.fatigue` from TurnStart's active effects. */
function runBmTurnStart() {
    const title = document.getElementById('BMEncours');
    if (!title) return;

    const listEffets = [];
    for (const li of title.parentNode?.querySelectorAll?.('li') ?? []) {
        const text = typeof li.innerText === 'string' ? li.innerText : li.textContent ?? '';
        const match = text.match(/(.*) *\([^\)]*(Fatigue *:* *[\-\+]*\d+)[ :\)]+(\d+) *tour/i);
        if (!match) continue;
        listEffets.push({
            effets: [match[2]],
            phymag: 'Physique', // fake: fatigue effects have no physical/magic type
            duree: Number.parseInt(match[3], 10),
            nom: match[1].trim(),
        });
    }
    const { fatigue } = bmAnalyze(listEffets);
    bmSaveFatigue(fatigue);
}

app.register({
    id: 'bm',
    group: 'malus',
    handlers: [
        {
            id: 'bm/page',
            match: (page) => page.is('MH_Play/Play_BM'),
            phase: PHASE.render,
            guards: ['troll'],
            run: runBmPage,
        },
        {
            id: 'bm/turn-start',
            match: (page) => page.is('MH_Play/TurnStart'),
            phase: PHASE.parse,
            guards: ['troll'],
            run: runBmTurnStart,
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
