# MountyZilla — Architecture

Status: proposal. The boot, the dispatch loop, the options page and the multi-file build are the
first implemented pieces; the feature fragments are still to be written.

## Language policy

MountyHall is a French-only game with a French-speaking community: **every string seen by a
human stays in French** (labels, alerts, popups, confirmations, option names, and log messages).
Code identifiers, comments and documentation are in English.

Concretely:

- A feature declares its options with French labels, e.g. `{ label: "Utiliser la vue externe" }`.
- Log messages are French too: they are read in the browser console by players and helpers,
  not only by developers. English identifiers and comments are for reading the source.
- Do not add an i18n layer. There is one locale, it is French, and it is inline.
- XPath selectors and scraped text from MH pages are French by definition and already
  fragile. Never translate them; isolate them in the feature that owns the page.

## Goals

1. Adding a feature should mean writing one self-contained module and registering it.
2. Everyday concerns (logging, HTTP + caching, option rendering, DOM helpers, desktop/mobile)
   should not be re-implemented per feature.
3. Path dispatch should be readable as data, not as a 60-line `if/else` chain.

Not goals: a plugin system, a general event bus, a SPA lifecycle, a DI container, i18n.

## Constraints

- Output is a **single userscript file**, because that is what the three injection modes load.
  `Tout_MZ.user.js` (v1) is a monolith merged by hand for convenience (one Ctrl+C in the
  manager). The v2 sources are split under `src/` and concatenated by `build.sh` on Linux/macOS
  or `build.ps1` on Windows; still no `package.json` and no bundler (see *Source layout and
  build*).
- Three injection modes must keep working: integrated MH extension, injecting proxy, ViolentMonkey.
- MH reloads the page for every action. There is **no component lifecycle**: init runs once
  per page load, then the page is thrown away.
- The proxy/mobile variants serve different page structures. Anything that touches layout needs
  a desktop path and a mobile path.

## Source layout and build

One userscript stays the deliverable: the integrated extension, the injecting proxy and
ViolentMonkey all load a single file. The sources are split; the split is invisible to players.

```
src/
  02-options.js       the options page: renders every registered schema
  20-services.js      options over storage, http, cache, extern (MZ_Params), integrated save
  00-closure-open.js  metadata, licence, banner, then `(() => { 'use strict';` — first bytes
  01-base-mz.js       boot: logger, environment, storage, page, registries, app
  30-ui.js            isDesktop, DOM helpers, warning banner, menu, link rewrite, DLA countdown
  40-diplomatie.js    diplomacy groups and colours, read by vue and profil
  50-vue.js           view: columns, filters, tactical analysis, external views
  55-cdm.js           CdM fetch/send, bot messages, monster caracs, PX, AM
  60-equipement.js    tanière comps, enchantments, Gowap equipment, object caracs
  70-deplacements.js  DE/TP validation, Gowap routes, suivants, teleporters
  80-missions.js      mission tracking and target marking
  85-profil.js        profile caracs, skills, Kastar mode
  90-malus.js         malus/bonus, flies
  92-divers.js        news, changelog, jubilaires, Mundidey, PJView
  98-dispatch.js         dispatch(); legacy MZ_Etat/callbacks, ready
  99-closure-close.js `})();` — one line
build.sh              POSIX sh → generated userscript (plain cat, adds nothing)
build.ps1             PowerShell → same merge on Windows
<output>.user.js      generated, committed, never edited
```

The split mirrors `docs/fonctionnalites.md`, one fragment per feature group. Three exceptions
worth knowing:

- `02-options.js` declares no options: it registers the options-page handler and renders the
  schemas every feature contributed through `app.register`.
- `40-diplomatie.js` comes before the features that read it, because registration is a static
  call and vue/profil consume its groups and colours.
- `98-dispatch.js` holds the shell tail (legacy flags, `ready`), not a feature.

Rules:

- **The build is a merge, not a compile.** Both scripts concatenate `src/*.js` and nothing else:
  no bundler, no minification, no sourcemap, no `package.json`, and the scripts add no line of
  their own. The output is the sources end to end, so a stack trace line belongs to a known
  fragment.
- **Filename order is registration order.** Both scripts sort the `src/*.js` names
  lexicographically, so prefix with two digits: `00-closure-open.js`, `01-base-mz.js`,
  `50-vue.js`, `99-closure-close.js`. Adding a feature means adding a file; the build picks it
  up with no edit. This order only decides when the `app.register` calls happen — **execution**
  order comes from `phase` then `order`, never from the filename. Gaps in the numbering
  (`55-cdm.js` after `50-vue.js`) let a file be inserted later without renumbering.
- **`00-closure-open.js` owns the first bytes.** It starts with `// ==UserScript==` (some managers
  require it on line 1), then the licence, the "generated file" banner, and finally
  `(() => {` / `'use strict';`. Nothing may be prepended by the build.
- **Fragments are flat inside one closure; only the two closure files fail to parse alone.**
  `00-closure-open.js` ends with the opening `(() => {` and `99-closure-close.js` is the single
  line `})();`. Those two are the deliberate exception: they are one-liners whose invalidity is
  obvious from their name. Every file between them is a plain statement list and does parse, so
  editors, linters and `node --check` stay useful on the code actually being edited. Never add a
  third half-open file. The single closure is what lets features share `app`, `PHASE` and small
  helpers without a `window.MZ` hop. Two consequences: a `const`/`let`/`class` name declared twice
  across fragments is a `SyntaxError` that kills the whole userscript (nothing runs, on any page),
  and `var`/`function` declared twice silently share one binding (the later declaration wins).
  Prefix helpers by feature; wrap a single fragment in an IIFE if it genuinely needs private
  names — inside the shared closure it still sees `app`.
- **The generated file is committed.** Raw-URL and proxy installs read the repository file, so
  the build must run before a commit. Both scripts always rebuild (they do not compare
  timestamps), so a fresh checkout cannot leave the generated file newer than its sources.
  Editing the generated file directly loses the change at the next build.
- **Rebuild on save.** `./build.sh --watch` or `.\build.ps1 -Watch` watches `src/` and prints
  `<file> updated, mz.user.js regenerated` after each change.
