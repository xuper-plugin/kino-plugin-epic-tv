import { resolve, isEpicHost, playHeaders } from "./api/epic.js";

export const UA_WEB = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

// Accepts an event (channels + cocinas) or a channel (url + respaldos).
export function options(src) {
  if (!src) return [];
  const raw = [
    ...(src.channels || []),
    ...(src.cocinas || []).flatMap((c) => c.canales || []),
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
    out.push({ n, label: "Opción " + n, embed: x.url, meta });
  }
  return out;
}

// Epic rate-limits (429) after a dozen quick requests, so resolve options one at a time and
// return the FIRST that yields a stream (like the Python client's play()), instead of pre-resolving
// every backup. Stop on a 429 (more requests would also be refused), and cap attempts so a dead
// event with many sources can't storm the server.
const MAX_TRIES = 6;
export async function resolvePlay(opts, resolveFn = resolve) {
  let lastErr;
  let tries = 0;
  for (const o of opts || []) {
    if (tries++ >= MAX_TRIES) break;
    try {
      const r = await resolveFn(o.embed);
      if (r && r.stream) {
        const headers = isEpicHost(r.stream) ? await playHeaders() : { ...(r.ref ? { Referer: r.ref } : {}), "User-Agent": UA_WEB };
        return [{ url: r.stream, label: o.label, headers }];
      }
      // A dead source decrypts to {error: "..."}: log Epic's reason (and the embed host) so a failure says why.
      const why = (r && (r.error || r.mensaje || r.message)) || JSON.stringify(r).slice(0, 120);
      try { kino.log(`resolve ${o.label} (${String(o.embed).replace(/^https?:\/\/([^/]+).*/, "$1")}): ${why}`); } catch { /* no log */ }
    } catch (e) {
      lastErr = e;
      if (e && /\bHTTP (429|5\d\d)\b/.test(String(e.message))) break; // limited, or Epic down on every host
    }
  }
  throw new Error("No playable source: no option resolved to a stream" + (lastErr ? " (" + lastErr.message + ")" : ""));
}

/** Sources → Kino's KinoStream: the first plays, the rest are switchable alternatives. Throws if none. */
export function toStream(list) {
  if (!list || !list.length) throw new Error("No playable source");
  const pick = (s) => ({ url: s.url, headers: s.headers, label: s.label });
  const [first, ...rest] = list;
  return { ...pick(first), alternatives: rest.map(pick) };
}
