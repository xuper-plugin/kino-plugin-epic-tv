import { canales } from "../api/epic.js";
import { hostUrl } from "./agenda.js";

const TTL = 600000; // 10 min

// In-memory only (see agenda.js): the full canales blob (~138 KB) plus the menu overflows kino.storage's 256 KB.
let cache = null; // { storedAt, data }
export function __resetCache() { cache = null; }

/**
 * @typedef {Object} LiveItem
 * @property {string} id
 * @property {string} title
 * @property {string} logo host-prefixed ("" if none)
 * @property {Object} ref raw Epic channel (url, respaldos, ... for playback)
 */

async function load() {
  if (cache && Date.now() - cache.storedAt < TTL) return cache.data;
  const data = await canales();
  cache = { storedAt: Date.now(), data };
  return data;
}

const toItem = (c) => ({ id: c.id, title: c.name, logo: hostUrl(c.logo) || "", ref: c });
const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const NAMES = {
  AR: "Argentina", BO: "Bolivia", BR: "Brasil", CA: "Canadá", CL: "Chile", CO: "Colombia", CR: "Costa Rica",
  DO: "República Dominicana", EC: "Ecuador", ES: "España", GT: "Guatemala", HN: "Honduras", MX: "México",
  NI: "Nicaragua", PA: "Panamá", PE: "Perú", PR: "Puerto Rico", PY: "Paraguay", SV: "El Salvador",
  US: "Estados Unidos", UY: "Uruguay", VE: "Venezuela",
};

// Membership is `puestos` ({CC: order}); channels without it fall back to the comma list in `pais` (order = global orden).
const place = (c, cc) => (c.puestos ? (cc in c.puestos ? c.puestos[cc] : null) : String(c.pais || "").split(",").includes(cc) ? c.orden : null);
const members = (d, cc) => (d.canales || []).filter((c) => place(c, cc) !== null);

/** Countries from conteo_pais: pais_ip first, the rest by count desc (then code). count = channels channelsOf(id) returns. @returns {Promise<{id:string,name:string,count:number}[]>} */
export async function categories() {
  const d = await load();
  return Object.keys(d.conteo_pais || {})
    .map((id) => ({ id, name: NAMES[id] || id, count: members(d, id).length }))
    .sort((a, b) => (b.id === d.pais_ip) - (a.id === d.pais_ip) || b.count - a.count || (a.id < b.id ? -1 : 1));
}

/** @returns {Promise<LiveItem[]>} */
export async function channelsOf(categoryId) {
  const d = await load();
  return members(d, categoryId).sort((a, b) => place(a, categoryId) - place(b, categoryId)).map(toItem);
}

/** @returns {Promise<LiveItem[]>} */
export async function searchChannels(query) {
  const q = fold(query || "");
  const d = await load();
  return (d.canales || []).filter((c) => fold(c.name || "").includes(q)).map(toItem);
}