- **`@version` lives in `00-closure-open.js` only.**

Today `src/` holds `00-closure-open.js` (metadata, licence, closure open), `01-base-mz.js` (boot,
registries and the `troll` handler), `02-options.js` (the options page), `03-profil.js` (profile
caracs and position snapshot), `04-talents.js` (competence/spell totals and effects),
`05-vue.js` (view snapshot `v2.<troll>.vue`, the base for the rest of the view features),
`06-cdm.js` (CdM fetch/send and cache), `07-sciz.js` (SCIZ events and view data),
`08-bricoltroll.js` (Bricol'Troll sources and view model enrichment), `09-mouches.js` (flies
accounting and detail toggle), `10-bonus-malus.js` (bonus/malus summary and fatigue BM), the
opt-in `97-live-tests.js`, `98-dispatch.js` (dispatch) and `99-closure-close.js`; the build output is
`mz.user.js`. The feature fragments above appear one at a time as each feature moves out of the v1
monolith; the shell tail joins `98-dispatch.js` when that tail is written.

## Structure

### App: one module object, not a class singleton

```js
const app = {
  log,        // debug/info/warn/error/notify, messages in French; scoped per handler via with(id)
  storage,    // raw persistent key/value, namespaced, sync, never throws
  options,    // declared schemas over storage: defaults, grouping, MZ_Params overrides
  cache,      // TTL over http + session storage, for fetched payloads
  http,       // fetch wrapper, JSON helpers
  ui,         // isDesktop, pick, el, id: one builder for injected markup
  dev,        // developer mode: `allowed` (maintainer only) and `enabled` (stored switch)
  extern,     // MZ_Params input from other scripts, plus the legacy compat shims
  ready: false,
  on(event, fn), once(event, fn), emit(event), // 'ready' plus the page stages, see below
  onReady(fn),                                  // calls fn now if ready, queues it otherwise
};
```

Rationale: one page load means one instance, so a singleton is honest. But use an object
literal rather than `class App { static getInstance() }` — no ceremony, and tests can replace
any service with a stub.

Rules:

- **Only stateful services go on `app`.** Pure helpers (date formatting, PX formulas) stay plain
  functions. `app.ui` is the deliberate exception: a namespace for the shared DOM vocabulary
  (`el`, `pick`, `id`, `isDesktop`), not a home for everything. Moving everything to `app.*`
  just renames globals.
- **`app` is not passed as a parameter.** Features reference it directly. In a single-file
  userscript, explicit injection buys nothing.
- **Logging is bound per handler, not read from a global.** The dispatcher sets
  `ctx.log = app.log.with(handler.id)` once, before calling `run`. Deferred logs (XHR callbacks,
  stage listeners) then keep the right prefix. Do not use a mutable `app.current` as the prefix
  source: by the time a network callback logs, `current` is the last handler or nothing.
  `log.notify(message, { duration, blocking, exc, title })` logs and then renders an MH-style
  block through `app.ui.el` (`mh_tdpage` body, optional `mh_tdtitre` title bar, thick red border);
  it keeps the scoped prefix like the other levels.

### Developer mode: a maintainer-only escape hatch

