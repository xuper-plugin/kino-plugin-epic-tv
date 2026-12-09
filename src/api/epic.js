import { decryptCif1, fromB64 } from "./cif1.js";

const APP_VERSION = "186";
const UA_APP = "Dalvik/2.1.0 (Linux; U; Android 12; Redmi Note 9 Pro Build/SKQ1.211019.001)";
const DOMAIN = "https://playlatam.site";
const CRED_RE = /[\w-]+\.[\w-]+\.\d+\.[0-9a-f]{64}/;
const IPV4 = /^https:\/\/(\d{1,3}(?:\.\d{1,3}){3})$/;

export const FALLBACKS = [
  "https://playlatam.site",
  "https://api.entrada-sur.workers.dev",
  "https://85.121.177.8",
  "https://176.125.242.94",
  "https://101.99.95.193",
  "https://84.32.109.221",
];
export const IPV4_FALLBACKS = FALLBACKS.filter((h) => IPV4.test(h));

export async function aparato() {
  let id = kino.storage.get("aparato");
  if (!id) {
    id = "";
    for (let i = 0; i < 8; i++) id += Math.floor(Math.random() * 16).toString(16);
    kino.storage.set("aparato", id);
  }
  return id;
}

// Tries each host in order, once: a thrown fetch (network) or a 5xx (that host's backend down) moves to the next.
// Anything else answers, 429 included (Epic limits per IP, so every host would refuse too). All 5xx: the last one.
async function hostFetch(path, headers) {
  let last, down;
  for (const host of FALLBACKS) {
    const m = IPV4.exec(host);
    if (m && kino.fetchConnectTo !== true) continue;
    try {
      const resp = await kino.fetch((m ? DOMAIN : host) + path, { method: "GET", headers, ...(m ? { connectTo: m[1] } : {}) });
      if (resp.status < 500) return resp;
      down = resp;
    } catch (e) { last = e; }
  }
  if (down) return down;
  throw last || new Error("Epic: no host reachable");
}

const bytesOf = (resp) => fromB64(resp.base64());
const isCif1 = (b) => b.length > 4 && b[0] === 0x43 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x31;
const utf8 = (b) => new TextDecoder().decode(b);

let inflight = null;
// Single-flight: concurrent callers share one /registrar request.
export function register() {
  if (!inflight) inflight = doRegister().finally(() => { inflight = null; });
  return inflight;
}

async function doRegister() {
  const resp = await hostFetch("/registrar", {
    "X-Llave": kino.secret("epicHeader"),
    "X-Aparato": await aparato(),
    "X-App-Version": APP_VERSION,
    "User-Agent": UA_APP,
  });
  if (!resp.ok) throw new Error("Epic /registrar failed: HTTP " + resp.status);
  const bytes = bytesOf(resp);
  const texts = [utf8(bytes)];
  if (isCif1(bytes)) {
    try { texts.push(JSON.stringify(await decryptCif1(bytes, kino.secret("epicKey")))); } catch (_) { /* fall through */ }
  }
  for (const t of texts) {
    const m = CRED_RE.exec(t);
    if (m) { kino.storage.set("cred", m[0]); return m[0]; }
  }
  throw new Error("Epic /registrar returned no recognizable X-Cred");
}

class AuthError extends Error {}

async function attempt(path) {
  const cred = kino.storage.get("cred") || (await register());
  const resp = await hostFetch(path, { "X-Cred": cred, "X-Aparato": await aparato(), "X-Cif": "1", "User-Agent": UA_APP });
  if (resp.status === 401 || resp.status === 403) throw new AuthError("Epic " + path + ": HTTP " + resp.status);
  if (!resp.ok) throw new Error("Epic " + path + ": HTTP " + resp.status);
  try {
    // /resolve is CIF1-encrypted too (octet-stream), not plain JSON — decrypt like every other endpoint.
    const bytes = bytesOf(resp);
    return isCif1(bytes) ? await decryptCif1(bytes, kino.secret("epicKey")) : JSON.parse(utf8(bytes));
  } catch (e) {
    throw new AuthError("Epic " + path + ": bad body (" + e.message + ")");
  }
}

export async function apiGet(path) {
  try { return await attempt(path); } catch (e) {
    if (!(e instanceof AuthError)) throw e;
    kino.storage.remove("cred");
    await register();
    return attempt(path);
  }
}

const qs = (o) => Object.entries(o).map(([k, v]) => k + "=" + encodeURIComponent(v)).join("&");

export async function menu() {
  return apiGet("/menu?" + qs({ all: "1", recetas: "aparte", id: await aparato(), v: APP_VERSION, red: "wifi", m: "Python", idioma: "es", tz: "America/Bogota" }));
}
export const canales = () => apiGet("/canales?dev=0&v=" + APP_VERSION + "&recetas=aparte&forma=2");
export const paises = () => apiGet("/paises");
export async function cuenta(pais = "") { return apiGet("/cuenta?id=" + (await aparato()) + "&pais=" + encodeURIComponent(pais)); }
export const resolve = (embedUrl) => apiGet("/resolve?url=" + encodeURIComponent(embedUrl));
/** A raspar-receta cocina's recipe: `{receta:{pasos:[{busca}], ref, tipo, renueva}}` (plain JSON or CIF1). */
export const receta = (id) => apiGet("/receta?id=" + encodeURIComponent(id));

const EPIC_HOST_RE = new RegExp("^https?://(" + FALLBACKS.map((h) => h.replace(/^https?:\/\//, "").replace(/\./g, "\\.")).join("|") + ")(?:[:/]|$)");
/** True for Epic's own streams (perelman HLS lives on the API host and needs the API auth to fetch). */
export const isEpicHost = (url) => EPIC_HOST_RE.test(url || "");

/** Player headers for an Epic-hosted stream: its m3u8 needs X-Cred/X-Aparato, like every API call. */
export async function playHeaders() {
  const cred = kino.storage.get("cred") || (await register());
  return { "X-Cred": cred, "X-Aparato": await aparato(), "User-Agent": UA_APP };
}
