// Pantalla de Epic+ TV (Inicio, Agenda, Canales). Pura: solo dibuja lo que hay en el estado.
import { WORDMARK } from "./wordmark.js";
import { liveRef } from "./oleada/refs.js";

// ==================== SCREEN ====================
export const tw = (es, en, k = "text") => ({ [k]: es, [k + "En"]: en });
const plain = (v) => String(v ?? "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const safeKey = (s) => String(s).replace(/[^A-Za-z0-9_-]/g, "_");
const FILL = { top: 0, left: 0, right: 0, bottom: 0 };
const ART = "https://raw.githubusercontent.com/xuper-plugin/kino-plugin-epic-tv/main/assets/hero-";
const ART_BY = [[/hockey/, "hockey"], [/bas(k|qu)et|balonc|nba/, "basquet"], [/^(futbol|football|soccer)$/, "futbol"]]; // los demás, el arte general
const artOf = (dep) => (ART_BY.find(([re]) => re.test(plain(dep))) || [0, "otros"])[1];
const EVENT_COLS = { compact: 1, medium: 2, expanded: 3 };
const AGENDA_PAGE = 30;
const HERO_H = { compact: 320, expanded: 240 };

export const label = (key, es, en, extra) => ({ type: "Text", key, style: "h4", bold: true, ...tw(es, en), ...extra });
export const when = (e, format) => (e.t ? { time: e.t, timeFormat: format } : tw("Hora por confirmar", "Time to be confirmed"));
export const small = (key, content, extra) => ({ type: "Text", key, style: "caption", color: "muted", maxLines: 1, ...content, ...extra });
export const teams = (e) => [e.l, e.v].filter(Boolean).join(" vs ");
export const playGo = (ref, id, title) => ({ go: { play: { ref, kind: "live", id: safeKey(id), title } } });
export const playChannel = (c) => playGo(liveRef(c[0]), c[0], c[1]);

// En vivo con un solo canal se reproduce; con varios o ninguno, o si no empezó, abre su ficha.
function tapFor(e) {
  if (e.over) return undefined;
  return e.live && e.ch.length === 1 ? playChannel(e.ch[0]) : { event: "info", arg: e.id };
}

export function liveBadge(key, e) {
  return { type: "Row", key, padding: { x: 8, y: 4 }, radius: "small", background: "error", children: [
    { type: "Text", key: key + "T", style: "label", bold: true, ...(e.min ? { text: e.min } : tw("En vivo", "Live")) }] };
}

function crest(key, url, name, size) {
  return { type: "Image", key, ...(url ? { url } : {}), w: size, h: size, aspect: "1:1", fit: "contain", alt: name || "",
    fallback: { type: "Column", key: key + "F", h: size, mainAxisAlignment: "center", crossAxisAlignment: "center", radius: "full", background: "surfaceVariant", children: [
      { type: "Text", key: key + "I", style: size > 40 ? "h3" : "caption", bold: true, text: (name || "?").slice(0, 1).toUpperCase() }] } };
}

// ---- Inicio: partidos destacados ----
function heroPage(e) {
  const k = "hero-" + safeKey(e.id);
  const side = (s, url, name) => ({ type: "Column", key: k + s, flex: 1, gap: 8, crossAxisAlignment: "center", children: [
    crest(k + s + "C", url, name, 80),
    { type: "Text", key: k + s + "N", style: "h5", bold: true, maxLines: 2, textAlign: "center", text: name }] });
  const middle = e.sl !== undefined
    ? { type: "Text", key: k + "S", style: "h1", bold: true, text: e.sl + " - " + e.sv }
    : e.live ? { type: "Text", key: k + "S", style: "h3", bold: true, text: "vs" }
      : { type: "Text", key: k + "S", style: e.t ? "h2" : "caption", bold: true, ...when(e, "clock") };
  return { type: "Stack", key: k, h: HERO_H, radius: "large", children: [
    { type: "Image", key: k + "Bg", url: ART + artOf(e.dep) + ".jpg", fit: "cover", focus: "bottom", h: HERO_H, alt: "", positioned: { top: 0, left: 0, right: 0 } },
    { type: "Column", key: k + "In", positioned: FILL, padding: { compact: 16, expanded: 12 }, mainAxisAlignment: "spaceBetween", crossAxisAlignment: "stretch", children: [
      { type: "Row", key: k + "Top", gap: 8, crossAxisAlignment: "center", children: [
        ...(e.live ? [liveBadge(k + "L", e)] : []),
        ...(e.liga || e.dep ? [{ type: "Text", key: k + "Lg", style: "label", bold: true, maxLines: 1, flex: 1, text: e.liga || e.dep }] : []),
        ...(e.live ? [] : [...(e.t ? [{ type: "Text", key: k + "W", style: "label", time: e.t, timeFormat: "relative" }] : [])])] },
      { type: "Row", key: k + "Mid", gap: 8, crossAxisAlignment: "center", children: e.v ? [side("A", e.ll, e.l), middle, side("B", e.vl, e.v)] : [side("A", e.ll, e.l), middle] },
      { type: "Row", key: k + "Act", mainAxisAlignment: "end", gap: 8, children: [
        ...(e.live && e.ch.length > 1 ? [{ type: "TextButton", key: k + "Ch", ...tw("Otros canales", "Other channels", "labelText"), onPressed: { event: "info", arg: e.id } }] : []),
        { type: "ElevatedButton", key: k + "Go", icon: e.live && e.ch.length ? "play" : "schedule", ...(e.live && e.ch.length ? tw("Ver ahora", "Watch now", "labelText") : tw("Dónde verlo", "Where to watch", "labelText")), onPressed: tapFor(e) }] },
    ] }] };
}

function heroOf(events) {
  const rank = (e) => (e.live ? 0 : 4) + (e.sl === undefined ? 2 : 0) + (e.ll && e.vl ? 0 : 1);
  return events.filter((e) => !e.over).sort((a, b) => rank(a) - rank(b) || (a.pr ?? 99) - (b.pr ?? 99) || (a.t || Infinity) - (b.t || Infinity) || 0).slice(0, 5);
}

// ---- Fila de partido, como una tabla de marcadores ----
function eventRow(e, showLiga) {
  const k = "ev-" + safeKey(e.id);
  const team = (s, url, name, score) => ({ type: "Row", key: k + s, gap: 8, crossAxisAlignment: "center", children: [
    crest(k + s + "C", url, name, 24),
    { type: "Text", key: k + s + "N", style: "p", bold: true, maxLines: 1, flex: 1, text: name || "" },
    ...(score !== undefined ? [{ type: "Text", key: k + s + "S", style: "h5", bold: true, text: score }] : [])] });
  return { type: "Row", key: k, gap: 12, padding: 12, radius: "medium", background: "surface", crossAxisAlignment: "center",
    ...(e.over ? {} : { onTap: tapFor(e) }), ...(e.live ? { onLongPress: { event: "info", arg: e.id } } : {}), children: [
      { type: "Column", key: k + "T", w: 80, crossAxisAlignment: "start", children: [
        e.live ? liveBadge(k + "L", e) : e.over ? small(k + "O", tw("Final", "Final")) : { type: "Text", key: k + "H", style: e.t ? "p" : "caption", bold: true, ...when(e, "clock") }] },
      { type: "Column", key: k + "M", flex: 1, gap: 8, crossAxisAlignment: "stretch", children: [...(showLiga && e.liga ? [small(k + "G", { text: e.liga })] : []), team("A", e.ll, e.l, e.sl), ...(e.v ? [team("B", e.vl, e.v, e.sv)] : [])] }] };
}
const eventGrid = (key, events, showLiga) => ({ type: "GridView", key, columns: EVENT_COLS, gap: 8, children: events.map((e) => eventRow(e, showLiga)) });

// Sin constantes del vault no hay nada que mostrar: se dice por qué y se deja reintentar.
const blockedView = (code) => [{ type: "emptyState", key: "blocked", icon: "lock",
  ...(code === "not_member" ? tw("Solo para miembros del grupo de Kino en Telegram", "Only for members of Kino's Telegram group", "title") : tw("No se pudo activar", "Could not activate", "title")),
  ...tw("Revisa tu conexión y reintenta.", "Check your connection and retry.") },
  { type: "ElevatedButton", key: "blockedGo", ...tw("Reintentar", "Retry", "labelText"), onPressed: { event: "retry" } }];

// ---- Canales ----
function channelTile(c, extra) {
  const k = "ch-" + safeKey(c[0]);
  return { type: "Column", key: k, gap: 8, padding: 8, radius: "medium", background: "surface", crossAxisAlignment: "stretch", onTap: playChannel(c), ...extra, children: [
    { type: "Image", key: k + "I", ...(c[2] ? { url: c[2] } : {}), h: 64, fit: "contain", alt: "",
      fallback: { type: "Column", key: k + "F", h: 64, mainAxisAlignment: "center", crossAxisAlignment: "center", children: [{ type: "Icon", key: k + "Ic", name: "tv", size: 32, color: "muted" }] } },
    { type: "Text", key: k + "N", style: "caption", maxLines: 1, textAlign: "center", text: c[1] }] };
}

const failed = (key) => ({ type: "MaterialBanner", key, role: "error", ...tw("No se pudo cargar. Revisa tu conexión.", "Could not load. Check your connection."), action: { ...tw("Reintentar", "Retry", "label"), onTap: { event: "retry" } } });

// `more` = the page count (agenda) or true/false "there is a next page" (channels, the portal gives no total).
function pager(page, more, event) {
  const hasNext = typeof more === "number" ? page + 1 < more : more;
  if (!page && !hasNext) return [];
  const turn = (key, icon, es, en, to) => ({ type: "TextButton", key, icon, ...tw(es, en, "labelText"), onPressed: { event, arg: String(to) } });
  const of = typeof more === "number" ? [` de ${more}`, ` of ${more}`] : ["", ""];
  return [{ type: "Row", key: "pager", gap: 12, mainAxisAlignment: "center", crossAxisAlignment: "center", children: [
    ...(page > 0 ? [turn("pgPrev", "arrow_back", "Anterior", "Previous", page - 1)] : []),
    small("pgT", tw(`Página ${page + 1}${of[0]}`, `Page ${page + 1}${of[1]}`)),
    ...(hasNext ? [turn("pgNext", "arrow_forward", "Siguiente", "Next", page + 1)] : [])] }];
}

function homeView(s) {
  const hero = heroOf(s.events);
  const live = s.events.filter((e) => e.live && !hero.includes(e));
  const next = s.events.filter((e) => !e.live && !e.over && !hero.includes(e)).slice(0, 6);
  return [
    ...(hero.length ? [hero.length === 1 ? heroPage(hero[0]) : { type: "PageView", key: "hero", h: HERO_H, autoPlayMs: 8000, viewportFraction: { compact: 1, expanded: 0.6 }, padEnds: false, children: hero.map((e) => heroPage(e)) }] : []),
    ...(live.length ? [label("liveH", "También en vivo", "Also live"), eventGrid("liveG", live.slice(0, 9), true)] : []),
    ...(s.sport && s.sport.length ? [
        { type: "Row", key: "spH", crossAxisAlignment: "center", children: [label("spT", s.sportCat[1], s.sportCat[1], { flex: 1 }),
          { type: "TextButton", key: "spAll", ...tw("Ver todos", "See all", "labelText"), onPressed: { event: "openCat", arg: s.sportCat[0] } }] },
        { type: "SingleChildScrollView", key: "spRail", direction: "horizontal", gap: 8, children: s.sport.map((c) => channelTile(c, { w: 120 })) }]
      : s.chFailed ? [failed("chFail")] : [{ type: "Skeleton", key: "spSkel", shape: "block", h: 96 }]),
    ...(next.length ? [
      { type: "Row", key: "nxH", crossAxisAlignment: "center", children: [label("nxT", "Lo que sigue", "Up next", { flex: 1 }),
        { type: "TextButton", key: "nxAll", ...tw("Ver agenda", "See schedule", "labelText"), onPressed: { event: "tab", arg: "agenda" } }] },
      eventGrid("nxG", next, true)] : []),
    ...(s.events.length ? [] : [s.evFailed ? failed("evFail") : { type: "emptyState", key: "noEv", icon: "sports", ...tw("No hay partidos por ahora", "No matches right now", "title"), ...tw("Mira los canales en vivo mientras tanto.", "Watch the live channels meanwhile.") }]),
  ];
}

const DAY = 86400000;
function agendaView(s) {
  if (!s.events.length) return [s.evFailed ? failed("evFail") : { type: "emptyState", key: "noAg", icon: "calendar", ...tw("No hay partidos en la agenda", "No matches scheduled", "title"), ...tw("Vuelve más tarde.", "Check back later.") }];
  const sports = [...new Set(s.events.map((e) => e.dep).filter(Boolean))];
  const pick = sports.includes(s.sportPick) ? s.sportPick : "all";
  const chips = { type: "SingleChildScrollView", key: "agChipsS", direction: "horizontal", children: [{ type: "Chips", key: "agChips", value: pick, onChanged: "sport", options: [
    { value: "all", label: "Todos", labelEn: "All" }, ...sports.map((d) => ({ value: d, label: `${d} (${s.events.filter((e) => e.dep === d).length})` }))] }] };
  const found = s.events.filter((e) => pick === "all" || e.dep === pick);
  const pages = Math.ceil(found.length / AGENDA_PAGE), page = Math.min(s.agPage || 0, pages - 1);
  const list = found.slice(page * AGENDA_PAGE, (page + 1) * AGENDA_PAGE);
  const today = new Date().toDateString(), tomorrow = new Date(Date.now() + DAY).toDateString();
  const groups = new Map();
  for (const e of list) {
    const d = new Date(e.t).toDateString();
    const day = e.live ? ["En vivo", "Live"] : e.over ? ["Resultados", "Results"] : !e.t ? ["Hora por confirmar", "Time to be confirmed"] : d === today ? ["Hoy", "Today"] : d === tomorrow ? ["Mañana", "Tomorrow"] : ["Más adelante", "Later"];
    if (!groups.has(day[0])) groups.set(day[0], { day, ligas: new Map() });
    const g = groups.get(day[0]).ligas;
    const liga = e.liga || e.dep || "";
    g.set(liga, [...(g.get(liga) || []), e]);
  }
  const out = [chips];
  let n = 0;
  for (const { day, ligas } of groups.values()) {
    n++;
    out.push(label("agD" + n, day[0], day[1], { style: "h3" }));
    const single = [...ligas.values()].filter((evs) => evs.length === 1).flat(); // una liga con un solo partido no gasta un título
    if (single.length) out.push(eventGrid("agS" + n, single, true));
    for (const [liga, evs] of ligas) {
      if (evs.length === 1) continue;
      n++; out.push({ type: "Column", key: "agL" + n, gap: 8, crossAxisAlignment: "stretch", children: [...(liga ? [small("agLt" + n, { text: liga })] : []), eventGrid("agG" + n, evs)] }); }
  }
  return [...out, ...pager(page, pages, "agPage")];
}

function channelsView(s) {
  if (s.chFailed) return [failed("chFail")];
  const ch = s.ch;
  if (!ch) return [{ type: "Skeleton", key: "chSk1", shape: "block", h: 48 }, { type: "GridView", key: "chSkG", columns: { compact: 3, medium: 5, expanded: 7 }, gap: 8, children: Array.from({ length: 12 }, (_, i) => ({ type: "Skeleton", key: "chSk-" + i, shape: "card", h: 96 })) }];
  return [
    { type: "TextField", key: "q", kind: "search", ...tw("Buscar un canal", "Find a channel", "labelText"), maxLength: 60, value: ch.q || "", onSubmitted: "search", trailingIcon: "search", ...tw("Buscar", "Search", "trailingLabel"), onTrailingTap: "search" },
    { type: "SingleChildScrollView", key: "catS", direction: "horizontal", children: [{ type: "Chips", key: "cat", ...(ch.q ? {} : { value: ch.cat }), onChanged: "cat", options: s.cats.map((c) => ({ value: c[0], label: c[1] })) }] },
    ...(ch.items.length
      ? [{ type: "GridView", key: `chG-${safeKey(ch.q || ch.cat)}-${ch.page}`, columns: { compact: 3, medium: 5, expanded: 7 }, gap: 8, children: ch.items.map((c) => channelTile(c)) }]
      : [{ type: "emptyState", key: "noCh", icon: "search", ...tw("Ningún canal con ese nombre", "No channel with that name", "title"), ...tw("Prueba con otra palabra o elige una categoría.", "Try another word or pick a category.") }]),
    ...pager(ch.page, ch.more, "page"),
  ];
}

const TABS = { inicio: homeView, agenda: agendaView, canales: channelsView };
const tabOf = (s) => (TABS[s.tab] ? s.tab : "inicio");
const REFRESH_MS = 60000;

export function mainView(ctx) {
  const s = ctx.state || {};
  const tab = tabOf(s);
  const loading = s.blocked ? blockedView(s.blocked) : [{ type: "Skeleton", key: "skH", shape: "block", h: HERO_H }, { type: "Skeleton", key: "skT", shape: "line", width: 160 },
    { type: "GridView", key: "skG", columns: EVENT_COLS, gap: 8, children: [1, 2, 3].map((i) => ({ type: "Skeleton", key: "sk" + i, shape: "block", h: 80 })) }];
  const pending = !s.blocked && (!s.events || (!s.cats && !s.chFailed));
  return { type: "Scaffold", every: { ms: pending ? 1000 : REFRESH_MS, event: "tick" },
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, divider: false,
      leading: { type: "IconButton", key: "close", icon: "arrow_back", ...tw("Volver", "Back", "labelText"), onPressed: { go: { close: true } } },
      title: { type: "Image", key: "brand", url: WORDMARK, aspect: "346:70", fit: "contain", h: 32, alt: "Epic+ TV", fallback: { type: "Text", key: "brandT", style: "h4", bold: true, text: "Epic+ TV" } } },
    bottomNavigationBar: { type: "NavigationBar", key: "tabs", value: tab, onChanged: "tab", items: [
      { key: "inicio", icon: "home", label: "Inicio", labelEn: "Home" },
      { key: "agenda", icon: "calendar", label: "Agenda", labelEn: "Schedule" },
      { key: "canales", icon: "tv", label: "Canales", labelEn: "Channels" }] },
    body: { type: "SingleChildScrollView", key: "body-" + tab, flex: 1, gap: 16, crossAxisAlignment: "stretch",
      padding: { compact: { top: 8, bottom: 24, start: 16, end: 16 }, expanded: { top: 8, bottom: 32, start: 48, end: 48 } },
      children: s.events && !s.blocked ? TABS[tab](s) : loading } };
}

