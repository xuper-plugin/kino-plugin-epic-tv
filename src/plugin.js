// @ts-check
// Epic+ TV: canales deportivos y partidos en vivo. Motor de Oleada (src/oleada), pantalla propia (src/ui.js).
import { mainView, tw, label, small, when, teams, liveBadge, playChannel } from "./ui.js";
import { refreshConsts, hasConsts } from "./oleada/consts.js";
import { liveRef } from "./oleada/refs.js";
import { SPORTS, channelPage, searchChannels, games, resolve as resolveLive } from "./oleada/live.js";

export { sign } from "./oleada/sign-o3.js";

const log = (...a) => { try { kino.log(...a); } catch { /* sin log */ } };
const slim = (c) => [c.id, c.title, c.logo];
const channelItem = (c, categoryId) => ({ id: c.id, title: c.title, ref: liveRef(c.id), ...(c.logo ? { logo: c.logo } : {}), ...(categoryId ? { categoryId } : {}) });
const needOpen = () => kino.error("auth_required", "Abre Epic+ TV una vez para activarlo");

export async function home() { return []; }

export async function resolve(/** @type {string} */ ref) {
  if (!hasConsts()) throw needOpen();
  if (!String(ref).startsWith("live:")) throw kino.error("not_found", "ref no reconocido");
  try { return await resolveLive(ref); } catch (e) {
    log("resolve falló", e && e.message);
    throw kino.error("unavailable", String((e && e.message) || e));
  }
}

export async function liveCategories() {
  return hasConsts() ? SPORTS.map(([id, title]) => ({ id, title, genre: "deportes" })) : [];
}
export async function liveChannels(/** @type {any} */ arg) {
  if (!hasConsts()) return { items: [], next: null };
  const cat = (arg && arg.categoryId) || SPORTS[0][0];
  const page = Math.max(1, Number(arg && arg.cursor) || 1);
  const r = await channelPage(cat, page);
  return { items: r.items.map((c) => channelItem(c, cat)), next: r.more ? String(page + 1) : null };
}
export async function liveSearch(/** @type {any} */ arg) {
  if (!hasConsts()) return [];
  const q = typeof arg === "string" ? arg : (arg && arg.query) || "";
  return (await searchChannels(q)).map((c) => channelItem(c));
}

async function eventsPatch(state) {
  try { return { events: await games(), evFailed: null }; } catch (e) { log("epg falló", e && e.message); return { events: state.events || [], evFailed: true }; }
}

async function channelsPatch(want = {}) {
  try {
    const typed = (want.q || "").trim(), q = typed.length >= 2 ? typed : ""; // con una letra se ve la categoría
    const cat = SPORTS.some((c) => c[0] === want.cat) ? want.cat : SPORTS[0][0];
    const page = Math.max(0, Number(want.page) || 0);
    const [first, shown] = await Promise.all([
      channelPage(SPORTS[0][0], 1),
      q ? searchChannels(q).then((items) => ({ items, more: false })) : channelPage(cat, page + 1),
    ]);
    return { chFailed: null, cats: SPORTS, sport: first.items.slice(0, 12).map(slim), sportCat: SPORTS[0],
      ch: { cat, q, page, more: shown.more, items: shown.items.map(slim) } };
  } catch (e) { log("canales fallaron", e && e.message); return { chFailed: true }; }
}

// Las constantes del vault solo se pueden pedir desde screen/screenEvent.
async function activate(state) {
  const r = await refreshConsts();
  return r.ok ? { blocked: null, ...(await eventsPatch(state)) } : { blocked: r.code };
}

function infoSheet(id, state) {
  const e = (state.events || []).find((x) => x.id === id);
  if (!e) return null;
  const where = e.ch.length
    ? e.ch.map((c, i) => ({ type: "ListTile", key: "shC" + i, title: c[1], leading: { type: "Icon", name: "play", color: "primary" }, onTap: playChannel(c) }))
    : [{ type: "Text", key: "shNone", color: "muted", ...tw("Todavía no hay un canal confirmado para este partido.", "No confirmed channel for this match yet.") }];
  return { sheet: { title: teams(e), titleEn: teams(e), body: [
    { type: "Row", key: "shW", gap: 8, crossAxisAlignment: "center", children: [
      ...(e.live ? [liveBadge("shL", e)] : [{ type: "Text", key: "shT", style: "h3", bold: true, ...when(e, "clock") }, ...(e.t ? [small("shR", when(e, "relative"))] : [])]),
      ...(e.liga ? [small("shG", { text: e.liga }, { flex: 1 })] : [])] },
    label("shH", "Dónde verlo", "Where to watch"), ...where] } };
}

export async function screen(/** @type {any} */ c) {
  return mainView(c && typeof c === "object" ? c : {});
}

export async function screenEvent(/** @type {any} */ ev) {
  const e = ev && typeof ev === "object" ? ev : {};
  const state = e.state || {};
  const raw = e.value != null ? e.value : e.arg;
  const val = Array.isArray(raw) ? raw[0] : raw; // Chips puede mandar su elección como lista de uno
  const ch = state.ch || {};
  switch (e.name) {
    case "open": return { state: await activate(state) };
    case "retry": {
      const a = await activate(state);
      return { state: a.blocked ? a : { ...a, ...(await channelsPatch(ch)) } };
    }
    case "tick": // primero los canales que faltan; después, marcadores cada minuto
      if (state.blocked || !hasConsts()) return {}; // "open" sigue activando: sin esto parpadeaba un error
      return { state: state.events && !state.cats && !state.chFailed ? await channelsPatch() : await eventsPatch(state) };
    case "tab": return { state: { tab: val } };
    case "openCat": return { state: { ...(await channelsPatch({ cat: val })), tab: "canales" } };
    case "sport": return { state: { sportPick: val || "all", agPage: 0 } };
    case "agPage": return { state: { agPage: Number(val) || 0 } };
    case "cat": return { state: await channelsPatch({ cat: val || ch.cat }) };
    case "page": return { state: await channelsPatch({ ...ch, page: val }) };
    case "search": return { state: await channelsPatch({ cat: ch.cat, q: String(val ?? e.inputs?.q ?? "") }) };
    case "info": return infoSheet(val, state) || {};
    default: return {};
  }
}
