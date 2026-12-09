import { receta as fetchReceta } from "./api/epic.js";
import { fromB64 } from "./api/cif1.js";
import { UA_WEB } from "./resolve.js";

const utf8 = (b) => new TextDecoder().decode(b);
// Embeds serve the m3u8 inside a JS string with "/" escaped as "\/"; the player needs the plain URL.
const unescapeSlash = (s) => String(s).replace(/\\\//g, "/");

/**
 * Resolve a `raspar-receta` cocina the way the original app does: the Epic VPS can't reach DaddyLive, so the
 * CLIENT runs the recipe. `GET /receta?id=` returns `{receta:{pasos:[{busca:<regex>}], ref, tipo}}`; fetch the
 * cocina embed with `Referer: ref`, apply each `busca` to the page, and the last capture is the stream URL.
 * Shaped like `/resolve`'s result (`{stream, tipo, ref}`) so resolvePlay's header/clearkey branch handles it.
 * shortcut: ignores `receta.renueva` (the token expires ~300 s), so a long match stops mid-stream and must be
 * re-opened; upgrade to refresh via `refresh_token.php` when Kino's player model can renew a live token.
 * @returns {Promise<{stream:string, tipo:string, ref:string}>}
 */
export async function resolveReceta(embed, recetaId, deps = {}) {
  const wrap = await (deps.fetchReceta || fetchReceta)(recetaId);
  const r = (wrap && wrap.receta) || wrap;
  if (!r || !Array.isArray(r.pasos) || !r.pasos.length) throw new Error("receta " + recetaId + ": no pasos");
  const ref = r.ref || "";
  const headers = { "User-Agent": UA_WEB, ...(ref ? { Referer: ref } : {}) };
  let cur = embed;
  for (const paso of r.pasos) {
    const resp = await kino.fetch(cur, { method: "GET", headers });
    if (!resp || !resp.ok) throw new Error("receta " + recetaId + ": embed HTTP " + (resp && resp.status));
    const html = utf8(fromB64(resp.base64()));
    if (!paso.busca) continue;
    const m = new RegExp(paso.busca).exec(html);
    if (!m) throw new Error("receta " + recetaId + ": paso no match");
    cur = unescapeSlash(m[1] != null ? m[1] : m[0]);
  }
  if (!/^https?:\/\//.test(cur)) throw new Error("receta " + recetaId + ": no stream url");
  return { stream: cur, tipo: r.tipo || "hls", ref };
}