Some displays are hidden on purpose (another race's table, a debug view). A maintainer sometimes
needs to see them anyway. That is `app.dev`:

- **`app.dev.allowed`** is true only for the maintainer trolls, listed in `MAINTAINER_IDS`.
- **`app.dev.enabled`** is `allowed` **and** the stored `core.dev.enabled` option (`bool`,
  default `false`, global). A feature that hides a display checks this getter instead of the option.
- The options page hides the switch from non-maintainers with the schema `visible` predicate,
  and the getter re-checks the id, so writing the stored key by hand changes nothing.

| Id | Troll |
| --- | --- |
| 62333 | disciple |
| 91305 | Rouletabille |
| 112873 | And You Will Know My Name Is The Trõll |
| 113190 | gatharot |

Changing the list means editing the single `MAINTAINER_IDS` constant.

### Storage, options, cache: three layers, three owners

A single `config` object would cover all three badly. Keep them apart, because they have
different lifetimes and different failure modes:
| Layer | Holds | Lifetime | Typical keys |
| --- | --- | --- | --- |
| `app.storage` | feature state | persistent | `profil`, `position`, `vue`, `MISSIONS`, `enchantement.*` |
| `app.options` | user settings declared by features | persistent | `COMPTEAREBOURSDLA`, `INFOCARAC`, `hideVueExtern` |
| `app.cache` | fetched payloads | TTL / session | `CDMv2`, `SCIZ_bestiaire`, `jubilaires` |

Rules:

- **`storage` is raw and dumb**: `get/set/remove`, JSON in and out, no defaults, no coercion, no
  meaning. It namespaces keys itself (`v<major>.<key>` global, `v<major>.<numTroll>.<key>` per
  troll) and lowercases the key path, so callers pass a short key and never build key strings by
  hand. Dots mark the key hierarchy; underscores inside a final segment are allowed
  (`sciz.show_events`, `bm.fatigue`, `bm.hide_list`, `dla.courante`).
- **`profil` is one snapshot per troll**, written only by the profile handler:
  `{ extractionDate, race, niveau, caracs, talents }`. Consumers read it whole and derive totals
  (`base + Bmp + Bmm`) instead of storing them. `talents` maps the raw MH talent name to its
  percentage per level, indexed by level (`talents['Attaque Précise'][3]`), because a level's
  bonus applies only to the share of hits that level covers. `position` is `{ x, y, n, extractionDate }`
  and stays a separate key because other pages write it at a different cadence. The fatigue BM
  and DLA timestamps are stored per troll as `bm.fatigue`, `dla.courante` and `dla.ancienne`.
  Display-only cells (per-turn deltas, DLA durations, PV headroom) are read from the page when the
  profile is rendered and never stored: they change every turn, and nothing outside that page uses them.
- **`vue` is the last extracted view snapshot per troll**, stored at `v2.<troll>.vue`, written by
  the view handler as `{ extractionDate, rows: { monstres, trolls, tresors, champignons, lieux, cenotaphes } }`
  with plain fields only (no HTML, no DOM nodes). It is written after MH parsing and refreshed as
  stages add fields, so it survives to pages where the view data cannot be read from the DOM.
  Extended mobile views (`Play_vue2.php?monstres`, …) show one block at a time and merge that block
  into the previous snapshot without wiping the other types. Consumers on other pages treat it as
  stale by definition and check `extractionDate`.
- **`options` is declared**, backed by `storage`, and is the only place that knows about
  defaults, types and `MZ_Params` overrides. Nothing writes an option through `storage`
  directly, or the schema is bypassed.
- **`cache` is not storage**: entries expire, and losing them is harmless. A feature must not
  keep user settings there.
- **Missing is `undefined`, and only `undefined`.** Do not reproduce the current
  `undefined | null | '' | 'false'` guessing game in three different call sites.
- **`storage` stays synchronous.** `GM_getValue` and `localStorage` are sync; `GM.getValue` is
  not. Switching to the async GM API would make every caller async, so don't, unless that is a
  deliberate project-wide decision.
- **Failure is not fatal.** Quota exceeded, storage disabled by the browser, or a corrupted JSON
  value returns `undefined` and logs a French warning. A broken preference must not break the page.
- `numTroll` is resolved once by the shell, before any handler runs; a missing troll id is a
  startup failure (no handlers), not a per-call `undefined` check.

### Options: declared schemas, not a key-value bag

A feature contributes `options` at registration; the layer owns the defaults, the namespacing and
the group.

```js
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

app.options.get('log', 'stackInNotify');        // stored > default
app.options.set('log', 'stackInNotify', true);  // persists
app.options.remove('log', 'stackInNotify');     // back to default
app.options.list();                             // [{ group, featureId, key, fullKey, schema }]
```

- **`group`** is the UI segment and the first key segment. It defaults to `divers`; the base
  features declare `core`. A feature is registered with its group once; a later `app.register` for
  the same feature inherits it, and a contradiction warns and keeps the first group. When the
  lowercased group and feature id are the same (`SCIZ` / `sciz`), the key path uses them only once
  (`sciz.bestiaire` instead of `sciz.sciz.bestiaire`).
- **`type`** is `bool`, `text`, `number`, `password`, `list` or `records`. **`label`** is French and required
  (the options page prints it as-is). **`default`** is optional and kept as given. **`hash`** is
  optional for `password` and forbidden otherwise: `md5`, `sha-1`, `sha-256` or `sha-512`. With it
  the page stores the hex digest of the typed plaintext instead of the plaintext; without it the
  value is stored as typed, for credentials a feature must read back as-is (e.g. a bearer token,
  v1-compatible). Hashing happens in `app.options.set`, so every writer passes plaintext and
  the schema owns the transform; `set` then returns a promise the caller must await. MD5 is
  implemented locally and stays byte-compatible with v1 (one byte per UTF-16 code unit, so
  non-ASCII is truncated rather than UTF-8 encoded); SHA-* goes through WebCrypto, so it needs a
  secure context (HTTPS).
- **List options** declare either `oneOf` or `anyOf` (exactly one of the two), with a non-empty
  array of scalar choices. `oneOf` renders a single select and stores one choice; `anyOf` renders a
  multiple select and stores an array of choices. The optional `default` must match the mode.
- **Record options** store an array of objects, e.g. repeated Bricol'Troll sources. The schema
  declares a non-empty `fields` object of named `bool`, `text`, `number` or `password` fields,
  each with a French `label`; an optional `default` must be an array. Records are not merged into
  one storage key: record `n` lives under `<fullKey>.<n>` (1-based), a `<fullKey>.count` key holds
  the stored length (so a deliberately empty array is distinct from the default), and removing
  records clears the now-unused keys. `app.options.get` still returns the assembled array and
  `app.options.set` accepts one; an old single-key array is still read and is cleaned on the next
  write. The options page renders one row per record with `Ajouter` / `Supprimer` icon buttons,
  and saving normalises each record through `app.options.set` (field defaults applied,
  `password` fields hashed with their `hash` when set). A blank password field keeps that
  record's stored value through an internal `{ keep }` marker; otherwise it stores an empty
  string. Record saves are asynchronous.
- **`visible`** is an optional predicate: the options page skips the entry when it returns false.
  The developer-mode switch uses it to stay hidden from non-maintainers; `app.dev.enabled` also
  checks the maintainer id, so setting the stored key by hand changes nothing.
- **`scope`** is `global` (default) or `troll`. The key path is lowercased
  `<group>.<featureId>.<key>`, or `<group>.<key>` when group and feature id match; the `v2.` or
  `v2.<numTroll>.` prefix is the storage's job, never the caller's. `global` is kept for now; in
  practice most settings may end up per troll, and that decision waits for the first real case.
- **No coercion layer.** Values keep their native JSON type (`bool`, `number`, `string`, array
  for list/records), and the options page relies on native HTML inputs and validation:
  `type=number` with `step` and `required`, `type=password`, `checkValidity()` /
  `reportValidity()`. `get` returns the stored value or the default untouched.
- **Password options** render empty, with the placeholder `(inchangé)` when a value is already
  stored and `(vide)` when there is none; an empty value is never written by the page nor by
  `app.options.set`, so leaving the field untouched preserves the stored value. After a successful
  save the field is cleared again. The page only guards against overwriting; `app.options.set`
  turns the typed plaintext into the stored digest when `hash` is declared, and stores it as typed
  when it is not (readable back for legacy tokens). Any other transformation stays with the feature
  that declares the option.
- **Registration rejects** an unknown `type`, a missing `label`, an unknown `scope`, an invalid
  `group`, a `hash` on a non-password option, an unknown `hash` value,
  a `list` without exactly one of `oneOf`/`anyOf`, empty or invalid choices or default,
  a `records` schema without valid fields, field names/types/labels/hashes or a non-array
  default, and a duplicate canonical key path (so two registers producing the same lowercased
  path conflict), each with a French warning; the first registration wins.
- **`app.options` is the only writer.** A feature that calls `storage.set` on an option key
  bypasses defaults and the save path, so it must not.
- **A per-troll read needs `NUM_TROLL`.** Before it is known (login page, logged out) the per-troll
  store throws; `notify` catches it and keeps the flag off, and any other early caller must do the
  same or declare the option `global`.
- **Not built yet:** the `MZ_Params` bridge. It maps legacy names (`PRINTSTACK`, `INFOCARAC`, …)
  to declared keys, so a schema that should accept an external override needs an explicit legacy
  name; undeclared keys are ignored with a warning.

#### Future scope: `mh` (account-level persistence)

In integrated mode the page exposes `MH_mountyzilla_json`, a per-account blob MZ can write back
through `/mountyhall/MH_PageUtils/Services/json_extension.php?mode=set&ext=mountyzilla`. Unlike
storage and options, it follows the Mountyhall account across browsers.

- It is a **third backend, not a property of every option.** In v1 only the view filter sets
  (`filtreMonstres`, `filtreTrolls`, …) use it; the options page never did.
- Proposed scope `'mh'`, resolved as `MZ_Params > mh zone > stored > default`.
- **Integrated mode only.** Outside it the blob is undefined, so the scope must fall back to local
  storage instead of failing.
- The blob is written one zone at a time and each write POSTs the whole JSON, so the scope needs a
  zone name (one per option, or a single `options` zone with a merge policy) decided before use.
- Build it with the first feature that needs cross-browser settings (the view filters), not
  before: the zone naming and the merge policy are the hard part, not the transport.

### HTTP: one wrapper, no policy

`app.http` is a thin `fetch` wrapper. `get`/`post` return text, `getJson`/`postJson` parse JSON.
It sets no headers, does no retry, no timeout and no notification; it rejects with a French
`Error` on a network failure or a non-2xx status.

```js
const text = await app.http.get(url);
const data = await app.http.getJson(url, { headers: { Authorization: jwt } });

// opt-in cache: any app.cache store, plus a key and TTL
const cdm = await app.http.getJson(url, {
    cache: { store: app.cache.troll, key: 'CDMv2', ttlMinutes: 5 },
});
```

- `cache` is opt-in and stores the parsed value (text or JSON); `ttlMinutes` is left to the
  cache's default when omitted. A cache hit skips the request.
- `cache.merge(newData, cacheData) -> [mergedData, ids]` ports v1's merge callback, for endpoints
  that answer incrementally (CDM). On the first request the payload is simply cached. The next
  request fetches again, merges into that cached payload, and writes a `_merge` marker (the deduped
  ids). While the marker exists, the cache is served without a request; removing it forces a
  refresh, as v1 did. A merge that throws is logged and the fresh payload replaces the cache.
- No timeout/abort: a stuck request stays pending. Add an `AbortController` option when a feature
  needs one.
- **Async handlers are allowed.** Return the request (or an async IIFE) from `run`; dispatch
  attaches the `.catch` and notifies. A promise started but not returned is still the feature's
  responsibility.

### The Page object

Matchers receive one `page` object, built once per page load by the shell:

```js
page = { path, url, params, is(route), isWith({ url, params }) }
```

`params` is a `URLSearchParams`. Matching semantics are fixed, so each matcher does not invent
its own:

- `is('MH_Play/Play_vue')` — prefix match on the pathname, same as the current `isPage`.
- `isWith({ url, params })` — path match, then every given param must be present with **string
  equality**. Subset match: extra params in the URL are ignored.
- Absent param and empty param are distinct (`type=A` vs `type=`); numeric strings are not
  coerced, so `id=-7` does not match `id=-07`.
- `''` as an expected value means "present and empty" — this is what the current
  `{ etapes: '' }` special case needs.

`ctx.params` is the same object, so a handler and its matcher cannot disagree.

### ctx: the per-dispatch page snapshot

```js
ctx = { page, numTroll, params, isDesktop, handler, log };
```

One rule: **services come from `app`, page data comes from `ctx`.** If both objects carry
everything, the split is pointless. `ctx` is rebuilt per dispatch, cheaply, and makes
`handler.run(ctx)` testable with jsdom and a fake context.

`ctx.log` is a logger already scoped to `handler.id` (see above); `ctx.params` is
`page.params`, so matcher and handler read the same values.

### Registries

Two registries, which is the whole framework:

| Registry | Purpose | Cardinality |
| --- | --- | --- |
| handlers | work for an MH page, or for every page | **all matching handlers run**, ordered by phase then order |
| options | declarative option schemas, rendered by one generic page, read through `app.options` | contributed by features |

A handler match is data:

```js
{ id: 'vue/cdm', match: (page) => page.is('MH_Play/Play_vue'), phase: PHASE.fetch, order: 0, guards: ['troll'], run: runCdm }
```

Ordering uses a small set of named phases implemented as numbers, plus a free `order` inside a
phase:

```js
const PHASE = Object.freeze({ parse: 100, fetch: 200, render: 300, late: 400 });
```

`parse` reads the page without touching the DOM, `fetch` starts network/cache work, `render`
injects and reorders, `late` cleans up. The names carry the intent; the numbers leave room to
insert a step later without renumbering everything.

Several handlers on the same page is normal and expected: `ViewMessageBot` needs both CDM
parsing and action parsing, `Play_vue` needs fetch, enrichment, then drawing. Dispatch collects
every matching handler, sorts by `phase` then `order` then handler `id`, and runs them all.

Registration order is deliberately **not** part of the sort: it depends on the physical order of
`app.register` calls, which is now the filename order of the concatenated fragments. Handler `id`
is only a deterministic last resort; two
handlers sharing `(phase, order)` are a startup warning, to be fixed with an explicit `order`.
That matters because a `phase` typo makes the comparator return `NaN`, which `sort` treats as
"equal" and silently scatters the handler.

There is no separate "hook" registry. Work that runs on every page is a handler whose match is
`() => true` (menu, DLA countdown, link rewrite are ordinary features like this).

Dispatch is a `for` loop over guards, then a `for` loop over handlers. No `next()` chain: there
is no asynchronous step between guards, so a chain would be ceremony. Guards are named and sync
(`troll`, `desktopOnly`, `optionEnabled`, `pageVersion`).

Failure isolation is per handler, at every step:

- evaluating `match` is its own `try/catch`: a throwing matcher logs and notifies, and **only that
  handler is dropped**; the others still run.
- `ctx` creation, guards and `run` share one `try/catch`: a failing guard or handler logs and
  notifies (`Handler <id> en échec`) and the loop continues.
- `createPage()` and the sort stay in the outer `try/catch` (`Répartition : échec inattendu`),
  which should never fire in practice.

`createPage` and `notify` are written not to throw. `createPage` reads only `location` and
`URLSearchParams`; `notify` logs first, then renders inside a `try/catch`, so a missing
`document.body` (document-start injection) drops the box but keeps the log and never masks the
original error.

`run` may be synchronous or return a promise. Dispatch attaches a `.catch` to a returned promise
and notifies `Handler <id> en échec`; work started but not returned to `run` still has to report its
own errors.

Log the resolved order at debug level on each page. A handler that never runs, or runs before
something it depends on, is then one line of console away instead of a bisect.

### Guards

A handler has two conditions: `match` says whether it targets this page, `guards` say whether it
is allowed to run now. `match` is pure and page-only; guards are the runtime state that can change
during the load (troll id resolved by an earlier handler, an option toggled).

```js
{ id: 'vue/cdm', match: (page) => page.is('MH_Play/Play_vue'), guards: ['troll', 'desktopOnly'], ... }
```

Dispatch evaluates the handler's guards in the declared order and stops at the first false; the
handler is then skipped silently (no error). Guards are named and synchronous:

| Guard | Passes when |
| --- | --- |
| `troll` | a troll id is known (`ctx.numTroll !== undefined`) |
| `desktopOnly` | the desktop view is active |
| `optionEnabled` | reserved, not implemented yet — using it skips the handler with a warning |
| `pageVersion` | reserved, not implemented yet — using it skips the handler with a warning |

Keeping these declarative rather than folded into `match` makes the dependency visible at the
registration site and lets dispatch skip uniformly.

### Registration is validated before dispatch

At startup, walk every registered handler and fail loudly (French warning, handler id in the
message) on:

- `phase` not in `Object.values(PHASE)` — otherwise `NaN` in the sort;
- unknown guard name;
- duplicate handler `id`;
- two handlers with the same `(phase, order)` whose page sets overlap;
- registration attempted **after** dispatch has started: log and ignore. A handler added late
  cannot run on the current page, and pretending otherwise produces "works sometimes" bugs.

### Ordering is not an async barrier

Phases sequence **synchronous** work. A phase does not wait for a network response, and must not:
the current code draws the view immediately and fills CDM data when it arrives, which is the
right behaviour for perceived speed.

When a handler must continue after data arrives, it does not invent a later phase. The page owns
its stages and exposes them, and handlers subscribe:

```js
ctx.after('mh-data', () => { /* rows exist */ });
ctx.after('mz-data', () => { /* monster caracs arrived */ });
ctx.after('final', () => { /* everything settled */ });
```

This is a handful of lines (a named list of callbacks on `ctx`, ~20 lines) and it replaces what
the view already does today with `MZ_cVueJSON.callbacksFinMH` / `callbacksFinMZ`. It is the same
emitter as `app.on`, so third-party scripts can subscribe to `mh-data` / `mz-data` as well. Keep
it page-local: other pages get `final` for free, the view declares the stages it actually needs.
Do not build a global event bus for this.

Handlers that must share data within one dispatch use `ctx.state`, a plain object created per
page load.

### The shell tail

After dispatch, three things run unconditionally, including on pages no handler matched. They
are not handlers, and that is why they live in the shell:

1. the tanière compo click hook, when a handler asked for it (`ctx.state.needsCompoHook`);
2. the legacy `MZ_Etat = 1` flag, the `MZ_Callback_init` loop, and the parameter re-read for
   scripts loaded after MZ (`MZ_extern_param`);
3. `app.emit('ready')`.

### Third-party scripts: parameters in, readiness out

Other userscripts can call MZ's functions (they are global in the page) and can exchange data
with it. Two directions, no plugin API.

**Input — `MZ_Params`.** A separate userscript sets `document.body.MZ_Params = { KEY: value }`
(`exempleParamMZ.user.js` is the template). The shell reads it before dispatch and pushes the
**declared** keys into the option layer, which resolves `external override > stored > default`.
Undeclared keys are ignored with a warning log in French: with schemas, a stale key must not
silently write a value nothing reads anymore.

Ordering caveat: a script loaded after MZ cannot be seen before dispatch. Read the parameters
early, re-read them after dispatch as today, and document that a late override applies from the
next page load. Requiring `@run-at document-start` would be stricter but breaks existing setups.

**Output — readiness.** `app.onReady(fn)` plus `app.ready` replace the current
`MZ_Etat` + `MZ_Callback_init` dance: the callback runs immediately if MZ is already ready,
otherwise it is queued. `ready` means "synchronous init done", not "data arrived" — on a page
with no fetch it fires at once. Data is a separate stage (`app.on('mz-data', …)`), which may
never fire; document that too.

The legacy surface stays for a while, because it is described in the script header and other
people depend on it. Emission order: handlers → `MZ_Etat = 1` → `MZ_Callback_init` →
`app.emit('ready')`.

### Feature contract

```js
app.register({
  id: 'vue',
  group: 'vue',
  handlers: [{
    id: 'vue',
    match: (p) => p.is('MH_Play/Play_vue'),
    phase: PHASE.render,
    order: 0,
    guards: ['troll'],
    run: runVue,
  }],
  options: {
    hideVueExtern: { type: 'bool', label: "Utiliser la vue externe", default: true },
  },
});
```

- Options are declared, not hand-built. One renderer, one save path, keys namespaced as
  `<group>.<featureId>.<key>` (merged to `<group>.<key>` when group and feature id match). This is
  the biggest maintenance win: adding an option stops meaning editing a 300-line table.
- A feature declares as many handlers as it needs, on as many pages as it needs. A feature that
  contributes to a page it does not own (CDM data for the view, level column for monsters) is a
  handler in the right phase, not a modification of the owner's source.
- A feature with real instance state (view rows, missions) may still use classes internally.
  `MZ_cLigneVue` is the model to follow; the contract above is only the entry point.

### View rows: one snapshot, named slots, pure render

The view does not add a column per data source. A row is the MH row, and enrichment happens inside
the cell it belongs to (name, guild), the way v1 already appends equipment and camouflage icons.
This removes the v1 defect where the first IT response inserts a PV/PA column and every later
response depends on arrival order.

The row model lives in memory for the page load. The serializable projection described above for
`v2.<troll>.vue` carries plain fields only; resolved enrichments and raw details never leave the
page.

Each row keeps:

```js
row = {
  id,                              // stable identity, from MH
  base: { nom, guilde, x, y, n },  // MH values, authoritative
  tr,                              // MH row node, page-load only, never serialized
  enrich: {                        // resolved canonical fields, one cell per field
    pv: { value: 104, updatedAt: 1766000000000, source: 'bt:<system>' },
    pvMax: { value: 150, updatedAt: 1766000000000, source: 'bt:<system>' },
    pa: { value: 2, updatedAt: 1766000000000, source: 'sciz' },
    // ...
  },
  detail: {                        // raw source payloads for popups and links
    sciz: {},
    'mz:cdm': {},
    'bt:<system>': {},
  },
};
```

- **`tr` is the live MH row**, kept for rendering and dropped from `v2.<troll>.vue`. It is replaced on
  every extraction, so a MH re-render does not leave a detached node behind.
- **`enrich` is resolved on write** by `vueMergeEnrich(row, { source, updatedAt, values })`: fields
  are stored as `{ value, updatedAt, source }` cells, newer timestamps win, missing/null values
  are skipped, and equal timestamps prefer `sciz` (otherwise the first configured writer wins).
  Bricol'Troll uses `updated_at`; SCIZ uses `last_profile_update_at`; both cover all data returned
  by their source. CDM uses each fiche's `timegmt` (epoch seconds, converted to milliseconds) and
  maps its combat/carac and trait fields to French canonical keys (`niveau`, `famille`, `pv`,
  `attaque`, `esquive`, `degats`, `regeneration`, armures, `mm`, `rm`, `vue`, `duree`, `blessure`,
  `pouvoir`, `porteePouvoir`, `attaquesParTour`, `attaqueMagique`, `attaqueDistance`, `vitesse`,
  `equipement`, `sangFroid`, `bonusMalus`, `levite`, `voitCache`, `generationPhoenix`). SQL dates
  such as `2026-12-27 20:07:43` are parsed as local time.
- **`detail` keeps raw source payloads** keyed by `sciz`, `mz:cdm`, or `bt:<system>`; the same key
  is stored in `enrich[field].source`. Source payloads outside the canonical fields (CDM `Mode`/
  `nCdM`/`timegmt`, SCIZ treasures, mushrooms, traps, portals) are read from `detail`; canonical
  display fields read `enrich`.
- **`base` wins over every enricher.** An enricher fills an empty guild or name; it never
  overwrites a value MH already provided.
- **The view switch will be a global MZ toggle:** off restores MH's raw visual (no added columns,
  no inline enrichments, no inserted rows) while keeping the model data; it replaces the current
  SCIZ-only view switch.

