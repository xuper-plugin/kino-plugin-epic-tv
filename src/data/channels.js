import { canales } from "../api/epic.js";
import { hostUrl } from "./agenda.js";

const KEY = "channels.canales";
const TTL = 600000; // 10 min

/**
 * @typedef {Object} LiveItem
 * @property {string} id
 * @property {string} title
 * @property {string} logo host-prefixed ("" if none)
 * @property {Object} ref raw Epic channel (url, respaldos, ... for playback)
 */

async function load() {
  const c = kino.storage.get(KEY);
  if (c) { try { const s = JSON.parse(c); if (Date.now() - s.storedAt < TTL) return s.data; } catch (_) { /* refetch */ } }
  const data = await canales();
  kino.storage.set(KEY, JSON.stringify({ storedAt: Date.now(), data }));
  return data;
}

const toItem = (c) => ({ id: c.id, title: c.name, logo: hostUrl(c.logo) || "", ref: c });
const title = (s) => s.toLowerCase().replace(/(^|\s)\S/g, (m) => m.toUpperCase());
const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Countries from conteo_pais: pais_ip first, the rest by count desc (then code). @returns {Promise<{id:string,name:string,count:number}[]>} */
export async function categories() {
  const d = await load();
  const folder = {};
  for (const c of d.canales || []) if (c.folder && !folder[c.pais]) folder[c.pais] = c.folder;
  return Object.entries(d.conteo_pais || {})
    .map(([id, count]) => ({ id, name: folder[id] ? title(folder[id]) : id, count }))
    .sort((a, b) => (b.id === d.pais_ip) - (a.id === d.pais_ip) || b.count - a.count || (a.id < b.id ? -1 : 1));
}

/** @returns {Promise<LiveItem[]>} */
export async function channelsOf(categoryId) {
  const d = await load();
  return (d.canales || []).filter((c) => c.pais === categoryId).sort((a, b) => a.orden - b.orden).map(toItem);
}

/** @returns {Promise<LiveItem[]>} */
export async function searchChannels(query) {
  const q = fold(query || "");
  const d = await load();
  return (d.canales || []).filter((c) => fold(c.name || "").includes(q)).map(toItem);
}
