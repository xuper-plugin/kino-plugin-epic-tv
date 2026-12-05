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
 * @property {string} short     titulo without its "League: " prefix
 * @property {boolean} live      started, not over (see normalize)
 * @property {boolean} upcoming  t_proximo <= now < t_ahora
 * @property {boolean} later     not live/upcoming and still in the future
 * @property {number|null} startMs  kick-off, epoch ms (Kino writes "en 5 min" / "hace 4 min" from it)
 * @property {{clave:string,nombre:string,icono?:string}} deporte
 * @property {{clave:string,nombre:string,grupo?:string}} [filtro_liga]
 * @property {Object} ref raw Epic event (channels, cocinas, ... for playback)
 */
/**
 * @typedef {Object} Agenda
 * @property {string} date
 * @property {string} zona_hora
 * @property {Event[]} events visible events, in Epic `orden`
 */

/** Host-prefix a "/"-relative image path; anything else is returned as is. */
export const hostUrl = (u) => (typeof u === "string" && u.startsWith("/") ? HOST + u : u);

// t_* are epoch SECONDS: t_proximo = upcoming window opens (start-30min), t_ahora = start, t_jugado = over.
// Once a match starts Epic ZEROES t_proximo/t_ahora and leaves t_jugado null/0 (end unknown), flagging the end
// with `ended` (dropped by loadAgenda). So: live = t_ahora <= now and (no t_jugado or now < t_jugado).
const dibujoUrl = (e, ...types) => { for (const t of types) { const d = (e.dibujo || []).find((x) => x.tipo === t && x.url); if (d) return hostUrl(d.url); } return ""; };

// shortcut: hours are Bogotá time (we ask /menu for tz=America/Bogota; Colombia has no DST); only used when
// Epic zeroed t_ahora. Upgrade if the plugin ever asks for another tz.
const bogotaMs = (date, hour) => {
  const [y, mo, d] = String(date || "").split("-").map(Number);
  const [h, mi] = String(hour || "").split(":").map(Number);
  const ms = Date.UTC(y, mo - 1, d, h + 5, mi);
  return Number.isFinite(ms) ? ms : null;
};

function normalize(e, nowSec) {
  const live = (e.t_ahora || 0) <= nowSec && (!e.t_jugado || nowSec < e.t_jugado);
  const upcoming = e.t_proximo > 0 && e.t_proximo <= nowSec && nowSec < e.t_ahora;
  const crests = [e.escudo_local, e.escudo_visitante, ...(e.dibujo || []).map((d) => d.url)].filter(Boolean).map(hostUrl);
  const titulo = e.titulo || e.description || "";
  const liga = (e.filtro_liga && e.filtro_liga.nombre) || (e.deporte && e.deporte.nombre) || "";
  return {
    id: e.id, hour: e.hour, titulo, description: e.description, crests,
    // "Serie A: Monza vs Como" under a "SERIE A" label reads twice: drop the league prefix.
    short: liga && titulo.toLowerCase().startsWith(liga.toLowerCase() + ":") ? titulo.slice(liga.length + 1).trim() : titulo,
    destacado: !!e.destacado, live, upcoming, later: !live && !upcoming && e.t_ahora > nowSec,
    deporte: e.deporte, filtro_liga: e.filtro_liga, ref: e, liga,
    ligaLogo: dibujoUrl(e, "liga", "logo_grande") || e.escudo_local || "",
    startMs: e.t_ahora > 0 ? e.t_ahora * 1000 : bogotaMs(e.date, e.hour),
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
  const ev = a.events;
  return ev.find((e) => e.destacado && e.live) || ev.find((e) => e.live) || ev.find((e) => e.destacado && !e.later) || ev.find((e) => e.destacado) || null;
}

const byHour = (x, y) => (x.hour < y.hour ? -1 : x.hour > y.hour ? 1 : 0);

/** The three agenda sections the live tab shows (matches the original app: Ahora / Próximos / Agenda). */
export function sections(a) {
  const ev = a.events;
  return [
    { kind: "ahora", items: ev.filter((e) => e.live) },
    { kind: "proximos", items: ev.filter((e) => e.upcoming).sort(byHour) },
    { kind: "agenda", items: ev.filter((e) => e.later).sort(byHour) },
  ];
}
