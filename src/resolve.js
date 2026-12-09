import { resolve, isEpicHost, playHeaders } from "./api/epic.js";
import { resolveReceta } from "./receta.js";

export const UA_WEB = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

const HEX32 = /^[0-9a-f]{32}$/i;
/** Epic's resolve for a ClearKey DASH/HLS source returns key_id + key (each 16 bytes = 32 hex); Kino plays
 * it when the stream carries `drm: {type:"clearkey", keys:{[keyId]:key}}` and the manifest declares `drm`. */
export function clearkeyOf(r) {
  if (r && HEX32.test(r.key_id || "") && HEX32.test(r.key || "")) {
    return { type: "clearkey", keys: { [r.key_id.toLowerCase()]: r.key.toLowerCase() } };
  }
  return null;
}
const hostOf = (u) => String(u || "").replace(/^https?:\/\/([^/]+).*/, "$1");
const log = (m) => { try { kino.log(m); } catch { /* no log */ } };

// Accepts an event (channels + cocinas) or a channel (url + respaldos).
export function options(src) {
  if (!src) return [];
  const raw = [
    ...(src.channels || []),
    // Carry each cocina's recipe id/mode onto its channels: a `raspar-receta` source is resolved client-side
    // (the VPS can't reach DaddyLive), not via /resolve.
    ...(src.cocinas || []).flatMap((c) => (c.canales || []).map((x) => ({ ...x, _recetaId: c.receta_id, _modo: c.modo }))),
    ...(src.url ? [src] : []),
    ...(src.respaldos || []),
  ];
  const seen = new Set();
  const out = [];
  for (const x of raw) {
    if (!x || !x.url || seen.has(x.url)) continue;
    seen.add(x.url);
    const n = out.length + 1;
    const meta = {};
    for (const k of ["name", "fuente", "marca"]) if (x[k]) meta[k] = x[k];
    const recipe = x._modo === "raspar-receta" && x._recetaId ? { modo: x._modo, recetaId: x._recetaId } : {};
    out.push({ n, label: "Opción " + n, embed: x.url, meta, ...recipe });
  }
  return out;
}

// Epic rate-limits (429) after a dozen quick requests, so resolve options one at a time and
// return the FIRST that yields a stream (like the Python client's play()), instead of pre-resolving
// every backup. Stop on a 429 (more requests would also be refused), and cap attempts so a dead
// event with many sources can't storm the server.
const MAX_TRIES = 6;

// Kino re-calls resolve(ref) when a live stream fails (a dead source) AND when its token expires (DaddyLive tokens
// last ~300 s), with no hint of which it is. Track, per event, the options already handed out so a QUICK re-resolve
// ADVANCES to the next option (the one we gave failed, e.g. an HLS that opened then source-errored, so the player
// never reaches the clearkey source further down). A re-resolve that comes long AFTER the last one means the stream
// played a while and its token expired: start over, so the working option re-runs and re-scrapes a fresh token.
// shortcut: the window assumes a stream that lasted < RETRY_WINDOW_MS was broken and a longer one was playing — true
// for DaddyLive (token ~300 s, loop re-resolves every ~10 s). Upgrade if Kino ever passes the attempt/reopen reason.
const RETRY_WINDOW_MS = 25000;
const handedOut = new Map(); // eventId -> { at:number, used:Set<embed> }
export function __resetHandedOut() { handedOut.clear(); }

export async function resolvePlay(opts, resolveFn = resolve, resolveRecetaFn = resolveReceta, eventId = null) {
  let rec = null;
  if (eventId != null) {
    const now = Date.now();
    rec = handedOut.get(eventId);
    if (!rec || now - rec.at > RETRY_WINDOW_MS) { rec = { at: now, used: new Set() }; handedOut.set(eventId, rec); }
    rec.at = now;
  }
  let lastErr;
  let tries = 0;
  const list = opts || [];
  log(`[epic] resolve: ${list.length} option(s)`);
  for (const o of list) {
    if (rec && rec.used.has(o.embed)) continue; // handed out this cycle; its stream failed, so try the next one
    if (tries++ >= MAX_TRIES) break;
    try {
      // A raspar-receta source (DaddyLive/bluetier) is scraped on the client; the rest ask Epic's /resolve.
      const r = o.recetaId ? await resolveRecetaFn(o.embed, o.recetaId) : await resolveFn(o.embed);
      if (r && r.stream) {
        if (rec) rec.used.add(o.embed);
        const headers = isEpicHost(r.stream) ? await playHeaders() : { ...(r.ref ? { Referer: r.ref } : {}), "User-Agent": UA_WEB };
        const drm = clearkeyOf(r);
        log(`[epic] play ${o.label} (${hostOf(r.stream)}) tipo=${r.tipo || "?"} drm=${drm ? "clearkey" : "no"}`);
        return [{ url: r.stream, label: o.label, headers, ...(drm ? { drm } : {}) }];
      }
      // A dead source decrypts to {error: "..."}: log Epic's reason (and the embed host) so a failure says why.
      const why = (r && (r.error || r.mensaje || r.message)) || JSON.stringify(r).slice(0, 120);
      log(`[epic] dead ${o.label} (${hostOf(o.embed)}): ${why}`);
    } catch (e) {
      lastErr = e;
      log(`[epic] error ${o.label} (${hostOf(o.embed)}): ${e && e.message}`);
      if (e && /\bHTTP (429|5\d\d)\b/.test(String(e.message))) break; // limited, or Epic down on every host
    }
  }
  if (rec) rec.used.clear(); // every option was tried this cycle: the next re-resolve starts over from the top
  throw new Error("No playable source: no option resolved to a stream" + (lastErr ? " (" + lastErr.message + ")" : ""));
}

/** Sources → Kino's KinoStream: the first plays, the rest are switchable alternatives. Throws if none. */
export function toStream(list) {
  if (!list || !list.length) throw new Error("No playable source");
  const pick = (s) => ({ url: s.url, headers: s.headers, label: s.label, ...(s.drm ? { drm: s.drm } : {}) });
  const [first, ...rest] = list;
  return { ...pick(first), alternatives: rest.map(pick) };
}