A row only one source knows (hors-vue trolls from IT, missing trolls from SCIZ) goes through the
view's `upsert(id, base)`: the second source enriches the existing row instead of appending a
duplicate. Insert at the sorted position so the visible order does not depend on which server
answers first.

Bricol'Troll sources are the per-troll `tactique.bricol.sources` record option, each record
holding `system`, `login`, MD5-hashed `password` and `showOffView` (off-view trolls). The
`bricol/vue` fetch handler requests each configured source's `mz_json.php`, waits for all of
them, stores the raw payload under `detail['bt:<system>']`, and merges canonical `pv`, `pvMax`,
`pa`, `dla`, `camoufle` and `invisible` fields with `updated_at` (newer wins; equal timestamps
prefer `sciz`). It adds off-view trolls only when `showOffView` is set. After merging, the shared
`vueRenderTrolls(model)` appends or refreshes the inline troll info in the name cell from canonical
`enrich` fields; off-view rows without an MH DOM row stay in the model only. SCIZ's
missing-row insertion requires SCIZ data (`detail.sciz`) so Bricol-only off-view rows are not
inserted into the view.

Monsters are the one column addition: `vueRenderMonsters` inserts a `Niv.` cell before Ref,
copies the Ref cell class and row background so diplomacy colours survive, and fills it from the
canonical `enrich.niveau` (raw `detail['mz:cdm']` as fallback). The text is coloured by CDM `Mode`
(blue/purple/orange) from raw detail and stays empty until CDM answers. Gowaps/Flous are skipped
like v1's `nivMZ_no` and duplicate ids are requested once.

