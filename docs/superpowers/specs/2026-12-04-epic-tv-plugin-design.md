# Epic+ TV — Kino plugin design

Date: 2026-12-04. Status: draft for approval.

## Intent and why

Bring the Epic source (live sports TV for Latin America, reverse-engineered in `C:\dev\epic_client.py`)
into Kino as a plugin named **Epic+ TV**, wearing the polished "Cine" look of the MegaVideo plugin.
The owner wants their own source inside Kino, presentable and installable, but **not** listed in Kino's
community search. The plugin is private-by-address: `kino-plugin.json` sets `"discoverable": false`.

Epic has two axes the design must serve, and the owner asked for **both**:
1. an **agenda** of the day's live sports events (~38/day: time, league, teams, featured flag,
   `senal` ok/sin_link, and one or more signals), and
2. a flat list of **~184 TV channels** grouped by country.

## Goals

- A "Cine"-style **home** that is the day's agenda: a hero for the featured/live event with team
  crests, then rows ("En vivo ahora", "Próximos", by sport/league), and a row that enters the channels.
- A **channels** browser over the ~184 channels, by country, through Kino's **native live-channel
  capability** (`channels`), so the channels also appear in Kino's own "En vivo" tab with its search
  and guide.
- Events and channels **play through Kino's player** as `kind:"live"` items; each event offers its
  signals as **Opción 1 / 2 / 3** backups.
- The plugin **registers itself**: it obtains its own `X-Cred` with no manual capture and no value the
  person must paste.
- The Epic **SECRET never appears in clear** in `plugin.js`.
- All user-facing text localized **Spanish + English**; developer-facing text English.

## Non-goals

- No static release catalog (MegaVideo keeps its catalog in a GitHub release; Epic's agenda is live and
  changes daily, so it is fetched each session and cached briefly, never shipped).
