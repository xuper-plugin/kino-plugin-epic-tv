import { resolve } from "./api/epic.js";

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

// resolveFn is injectable for tests.
export async function resolvePlay(opts, resolveFn = resolve) {
  const out = [];
  for (const o of opts || []) {
    try {
      const r = await resolveFn(o.embed);
      if (r && r.stream) out.push({ url: r.stream, label: o.label, headers: { ...(r.ref ? { Referer: r.ref } : {}), "User-Agent": UA_WEB } });
    } catch {}
  }
  if (!out.length) throw new Error("No playable source: no option resolved to a stream");
  return out;
}

/** Sources → Kino's KinoStream: the first plays, the rest are switchable alternatives. Throws if none. */
export function toStream(list) {
  if (!list || !list.length) throw new Error("No playable source");
  const pick = (s) => ({ url: s.url, headers: s.headers, label: s.label });
  const [first, ...rest] = list;
  return { ...pick(first), alternatives: rest.map(pick) };
}