Clicking or tapping the level cell opens the shared fixed bottom-right popup built from canonical
enrich fields (with raw `detail['mz:cdm']` fallback for `MonsterView` and `Mode`/`nCdM`/`timegmt`);
the ×, the header `h3`, or the same cell closes it (no timeout). The table drops v1's `CdM` row;
the `Mode` sentence (`fondé sur …`) sits under it in `x-small` italic. The level row shows the
estimated PX kill gain (from `v2.<troll>.profil.niveau`, or `? (visitez le profil privé)` without
a profile), the wound row shows the remaining PV range and CdM timestamp so regeneration can be
estimated (v1 `mkBlessureTexte`), and `Armure totale` is only shown when neither `armP` nor
`armM` is available. The v1 tactical analysis sits between the CdM table and the `Mode`
sentence: it reads the troll caracs/talents from the profile snapshot and renders the monster
and attack rows (perfect dodge, hit, crit, damage, with the view distance for
`Projectile Magique`), using the popup row classes (`mh_tdpage` / `mh_tdtitre`) and 5px
padding, leaving the first column clear and lightly shading alternate columns; `Esq. Parfaite`
and `Critique` are hidden unless at least one displayed row is above 5%. A centered
80%-width 1px `var(--color-link)` bar separates it from the CdM table above. Without a
complete profile the extra block is omitted.
On `View/MonsterView`, `cdm/monster-view` inserts the same table/footnote into a collapsed block
before the `h3` (outer `1px solid var(--color-dark)` border and `5px auto` margin, header click
toggles). It reuses the `cdm` cache when the monster is present; a cache miss is fetched but not
written back (`shortcut:`).

