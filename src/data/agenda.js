import { menu } from "../api/epic.js";

const HOST = "https://playlatam.site";
const TTL = 300000; // 5 min

// In-memory only: menu (~109 KB) + channels (~138 KB) together blow kino.storage's 256 KB budget.
// The runtime lives across a screen session, so the every:{ms} tick still reuses this; a cold start refetches.
let cache = null; // { storedAt, menu }
export function __resetCache() { cache = null; }

/**
 * @typedef {Object} Event  Visible (not oculto/ended/sin_link) Epic event, normalized.
 * @property {string} id
 * @property {string} hour "HH:MM"
 * @property {string} titulo  title (falls back to description)
 * @property {string} description
 * @property {string[]} crests [escudo_local, escudo_visitante, ...dibujo urls], host-prefixed, empties dropped
 * @property {boolean} destacado
 * @property {boolean} live      t_ahora <= now < t_jugado (epoch seconds)
 * @property {boolean} upcoming  t_proximo <= now < t_ahora
 * @property {{clave:string,nombre:string,icono?:string}} deporte
 * @property {{clave:string,nombre:string,grupo?:string}} [filtro_liga]
 * @property {Object} ref raw Epic event (channels, cocinas, ... for playback)
 */
/**
 * @typedef {Object} Row
 * @property {"liveNow"|"upcoming"|"sport"} kind  fixed rows: UI localizes title by kind
 * @property {string} [key]   sport rows: deporte.clave
 * @property {string} [title] sport rows: Epic's deporte.nombre, untranslated
 * @property {Event[]} items
 */
/**
 * @typedef {Object} Agenda
 * @property {string} date
 * @property {string} zona_hora
 * @property {Event[]} events visible events, in Epic `orden`
 */

/** Host-prefix a "/"-relative image path; anything else is returned as is. */
export const hostUrl = (u) => (typeof u === "string" && u.startsWith("/") ? HOST + u : u);

// Timing ruling (differs from the brief): the captured t_* are epoch SECONDS, not minutes:
// t_proximo = upcoming window opens (start-30min), t_ahora = start, t_jugado = considered over (start+150min).
// live = t_ahora <= nowSec < t_jugado; upcoming = t_proximo <= nowSec < t_ahora.
const dibujoUrl = (e, ...types) => { for (const t of types) { const d = (e.dibujo || []).find((x) => x.tipo === t && x.url); if (d) return hostUrl(d.url); } return ""; };

function normalize(e, nowSec) {
  const live = e.t_ahora <= nowSec && nowSec < e.t_jugado;
  const upcoming = e.t_proximo <= nowSec && nowSec < e.t_ahora;
  const crests = [e.escudo_local, e.escudo_visitante, ...(e.dibujo || []).map((d) => d.url)].filter(Boolean).map(hostUrl);
  return {
    id: e.id, hour: e.hour, titulo: e.titulo || e.description, description: e.description, crests,
    destacado: !!e.destacado, live, upcoming,
    deporte: e.deporte, filtro_liga: e.filtro_liga, ref: e,
    liga: (e.filtro_liga && e.filtro_liga.nombre) || (e.deporte && e.deporte.nombre) || "",
    ligaLogo: dibujoUrl(e, "liga", "logo_grande") || e.escudo_local || "",
    liveMin: live ? Math.max(0, Math.floor((nowSec - e.t_ahora) / 60)) : null,
    startsInMin: upcoming ? Math.max(0, Math.ceil((e.t_ahora - nowSec) / 60)) : null,
  };
}

/** @returns {Promise<Agenda>} */
export async function loadAgenda(now) {
  let m;
  if (cache && now - cache.storedAt < TTL) m = cache.menu;
  if (!m) {
    m = await menu();
    cache = { storedAt: now, menu: m };
  }
  const events = (m.events || [])
    .filter((e) => !e.oculto && !e.ended && e.senal !== "sin_link")
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
    .map((e) => normalize(e, now / 1000));
  return { date: m.date, zona_hora: m.zona_hora, events };
}

/** @returns {Event|null} */
export function heroEvent(a) {
  const d = a.events.filter((e) => e.destacado);
  return d.find((e) => e.live) || d[0] || null;
}

const byHour = (x, y) => (x.hour < y.hour ? -1 : x.hour > y.hour ? 1 : 0);

/** The three agenda sections the live tab shows (matches the original app: Ahora / Próximos / Agenda). */
export function sections(a) {
  const ev = a.events;
  return [
    { kind: "ahora", items: ev.filter((e) => e.live) },
    { kind: "proximos", items: ev.filter((e) => e.upcoming).sort(byHour) },
    { kind: "agenda", items: ev.filter((e) => !e.live && !e.upcoming).sort(byHour) },
  ];
}
