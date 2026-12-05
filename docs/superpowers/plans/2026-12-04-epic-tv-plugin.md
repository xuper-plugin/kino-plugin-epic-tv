# Epic+ TV Plugin Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Kino plugin "Epic+ TV" that shows the Epic live-sports agenda in a MegaVideo-style "Cine" home and the ~184 Epic channels through Kino's native live-channel capability, registering itself and keeping the Epic SECRET sealed.

**Architecture:** One esbuild-bundled plugin (`src/` → `plugin.js`), mirroring `kino-plugin-megavideo`'s layout. A pure API layer (`src/api/`) talks to Epic: self-registration, CIF1 decode via `kino.crypto` `sha256-ctr` + `gunzip`, host fallback via `kino.fetch` `connectTo`. Pure transform modules turn `/menu` into home rows + hero and `/canales` into live categories/channels. Capability wiring (`home`, `channels`, `resolve`, `screen`) reuses MegaVideo's Cine UI components. Pure modules are unit-tested with a mocked `kino` global (MegaVideo's `test/preload.mjs` pattern); capability wiring is smoke-tested on the Samsung.

**Tech Stack:** JavaScript (ES2020, QuickJS sandbox), esbuild, Node's `node --test`, Kino plugin API apiVersion 35.

**Spec:** `docs/superpowers/specs/2026-12-04-epic-tv-plugin-design.md`

## Global Constraints

- **apiVersion 35**; build against `origin/main` of `kino-app` (Kino 0.9.95) — not the local `C:\dev\kino-app` checkout.
- **Repo & git:** `xuper-plugin/kino-plugin-epic-tv`, local `C:\dev\xuper-plugin\kino-plugin-epic-tv`. Every commit and push **only** as `xuper-plugin` (`user.name = xuper-plugin`, `user.email = 335105665+xuper-plugin@users.noreply.github.com`). No `Co-Authored-By`/`Claude-Session` footer. Never `git add -A`; stage only files you touched.
- **`discoverable: false`** in `kino-plugin.json`; `node sdk/validate.mjs .` must print "No aparecerá en la búsqueda de Kino".
- **The Epic SECRET never appears in clear** in any committed file (source, test, or fixture). It exists only as a sealed-secret declaration in `kino-plugin.json`. Tests use dummy keys, never the real value.
- **User-facing text localized ES + EN**; developer-facing text (code, comments, commit messages) English.
- **No own server, no static catalog, no VOD/episodes/TMDB.**
- `streamHosts: "any"`, `fetchHosts: "any"` (person approves in red on install).

## Review Focus

- **A dead/expired `X-Cred`** (Epic's exact signal unverified): an API call that returns non-OK, non-CIF1, or a CIF1 error body must trigger one silent re-register + retry, not a broken screen. — Task 3.
- **`playlatam.site` unreachable:** the fetch must fall back to the workers.dev host and the four IPv4s (IPv4s via `connectTo` keeping SNI/Host/cert), in order, before giving up. — Task 3.
- **An event with `senal: "sin_link"` or `ended: true`, or `oculto: true`:** must not render as a dead/tappable card on the home (hidden; `ended` hidden, `sin_link` hidden). — Task 4.
- **An embed that `/resolve` fails on** when playing Opción 1: the plugin must try Opción 2 then 3 and only report failure if all fail. — Task 6.
- **A `/menu` fetched once then reopened within the cache TTL:** served from `kino.storage` without a second network call; after TTL, refetched. — Task 4.

---

## Task 1: Repo scaffold, manifest, build, validate

**Files:**
- Create: `kino-plugin.json`, `package.json`, `.gitignore`, `src/plugin.js` (stub), `README.md`, `icon.png` (placeholder)
- Reference (read-only): `C:\dev\xuper-plugin\kino-plugin-megavideo\package.json`, `kino-plugin.json`

**Interfaces:**
- Produces: a repo that builds `plugin.js` from `src/plugin.js` with `npm run build`, and passes `node <sdk>/validate.mjs .`. `kino.d.ts` copied next to the manifest for `/// <reference>`.

- [ ] **Step 1:** `git init`; set local `user.name`/`user.email` to xuper-plugin (Global Constraints). Confirm with `git config user.email`.
- [ ] **Step 2:** Write `kino-plugin.json`: `id: "epic-tv"`, `name: "Epic+ TV"`, `apiVersion: 35`, `entry: "plugin.js"`, `icon: "icon.png"`, `discoverable: false`, `author: "xuper-plugin"`, `color` (Epic brand), `categories: ["tv"]`, `description` ES (≤300 chars) and a `descriptionEn`, `capabilities: ["home","channels","resolve","screen","storage"]`, `streamHosts: "any"`, `liveStreamHosts: "any"`, `fetchHosts: "any"`, `hosts: ["playlatam.site","api.entrada-sur.workers.dev","pelotalibretv.net.pe"]`, and two sealed-secret declarations of the same bytes (one `{use:"cipher-key"}`, one plain header secret) scoped to `playlatam.site` — exact seal syntax from `origin/main` README secrets §.
- [ ] **Step 3:** Write `package.json` with MegaVideo's `build` (esbuild `src/plugin.js` → `plugin.js`) and `test` (`node --import ./test/preload.mjs --test test/*.test.mjs`) scripts; `esbuild` devDep.
- [ ] **Step 4:** `src/plugin.js` stub: `kino.register({...})` minimal no-op so it bundles. Copy `kino.d.ts` from `origin/main` docs.
- [ ] **Step 5:** Run `npm install`, `npm run build`. Expected: `plugin.js` written, no error.
- [ ] **Step 6:** Run `node <sdk>/validate.mjs .`. Expected: valid, and "No aparecerá en la búsqueda de Kino".
- [ ] **Step 7:** Commit (`feat: scaffold Epic+ TV plugin`).

## Task 2: CIF1 decode (`sha256-ctr` + gunzip)

**Files:**
- Create: `src/api/cif1.js`, `test/cif1.test.mjs`, `test/preload.mjs` (mock `kino.crypto`), `test/helpers.mjs`
- Reference: `C:\dev\epic_client.py` lines 53-76 (format only; not the secret)

**Interfaces:**
- Produces: `async function decryptCif1(bytes: Uint8Array, key: CipherKey): Promise<any>` — strips `"CIF1"`, nonce = next 12 bytes, keystream `sha256-ctr` (iv = nonce, counter `{bytes:4, endian:"little", start:0}`) XOR the rest, `gunzip` if gzip-magic, `JSON.parse`. `key` is the sealed cipher-key handle (opaque).
- Consumes: `kino.crypto.decrypt({cipher:"sha256-ctr", key, iv, data, counter})` and `kino.crypto.gunzip` from `origin/main`.

- [ ] **Step 1:** In `test/preload.mjs`, mock `globalThis.kino.crypto` with a JS `sha256-ctr` (reuse the spec's reference algorithm) and a real `gunzip` (node `zlib`), so `decryptCif1` is testable off-device. In `test/helpers.mjs`, a `cif1(obj, key)` encoder (gzip + sha256-ctr + `"CIF1"`+nonce) for round-trips.
- [ ] **Step 2:** Write `test/cif1.test.mjs`: `decryptCif1(cif1({a:1,list:[1,2]}, K), K)` deep-equals `{a:1,list:[1,2]}`; a non-gzip CIF1 body (plain JSON under the keystream) also parses; a truncated body throws. Use a dummy 32-byte `K`, never the real secret.
- [ ] **Step 3:** Run `npm test -- test/cif1.test.mjs`. Expected: FAIL (module missing).
- [ ] **Step 4:** Implement `src/api/cif1.js`.
- [ ] **Step 5:** Run the test. Expected: PASS.
- [ ] **Step 6:** Commit.

## Task 3: Epic API client (register, fetch, CIF1, fallback, cred recovery)

**Files:**
- Create: `src/api/epic.js`, `test/epic.test.mjs`
- Reference: `C:\dev\epic_client.py` lines 33-45 (hosts/fallbacks), 87-165 (headers, api_get, registrar, parse cred)

**Interfaces:**
- Consumes: `decryptCif1` (Task 2); `kino.fetch(url,{method,headers,connectTo,...})`, `kino.storage`, `kino.secret(...)` sealed handles.
- Produces:
  - `async function aparato(): Promise<string>` — stored 8-hex device id, generated once.
  - `async function apiGet(path: string): Promise<any>` — adds `X-Cred`+`X-Aparato`, tries hosts in order (primary, workers.dev, then the 4 IPv4s via `connectTo`), decodes CIF1 (except `/resolve`), and on an auth-looking failure clears `cred`, re-registers once, retries once.
  - `async function register(): Promise<string>` — `GET /registrar` with sealed `X-Llave` + `X-Aparato`; parse `X-Cred` matching `/[\w-]+\.[\w-]+\.\d+\.[0-9a-f]{64}/` from plain, CIF1, or `{cred}`; store and return it.
  - `const FALLBACKS: string[]` and `const IPV4_FALLBACKS: string[]`.

- [ ] **Step 1:** Write `test/epic.test.mjs` with a mocked `kino.fetch` queue: (a) `register()` parses a cred from a plain-text body, from a CIF1 body, and from `{cred}`; rejects a body with no cred-shaped token. (b) `apiGet` on a 1st-call auth failure re-registers and retries once, then succeeds (asserts exactly one re-register). (c) when the primary host throws, `apiGet` moves to workers.dev then to an IPv4 with a `connectTo` option set to that IP (assert the fetch options). (d) `aparato()` returns a stored id on the 2nd call equal to the 1st.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement `src/api/epic.js`. Query strings for `/menu`,`/canales`,`/paises`,`/cuenta` copied from `epic_client.py`. `/resolve` returns plain JSON (no CIF1 decode).
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit.

## Task 4: Agenda transform (`/menu` → hero + rows, cached)

**Files:**
- Create: `src/data/agenda.js`, `test/agenda.test.mjs`, `test/fixtures/menu.json` (a de-identified capture; no secret)
- Reference: `epic_client.py` 178-234 (menu shape).

**Interfaces:**
- Consumes: `apiGet` (Task 3), `kino.storage`.
- Produces:
  - `async function loadAgenda(now: number): Promise<Agenda>` — `apiGet('/menu?...')`, cached in `kino.storage` under a key with a 5-minute TTL (`now` drives expiry; builder may tune).
  - `function heroEvent(a: Agenda): Event | null`, `function rows(a: Agenda): Row[]` — rows "En vivo ahora", "Próximos", then one per `deporte`/`filtro_liga`; drops `oculto`, `ended`, `sin_link`; image paths starting `/` get the host prefix.
  - Types `Event`, `Row`, `Agenda` (document fields used).

- [ ] **Step 1:** Save `test/fixtures/menu.json` from a live capture (public catalog data only). Write `test/agenda.test.mjs`: `rows(loadAgenda)` excludes an `oculto`/`ended`/`sin_link` event; "En vivo ahora" holds only `t_ahora` events; a sport row is titled by `deporte`; a `/`-relative crest URL is host-prefixed; a 2nd `loadAgenda` within TTL does not call `apiGet` again (assert call count), after TTL it does.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement `src/data/agenda.js`.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit.

## Task 5: Channels transform (`/canales` → categories + channels)

**Files:**
- Create: `src/data/channels.js`, `test/channels.test.mjs`, `test/fixtures/canales.json`
- Reference: `epic_client.py` 235-240; `/canales` returns `{canales, pais_completo, tiras, conteo_pais, pais_ip}`.

**Interfaces:**
- Consumes: `apiGet` (Task 3).
- Produces:
  - `async function categories(): Promise<{id,name,count}[]>` — countries from `pais_completo`/`conteo_pais`, `pais_ip` first.
  - `async function channelsOf(categoryId): Promise<LiveItem[]>` — that country's channels as `kind:"live"` items (id, title, logo via host-prefixed URL).
  - `async function searchChannels(query): Promise<LiveItem[]>`.

- [ ] **Step 1:** Write `test/channels.test.mjs` against the fixture: `categories()` lists the countries with counts and puts `pais_ip` first; `channelsOf(cc)` returns that country's channels as live items with host-prefixed logos; `searchChannels` matches by name case-insensitively.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement `src/data/channels.js`.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit.

## Task 6: Resolve + Opción 1/2/3 (embed → stream, multi-source live)

**Files:**
- Create: `src/resolve.js`, `test/resolve.test.mjs`
- Reference: `epic_client.py` 245-299 (`resolve`, `opciones`, `play`).

**Interfaces:**
- Consumes: `apiGet` (Task 3) for `/resolve?url=<embed>` → `{stream, ref, tipo}`.
- Produces:
  - `function options(ev_or_channel): {n, label, embed}[]` — Opción 1 = `url`/principal, then `respaldos`/`cocinas`, labelled "Opción 1/2/3".
  - `async function resolvePlay(options): Promise<LiveSource[]>` — resolves in order, the first that yields a `stream` is the playable; returns all resolvable ones as Kino `kind:"live"` switchable sources (`{url, headers:{Referer, User-Agent: UA_WEB}, label}`), primary first; throws only if none resolve.

- [ ] **Step 1:** Write `test/resolve.test.mjs` with mocked `/resolve`: 3 options, Opción 1 fails to resolve, 2 and 3 succeed → `resolvePlay` returns [2,3] with 2 first and the Referer/UA headers set; all 3 fail → throws; `options()` labels and orders principal before backups.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement `src/resolve.js`. `UA_WEB` constant from the spec.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit.

## Task 7: Home capability (Cine UI) wiring

**Files:**
- Create: `src/ui/shell.js`, `src/ui/hero.js`, `src/ui/rows.js`, `src/ui/art.js`, `src/brand.js`, `src/i18n.js`, `src/home.js`, `test/home.test.mjs`
- Reference (adapt, don't copy blind): MegaVideo `src/ui/{shell,hero,rows,art,brand}.js`, `src/data/home.js`.

**Interfaces:**
- Consumes: `heroEvent`/`rows` (Task 4), `resolvePlay`/`options` (Task 6), `i18n`.
- Produces: the `home` capability handlers Kino calls (home view model + navigation to an event's options and to the channels zone). Event tap → `resolvePlay` → Kino live player with the switchable sources.

- [ ] **Step 1:** Write `test/home.test.mjs`: the home view model has a hero from `heroEvent`, the expected rows, a "Canales por país" entry that targets the channels zone, and localized titles (ES default, EN when the app language is en). Mock `kino` UI calls as MegaVideo's tests do.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement the UI modules + `src/home.js`, restyled with Epic's brand. Reuse MegaVideo component shapes; strip catalog-only logic.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit.

## Task 8: Channels capability (native live) wiring

**Files:**
- Create: `src/channels.js`, `test/channels-cap.test.mjs`
- Reference: `origin/main` README `channels` capability (`liveCategories`/`liveChannels`/`liveSearch`/`guide`), `kind:"live"` items.

**Interfaces:**
- Consumes: `categories`/`channelsOf`/`searchChannels` (Task 5), `resolvePlay` (Task 6).
- Produces: the `channels` capability handlers: `liveCategories` → Task 5 categories; `liveChannels({categoryId,cursor})` → that country's items; `liveSearch(query)`; `guide` thin now/next from the agenda (builder: minimal if Epic lacks EPG). Channel play resolves its embed via Task 6.

- [ ] **Step 1:** Write `test/channels-cap.test.mjs`: `liveCategories` returns the countries; `liveChannels` of one country returns its live items; `liveSearch` filters; a channel's play path calls `resolvePlay`.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement `src/channels.js`; register the capability in `src/plugin.js`.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit.

## Task 9: Plugin entry, registration lifecycle, i18n completeness

**Files:**
- Modify: `src/plugin.js`; Create: `test/plugin.test.mjs`
- Reference: MegaVideo `src/plugin.js` registration shape.

**Interfaces:**
- Consumes: all capability modules (home, channels, resolve, screen), `src/api/epic.js` `register`/`aparato`.
- Produces: `kino.register({...})` wiring every capability; a lazy first-run that ensures `aparato` + `cred` before the first `apiGet`; a small `screen` for "Cuenta" only if `/cuenta` returns something useful (else omitted).

- [ ] **Step 1:** Write `test/plugin.test.mjs`: registering exposes home + channels + resolve; the first data call triggers `register()` once when no cred is stored; every user-facing string has an ES and EN entry (assert `i18n` keys parity, like MegaVideo's string tests).
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement the wiring + i18n entries.
- [ ] **Step 4:** Run `npm test` (whole suite). Expected: PASS.
- [ ] **Step 5:** `npm run build`; `node <sdk>/validate.mjs .` still valid + "No aparecerá…". Commit.

## Task 10: Device smoke test (Samsung) + repo presentation

**Files:**
- Modify: `README.md`; no source change expected.

**Interfaces:** none (manual verification on the device from Task-2..9 deliverables).

- [ ] **Step 1:** Install the built plugin into Kino Light on the Samsung (`192.168.2.30:5555`) by its address/import path (per README "Importar plugin"); approve the red host sheet.
- [ ] **Step 2:** Verify on device: the Cine home shows today's agenda with a hero and sport rows; an event plays and Opción 2/3 switch; the channels zone lists countries and a channel plays; the plugin registered itself (no paste). Capture a screenshot for the owner.
- [ ] **Step 3:** Set the GitHub repo topic `kino-plugin`, description, and social image (owner does the web-only social preview). Confirm `discoverable:false` keeps it out of search.
- [ ] **Step 4:** Commit any README/presentation fixes. Report the `xuper-plugin/kino-plugin-epic-tv` address to the owner to install and test.

---

## Self-review notes

- **Spec coverage:** both zones (Tasks 4/7 home-agenda, 5/8 channels), self-registration (Task 3/9), CIF1 (Task 2), sealed secret (Task 1), connectTo fallback (Task 3), Opción 1/2/3 + /resolve (Task 6), discoverable:false & repo presentation (Tasks 1/10), ES+EN (Task 9). The `/cuenta` screen is explicitly optional (Task 9).
- **Review Focus:** each of the five lines is pinned to a task's tests (Tasks 3,3,4,6,4).
- **Secret safety:** the real SECRET is only a sealed declaration in `kino-plugin.json`; tests use dummy keys; fixtures are public catalog data.
- **Proportion:** plan carries interfaces and test intent, not bodies; implementers write idiomatic JS and reuse MegaVideo component shapes.