Sending a CdM is the `cdm/send` render handler: it parses competence/talent results
(`msgEffet`, then `msgDiv`) and bot messages (`messageContent`) into v1's `tabCdM` shape, adds
the estimated remaining PV row next to the wound row, and POSTs `cdm_json` to
`cdmdispatcherV2.php`. Competence/talent results follow the per-troll `autoSend` option and
otherwise insert a button before `termAction`; bot messages keep v1's manual button before
`bForward` and send `bMsgBot: 1` after requiring a timestamp. A send clears the view's `cdm`
cache and merge marker so the next view asks for fresh data. The view fetch sends at most 500
unique monsters per request (`CDM_MAX_PER_REQUEST`, deduping `Nvoitdouble`) and shares the merged
`cdm` cache with v1's `_merge` semantics. When rows remain unprocessed after the response — more
than 500 monsters, or a cached response that does not cover the current view — a fixed
`MZ_boutonSuiteCdM` button proposes fetching the remaining batches (`Cliquer ici pour demander
les CdMs des N monstres restants`). Clicking it clears the merge marker and fetches up to 500
remaining rows at a time, showing `en cours X/N` and removing itself once every current row is
covered; Shift-Click dismisses it without fetching. This is v1's induced cache-update discovery:
anyone who sees a view not covered by the shared cache gets the proposal to fill the missing
monsters.