- No VOD, no episodes, no TMDB enrichment.
- No own server of any kind (Kino's project rule): everything runs in the plugin against Epic directly.
- Not listed in Kino's community search (`discoverable: false`).

## Anti-goals (what would make this a failure even if it "works")

- The SECRET readable in the shipped `plugin.js`.
- The person made to paste a credential, a device id, or anything, to watch TV.
- A home that looks like a movie catalog of dead cards (ended or `sin_link` events dominating).
- Channels that only live inside the plugin and not in Kino's native "En vivo" tab.

## Constraints

- **apiVersion 35** (Kino 0.9.95): needs `kino.crypto` cipher `"sha256-ctr"`, `kino.crypto.xor`, and
  `kino.fetch`'s `connectTo` — all landed on `origin/main` (commit `d99c3769c`). The plugin declares
  `"apiVersion": 35`. Build against `origin/main`'s docs/contract: the local `C:\dev\kino-app` checkout
  (a different branch) does not yet have these; do not model from it.
- **Verified live (2026-12-04):** a plain `GET /registrar` with `X-Llave=<SECRET>`, a fresh random
  `X-Aparato`, `X-App-Version=186` and no `X-Cred` **does** return a parseable `X-Cred`
  (`<f1>.<id>.<ts>.<hmac>`), and `/menu` with it returned 38 events. So self-registration is buildable
  inside the plugin; `epic_client.py`'s docstring doubt about reading the cred from device prefs is
  obsolete. (`sha256-ctr` keystream `SHA256(key||iv||counter)`, 32-byte blocks, counter
  `{bytes:4, endian:"little", start:0}` is a byte-for-byte match to CIF1.)
- **CIF1 wire format** (from `epic_client.py`): `"CIF1"` + 12-byte nonce + ciphertext. Decryption is the
  `sha256-ctr` keystream `SHA256(SECRET || nonce || uint32_LE(n))` XOR the data, block n = 32 bytes; the
  result is gzip, then JSON. `/registrar`'s response and every API body use it.
- **Auth**: `X-Aparato` (a device id the plugin invents once and stores) + `X-Cred` (issued by
  `GET /registrar` with `X-Llave=<SECRET>`, `X-Aparato`, `X-App-Version=186`, no `X-Cred`). The `X-Cred`
  shape is `<f1>.<id>.<ts>.<hmac>` with a 64-hex hmac; it appears to be long-lived.
- **Hosts**: API at `https://playlatam.site`, with 4 fallback IPs that serve a valid cert for that host.
  Signals resolve through `pelotalibretv.net.pe` and TikTok/other CDNs. So `fetchHosts: "any"` and
  `liveStreamHosts: "any"` (approved in red by the person on install), plus `connectTo` to the fallback
  IPs keeping SNI/Host/cert of `playlatam.site`.
- **Playback**: signals are HLS behind an embed page; play with a web User-Agent and a `Referer`.
- **Images**: channel logos and country flags are static and public (no `X-Cred`).

## Approaches considered

**A. Fully custom web UI for everything (home + channels), like MegaVideo does for its catalog.**
Reuses the Cine components for both zones; channels drawn by the plugin. Rejected as the primary path
for channels: it would duplicate Kino's live-channel UI (categories, search, guide) and keep the 184
channels out of Kino's native "En vivo" tab — directly against a goal.

**B. Native-only (no custom home): expose events and channels through the `channels` capability and
Kino's live UI, no Cine home.** Least code. Rejected: loses the "Cine" look that is the whole point, and
Kino's live UI has no hero/agenda-by-sport shape.

**C. Hybrid (chosen).** Custom "Cine" home for the agenda (reusing MegaVideo's `shell`/`hero`/`rows`/
`art`/`brand`), **and** the ~184 channels through Kino's native `channels` capability. Events and
channels are `kind:"live"` items played by Kino. This is more surface than A or B but is the only one
that meets both goals: the polished agenda home and channels inside Kino's own "En vivo".

Chosen: **C**. It costs an extra capability wired up, bought by meeting both goals the owner set.

## The two zones

### Zone 1 — Inicio (Cine look): the day's agenda

- Data: `GET /menu` (needs `X-Cred`), cached in `kino.storage` for a short TTL (proposed 5 min, the
  builder may tune). Shape already captured: `events[]` with `id, hour, date, description, country`
  (actually the league/sport label), `senal` (`ok`/`sin_link`), `channels[]` ({name, url}), `cocinas`,
  `ended`, `aviso` ({titulo, texto}), `dibujo` (crest art), `deporte`, `filtro_liga`, `destacado`,
  `regiones`, `orden`, `oculto`, plus `t_ahora/t_proximo/t_jugado` timing and menu-level `zona_hora`,
  `regiones`, `caja_canal`, `modos`.
- Hero: the `destacado` (or live-now) event, team crests from `dibujo` over a backdrop.
- Rows: "En vivo ahora" (`t_ahora`), "Próximos" by hour, then a row per sport/league (`deporte` /
  `filtro_liga`). A final row "Canales por país" enters Zone 2.
- `oculto` events are dropped; `sin_link`/`ended` are de-emphasized (shown dimmed at the end, or hidden
  — builder's call, leaning hidden for `ended`).
- Tapping an event → its signals as **Opción 1 / 2 / 3** (from `channels[]`; `cocinas` are alternate
  back-ends for the same signal). See "Opción 1/2/3 behavior" below.

### Opción 1/2/3 behavior (owner's call, settled for "best design")

`channels[]`/`cocinas[]` hold **embed** URLs, not streams; each must pass through `GET /resolve?url=
<embed>` (plain JSON `{stream, ref, tipo}`, not CIF1) to get the real m3u8 + `Referer`, re-resolved per
play (`epic_client.py` `resolve()`/`play()`). The Python *races* the options and plays the first that
resolves.

Chosen (best of both): the plugin resolves the options **in order** and plays the first working one
immediately (fast start, no dead-link menu), **and** exposes all of an event's signals as the live
panel's switchable **sources/servers** (Kino's `kind:"live"` multi-source list), so if a stream dies
mid-match the person switches to Opción 2/3 without leaving. This is the owner's to overturn (e.g. "just
show a picker, no auto-play"); flagged in the handover.

### Zone 2 — Canales: the ~184 channels, native

- Through the `channels` capability: `liveCategories()` = the countries (`/canales` returns `canales`,
  `pais_completo`, `tiras`, `conteo_pais`, `pais_ip`); `liveChannels({categoryId})` = that country's
  channels; `liveSearch` and `guide` wired where Epic has the data (guide likely minimal).
- Each channel is a `kind:"live"` item; logo via the static image URL.
- Reached both from Kino's native "En vivo" tab and from the home's "Canales por país" row.

## Registration and decryption flow (inside the plugin)

1. On first need, if `kino.storage` has no `aparato`, generate one (8 random hex, like the Python) and
   store it.
2. If no stored `cred`, `GET https://playlatam.site/registrar` via `kino.fetch` with headers
   `X-Llave=<sealed SECRET, unsealed to the header>`, `X-Aparato`, `X-App-Version=186`, app UA. Parse the
   `X-Cred` from the response: it may be plain text, CIF1-encrypted, or JSON `{cred}`; accept the first
   value matching `<f1>.<id>.<ts>.<hmac>` (64-hex hmac). Store it.
3. Every API call sends `X-Cred` + `X-Aparato`; bodies are CIF1 — decode with `kino.crypto`:
   `sha256-ctr` keystream (sealed cipher-key, iv = the 12-byte nonce, little-endian 4-byte counter) XOR
   the ciphertext, then `gunzip` (apiVersion 13), then JSON. Note `/resolve` answers **plain JSON**, not
   CIF1 — don't decode it.
4. **Cred recovery (builder call):** the exact dead-cred signal from Epic is unverified ("appears
   long-lived"). So treat any API call that comes back non-OK, unparseable, or as a CIF1/JSON error as a
   possible dead cred: clear the stored `cred`, re-register once (step 2), retry the call once. Keep
   `aparato`. This is defensive and costs one extra round-trip on a real failure; if the owner later
   learns the true signal (e.g. 401/403), narrow it.
5. If `playlatam.site` fails to connect, retry against each fallback **IPv4** with `kino.fetch`'s
   `connectTo` (cert/SNI/Host stay `playlatam.site`). `FALLBACK_HOSTS` also lists a hostname
   (`api.entrada-sur.workers.dev`): that one is an ordinary fetch (connectTo takes only an IPv4) and is
   added to the manifest `hosts`; order it last.

## Security

- The Epic `SECRET` is sealed and never written in clear in `plugin.js`; Kino substitutes it at the
  fetch/crypto boundary and delivers it only to the declared Epic hosts. It needs **two sealed
  declarations of the same bytes**, because the contract forbids one seal doing both jobs: a typed
  `{use:"cipher-key"}` secret is the `sha256-ctr` key in `kino.crypto` but is refused in `kino.fetch`,
  while a plain secret is injected as the `X-Llave` header but can't be a non-AES crypto key. So: one
  typed cipher-key (for decryption), one plain header secret (for `X-Llave` on `/registrar`).
- Threat model (owner's words): keep it off a casual reader of the plugin, not from someone with root —
  that is accepted.
- `X-Cred` and `X-Aparato` live in `kino.storage`, per device; they are not code and not secrets to seal.
- Playback hosts are wide (`any`) by necessity (CDNs); the person approves that in red on install.

## Build / tooling

- Repo `xuper-plugin/kino-plugin-epic-tv` (like `kino-plugin-megavideo`), under
  `C:\dev\xuper-plugin\`. Commits/push **only** as `xuper-plugin`
  (`335105665+xuper-plugin@users.noreply.github.com`), no Claude footer.
- `src/` → `plugin.js` with esbuild, mirroring MegaVideo's layout; reuse its UI components, restyled
  with Epic's brand color.
- `kino-plugin.json`: `id: epic-tv`, name "Epic+ TV", `apiVersion: 35`, `discoverable: false`,
  capabilities `home`, `screen`, `resolve`, `channels`, `storage`, (crypto/secret are implicit),
  `streamHosts: "any"`, `fetchHosts: "any"`, hosts = Epic + signal hosts it knows, sealed secret
  declaration for the SECRET and its declared hosts.
- GitHub repo gets the `kino-plugin` topic, a description, and an icon image; the manifest still says
  `discoverable: false` (checked with `node sdk/validate.mjs .` → "No aparecerá en la búsqueda de Kino").

## Left to the builder

- Exact TTL for the agenda cache; whether `ended` events are hidden vs dimmed.
- Exact mapping of `deporte`/`filtro_liga` into row titles (localized).
- Whether `guide` carries real EPG data or is a thin now/next from the agenda.
- The `/cuenta` endpoint: surfaced on a small "Cuenta" screen only if it returns something useful;
  otherwise skipped (not a goal).
- Exact fallback-IP list and retry order (from `epic_client.py` `FALLBACK_HOSTS`).
- Reuse vs. fork of each MegaVideo UI component.