SCIZ events are the `sciz/events` fetch handler on the event list pages (`View/PJView_Events`,
`MH_Play/Play_news`, `MH_Play/Play_evenement`, `View/MonsterView`). It reads the event rows in
place, asks `hook/events` for the entity (`ai_IDPJ` or the current troll, with `as_EventType`'s
first word as filter), matches by timestamp within 5 s, and swaps type/description while keeping
MH's originals in memory. The logo button toggles MH/SCIZ display and stores the choice under
`sciz.show_events` (`false` hides SCIZ). Its logo uses the same placement as the view's.

SCIZ view data is the `sciz/vue` fetch handler on `MH_Play/Play_vue`. Monsters found in the
bestiaire get a column after `Actions` on desktop (after `Dist.` on mobile), and trolls with SCIZ
data get one after `Dist.`, with the SCIZ logo in `thead`; each enriched row has a Tabler `script`
button opening the same bottom-right popup as CdM
(bestiaire fetched on click for monsters, PV/DLA/PA/fatigue/concentration/caracs for trolls; the
troll PV bar uses MH's `.barre` / `.barre-vie` markup, 60 px wide, and injects `lifebar.css` once
when troll data is rendered inline or in the popup).
Trolls also get inline info appended to the name cell after MH's name via the shared
`vueRenderTrolls(model)` helper (also called by Bricol'Troll after its merge), built from canonical
`enrich` fields with legacy-style inline-block chunks (a left border, margin and padding separate
each block) so long content wraps cleanly on one or several lines: the MH PV bar with
`pv/pvMax`, the Tabler `clock-play` icon with DLA formatted `dd/mm hh:mm`, a
`circle-number-<pa>` icon (0-6, text fallback otherwise), and an `eye-dotted` icon when
`invisible`/`camoufle` is set. The MH `.barre` gets an inline 5px height. Missing fields are
skipped and re-rendering replaces the previous injected span instead of duplicating it.
Treasures and mushrooms (capped at 100), traps (missing ones inserted at their sorted position)
and portals replace the name cell inline (a treasure whose SCIZ name differs from MH's base name
replaces that base name text while keeping MH's effect suffix); an empty guild cell is filled from
SCIZ. One 50 px SCIZ
logo toggles all SCIZ view insertion globally, like events, and stores `sciz.show_view` (`false`
restores the MH cells, hides the column and rows only SCIZ knows). It is appended at the end of
`<main>` on desktop; on mobile a 20 px icon is positioned immediately right of the footer's
`Activer`/`Refresh` link. Known follow-up: the bestiaire cache key still embeds the raw
`location.search` query string.

Mouches are the `mouches/page` render handler on `MH_Play/Play_mouche`. MH already renders the
summary in the `.entete` block after `#mouches` (older markup used `tfoot`). The handler reads the
detail rows, counts flies present (`La Mouche est là`) by type, sums their effects, then only
annotates where they differ from MH's summary: `Effet total` values (keeping matching segments)
and the `N ... à <type>` lines with the number actually present, both in `var(--color-link)`.
Absent fly rows are coloured in `var(--color-link)`. On mobile, row state images are replaced with
the parchemin pack's `mouche1.jpg` (present) / `mouche2.jpg` (absent) icons. A Tabler icon button appended
next to the page header (`MHTitreH2`) toggles the detail rows and `thead`; it shows
`window-maximize` while hidden and `window-minimize` while visible, and stores the hidden state as
a boolean per troll under `mouches.hidden` (`v2.<troll>.mouches.hidden`). v1's click on the header and
summary also toggles the detail.

Bonus/malus are the `bm/page` render handler on `MH_Play/Play_BM`. It parses the `#bmm` table body
into v1's effect list and, for every duration present, inserts `BilanDetail` / `BilanSomme` rows in
the table footer before the current `tfoot.childNodes[2]` (re-read per row, so the earliest-fading
durations end up first): decumulated totals per effect name and
physical/magical type (Amnésie excluded, fatigue never decumulated, `TOUR` counted in half-minutes),
sorted in v1's carac order. The detail row keeps `ATT`/`DEG`/`Armure` physical and magical values
separate (`+p\+m`), while the summary row sums them; a duration with no visible effect is skipped
and an empty summary reads `Aucun effet`. Clicking the footer toggles detail/summary and stores
`bm.detail`; clicking the page title toggles the effect list, table header and the `décumul` help
row and stores `bm.hide_list`, both booleans per troll. The same analysis runs as the
`bm/turn-start` parse handler on `MH_Play/TurnStart`, reading the `#BMEncours` items, and both
handlers write the per-troll `bm.fatigue` string (`tour-fatigue;...`) used by the profile's Kastar
mode.

Limits worth knowing: the name cell grows (PV/PA bars, caracs, icons) and may squeeze its
neighbours; `cloneNode` drops `addEventListener` listeners (today the name cell only uses inline
`href`); if MH re-renders a cell that was snapshotted, `original` goes stale and must be re-taken
from MH's fresh markup.

### UI: one builder, view differences explicit

`app.ui` is the single vocabulary for injected markup:

```js
app.ui = {
  isDesktop,                        // computed once per page load
  pick({ desktop, mobile }),        // value-level duality
  el(tag, spec, children = []),     // element construction
  icon(name, { size, title }),      // inline Tabler SVG from TABLER_ICONS
  id(...ids),                       // first existing id (footer, footer1, footer2)
};
```

`el` takes plain data and returns a node:

```js
app.ui.el('div', {
  class: 'mh_textbox ui-content',   // string or array
  style: { position: 'fixed', zIndex: 2 },
  text: 'Oups',                     // textContent only, never innerHTML
  attr: { name: 'avertissement', 'data-key': 3 },
  on: { click: close },
}, [app.ui.el('div', { text: ' × ' })]);
```

- `children` may be a node, a string, or an array; `null`, `undefined` and `false` are skipped,
  so loops (`...rows.map(...)`) and conditionals (`cond ? node : null`) stay inline.
- `class` accepts a string or an array.
- `style` is a camelCase object; values stay as written (no automatic `px`).
- Events go through `addEventListener`, not `onclick` properties.
- No per-tag helpers, no chaining, no `$`. One primitive composes by ordinary functions.

View duality comes in three kinds, and only the first two get a helper:

| Kind | Example | Handle with |
| --- | --- | --- |
| value | offset, class or margin differs | `pick({ desktop, mobile })` |
| lookup | `footer` vs `footer1/footer2` | `id(...ids)` |
| structure | different columns or markup | `isDesktop` in the feature |

Do not build a responsive abstraction. `pick` values are computed eagerly: never put a DOM lookup
or side effect in them — use `isDesktop` for that. Structural differences belong to the feature,
not to a shared layer.

**Layering.** `el` is shared; everything more specific stays with its page. A builder used once
(`optionRow`, `vueColumn`) is a plain function in the feature file. It moves into `app.ui` only
when a second feature needs it (rule of two), which keeps the old `appendTd`/`insertTextDiv` zoo
from coming back.

**Options page.** One collapsible block. Inside, one segment per `group`, titled by capitalizing
the group key (`core` → `Core`). Option rows flow into as many columns as fit and wrap to a new
line when they do not; within a row the label and its control always share one line, and a long
label wraps instead of pushing the control down. On mobile each group header reuses the pack's
list-entry look — border, white gradient, block padding — as inline styles, because that
stylesheet is not always loaded. No redraw, no `overflow-x`, no footable. The
control uses a native input type and the browser validates it. Repeatable `records` options sit on
their own full-width line; the add icon (`row-insert-bottom`) sits next to the option label and
each record has an `input-x` remove icon first in its line, outside the bordered field box. Edits
only mark the row dirty; the
`Sauvegarder` button in the block header reuses the site's `button.btn[type=submit]` markup so its
desktop and mobile styles apply, writes the pending fields, stays visible while a field is invalid
or a write fails, and hides when nothing is pending. Saving is async: declared `hash` options
await their digest before the row is cleared. A password field starts empty with the placeholder
`(inchangé)` when a value is stored and `(vide)` otherwise; empty means “do not touch the stored
value”. For a record password, the placeholder and blank value are per row and refreshed after a
successful save.

Do not fix the schema metadata before a real option table exists.

**CSS injector (not built).** Inline styles cover the options layout. If a later injected view
needs a media query or a pseudo-selector, add `app.ui.style(id, css)` — one `<style>` element,
replaced by id — and keep `<style>` creation out of features.

## Migration

Strangler, one feature per commit:

1. Add `app`, `ctx`, the two registries and the dispatch loop.
2. Keep the existing `if/else` as a fallback for un-migrated pages.
3. Migrate in order of payoff: options page first (validates the options schema), then the
   simple one-page features, then `vue` and `profil2` last.
4. Delete each branch of the old dispatch as its feature moves.

Expect two systems to live side by side for months. That is acceptable; a big-bang rewrite of
17k lines is not.

## TypeScript

Interesting, but the cost is the build step, not the types.

Recommendation, in stages:

1. **Now, zero build:** `// @ts-check` and JSDoc on new code, plus a single `types.d.ts`
   describing `App`, `Services`, `Ctx`, `Feature`, `Handler`, `Page`, `OptionSchema`, `Storage`.
   Editors check it immediately, output stays a userscript, nothing to publish.
2. **If ESM modules become necessary:** bundle with esbuild into the same single IIFE output,
   userscript header as banner. Type only new/refactored modules (`strict`), leave legacy as
   `allowJs` with `checkJs: false`. The concatenation build does not need it; it only pays off
   once
   sources use `import`/`export`.
3. **Type only the boundaries**: feature contract, options schema, `ctx`, cache/HTTP signatures,
   and parsed JSON coming from the MZ server. Do not try to type the DOM-scraping internals
   (XPath results, scraped strings) — the churn is high and the value is near zero.
4. GM APIs (`GM_getValue`, …) need an ambient declaration file; there are published typings
   or a 10-line `declare` block.

Risks to plan for:

- Release process: the built file is committed (see *Source layout and build*); a raw-file or
  proxy install must keep working.
- Sourcemaps inside a userscript are awkward to use; keep them for local builds only.
- Type errors in legacy code are noise. Scope the checker, or the team will disable it.

## Deliberately not built

- Lifecycle events (mount/unmount): MH reloads pages.
- Plugin loading: registration is a static call.
- Event bus: only `ready` and the page stages exist, because handlers need to continue after
  data arrives. No pub/sub beyond that.
- Async middleware chain: phases are synchronous, each handler owns its async work.
- DI container: services live on one `app` object.
- i18n.
- A responsive framework beyond `isDesktop`.
