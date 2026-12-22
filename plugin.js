// Epic+ TV — canales en vivo + agenda de deportes de Cinebetix.
// Basado en MovieBox (xuper-plugin/kino-plugin-moviebox): solo canales + eventos.
// Un solo archivo, sin build.

// ==================== AUTH / COOKIE (camino web de Cinebetix) ====================
// La API de Cinebetix exige cookie `bx_web` para /api/channels (y otros endpoints privados).
// deportes/eventos.json es público (sin cookie). Los streams van abiertos (URL firmada o relay).
const WEB_BASE = "https://cinebetix.com";
const BROWSER_UA = "Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
const VERIFY_HIDE = ["body > *:not(.contenido)", ".fondo", ".marca", ".eyebrow", ".copia h1", ".copia > p", ".pie"];

function cookieHeader() {
  const base = (kino.config.get("cookieHeader") || "").trim();
  let renewed = "";
  try { renewed = ((kino.storage && kino.storage.get("bxWeb")) || "").trim(); } catch (e) { /* sin storage */ }
  if (!renewed) return base;
  const rest = base.split(/;\s*/).filter((c) => c && !/^bx_web=/.test(c));
  return [renewed, ...rest].join("; ");
}

async function renewHidden(why) {
  const b = kino.browser;
  if (!b || typeof b.capture !== "function" || b.captureAll !== true) { log("oculto: sin kino.browser.captureAll"); return false; }
  const t0 = Date.now();
  try {
    const p = await b.capture(WEB_BASE + "/", { waitForCookie: "bx_web", returnCookiesOnTimeout: true, timeoutMs: 20000 });
    const v = (p && p.cookies && p.cookies.bx_web) || "";
    log("oculto:", why, v ? "OK bx_web" : "SIN bx_web", (Date.now() - t0) + "ms");
    if (!v) return false;
    kino.storage.set("bxWeb", "bx_web=" + v);
    return true;
  } catch (e) {
    log("oculto: falló", why, (e && e.message) || "", (Date.now() - t0) + "ms");
    return false;
  }
}

async function withRenew(fn, ref) {
  try { return await fn(ref); } catch (e) {
    if (!isAuthError(e) || !(await renewHidden("401"))) throw e;
    return fn(ref);
  }
}

function appHeaders(extra) {
  const h = { Accept: "application/json", "User-Agent": BROWSER_UA, Referer: WEB_BASE + "/", Origin: WEB_BASE, ...(extra || {}) };
  const ck = cookieHeader();
  if (ck) h.Cookie = ck;
  return h;
}

function streamHeaders() {
  const h = { "User-Agent": BROWSER_UA, Referer: WEB_BASE + "/" };
  const ck = cookieHeader();
  if (ck) h.Cookie = ck;
  return h;
}

// ==================== API UTILS ====================
async function readOk(res, url) {
  if (res.status === 401 || res.status === 403)
    throw kino.error("auth_required", `HTTP ${res.status}: ${url}`, { userMessage: "Tu sesión de Epic+ TV venció. Abre los ajustes del plugin y toca «Verificar»." });
  if (res.status < 200 || res.status >= 300)
    throw kino.error(res.status === 404 ? "not_found" : "unavailable", `HTTP ${res.status}: ${url}`);
  return res.json();
}

async function apiPost(path, body) {
  const url = WEB_BASE + "/" + String(path).replace(/^\//, "");
  const res = await kino.fetch(url, { method: "POST", headers: appHeaders({ "Content-Type": "application/json; charset=utf-8" }), body: JSON.stringify(body || {}) });
  return readOk(res, url);
}

// GET público (deportes/eventos.json, marcadores.json): sin cookie, con caché HTTP del servidor.
async function publicGet(path) {
  const url = WEB_BASE + "/" + String(path).replace(/^\//, "");
  const res = await kino.fetch(url, { headers: { "User-Agent": BROWSER_UA, Referer: WEB_BASE + "/" } });
  if (res.status < 200 || res.status >= 300) throw new Error("HTTP " + res.status);
  return res.json();
}

const enc = encodeURIComponent, dec = decodeURIComponent;
function compact(o) { const r = {}; for (const k in o) if (o[k] !== undefined) r[k] = o[k]; return r; }
function log() { try { kino.log.apply(null, arguments); } catch (e) { /* noop */ } }
function isAuthError(e) { return !!(e && (e.kinoCode === "auth_required" || e.code === "auth_required" || /auth_required|HTTP 40[13]/.test(e.message || ""))); }

// ==================== LIVE: canales ====================
const LIVE_GENRE = { deportes: "deportes", "cine-series": "series", "canales-24-7": "otros", infantiles: "infantil", "documentales-cultura": "documentales", noticias: "noticias", "variedades-entretenimiento": "entretenimiento" };
function colId(name) { return String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

async function channelsData() {
  const r = await apiPost("api/channels", {});
  return listOf(r && r.data && r.data.liveColumnList).map((c, i) => ({ ...c, columnName: str(c.columnName) || "Canales " + (i + 1), liveAddressList: listOf(c.liveAddressList) }));
}

function liveChannelItem(ch, catId) {
  return compact({ id: ch.channelCode, title: ch.channelName || "", ref: "live:" + enc(ch.channelCode), logo: ch.logoUrl, categoryId: catId });
}

function channelStream(ch) {
  const url = /^https?:/.test(ch.playUrl) ? ch.playUrl : WEB_BASE + ch.playUrl;
  return compact({ url, mime: "application/vnd.apple.mpegurl", headers: url.startsWith(WEB_BASE + "/") ? streamHeaders() : undefined, expiresInSeconds: 300 });
}

async function resolveLive(ref) {
  const code = dec(String(ref).slice("live:".length));
  if (!code) throw kino.error("not_found", "canal sin código");
  const cols = await channelsData();
  let ch;
  for (const c of cols) { ch = (c.liveAddressList || []).find((x) => x.channelCode === code); if (ch) break; }
  if (!ch || !ch.playUrl) throw kino.error("not_found", "canal no encontrado");
  return channelStream(ch);
}

// ==================== DEPORTES: eventos ====================
// deportes/eventos.json es público (cache-control: public, max-age=86400). Sin cookie.
// Los dos JSON cambian solos: aquí se lee todo una vez y cualquier campo puede faltar, venir en otro tipo o con un valor nuevo.
const RUNS_MS = 3 * 3600000; // sin marcador, un partido cuenta como en vivo este rato desde que empieza
const MAX_EVENTS = 90;
const str = (v) => (v === null || v === undefined || typeof v === "object" ? "" : String(v).trim());
const link = (v) => (/^https?:\/\//.test(str(v)) ? str(v) : undefined);
const plain = (v) => str(v).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const listOf = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);
const eventId = (e) => str(e.id) || [e.local, e.visitante, e.inicio].map(str).join("|");
const signals = (e) => listOf(e.enlaces).flatMap((x) => [str(x.canal), str(x.nombre), (/[?&]stream=([^&#]+)/.exec(str(x.web)) || [])[1]]).filter(Boolean);

function readEvent(e, m, now) {
  const t = Date.parse(str(e.inicio)) || undefined;
  const estado = plain(m && m.estado);
  const over = /^(fin|final|ft|aet|pen|ended|closed|complete)|cancel|postpon|aplaz|suspend/.test(estado);
  const running = t !== undefined && t <= now && now - t < RUNS_MS;
  const live = !over && (/live|vivo/.test(estado) || running);
  const sl = str(m && m.local), sv = str(m && m.visitante);
  return compact({ id: eventId(e), dep: str(e.deporte) || undefined, liga: str(e.liga) || undefined, t, l: str(e.local) || str(e.nombre) || str(e.titulo) || str(e.liga) || str(e.deporte), v: str(e.visitante) || undefined,
    ll: link(e.localLogo), vl: link(e.visitanteLogo), pr: Number.isFinite(Number(e.prioridad)) && str(e.prioridad) ? Number(e.prioridad) : undefined,
    live: live || undefined, over: over || undefined, gone: (over ? !(sl && sv) : !live && t !== undefined && t <= now) || undefined,
    ...((live || over) && sl && sv ? { sl, sv } : {}), min: (live && str(m && m.minuto)) || undefined,
    ch: [...new Set(listOf(e.enlaces).map((x) => str(x.canal) || str(x.nombre)).filter(Boolean))].slice(0, 14) });
}

const phase = (e) => (e.live ? 0 : e.over ? 2 : 1);

async function sportsData() {
  const [evRes, mcRes] = await Promise.all([
    publicGet("deportes/eventos.json"),
    publicGet("deportes/marcadores.json").catch(() => null),
  ]);
  const scores = (mcRes && mcRes.marcadores) || {}, now = Date.now();
  const all = listOf(evRes && evRes.eventos).map((e) => readEvent(e, scores[e.matchId], now)).filter((e) => !e.gone && e.l);
  return [...new Map(all.map((e) => [e.id, e])).values()]
    .sort((x, y) => phase(x) - phase(y) || (x.t || Infinity) - (y.t || Infinity) || 0).slice(0, MAX_EVENTS);
}

const channelKey = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/\+/g, "plus").replace(/\b(fhd|uhd|hd|sd|4k|respaldo)\b/g, "").replace(/\b0+(?=\d)/g, "").replace(/[^a-z0-9]/g, "");

// Primero el nombre exacto de cualquier señal; si no hay, un canal que lo contenga sin ser otro número ("ESPN" no es "ESPN 3").
function matchChannel(cols, names) {
  const list = cols.flatMap((c) => c.liveAddressList || []).filter((x) => x.webPlayable && x.playUrl).map((x) => [channelKey(x.channelName), x]);
  const keys = names.map(channelKey).filter((k) => k.length >= 3);
  for (const k of keys) { const hit = list.find(([n]) => n === k); if (hit) return hit[1]; }
  for (const k of keys) { const hit = list.find(([n]) => n.includes(k) && !/^(\d|plus)/.test(n.slice(n.indexOf(k) + k.length))); if (hit) return hit[1]; }
  return null;
}

async function resolveEvent(ref) {
  const id = dec(String(ref).slice("evt:".length));
  const evRes = await publicGet("deportes/eventos.json");
  const ev = listOf(evRes && evRes.eventos).find((e) => eventId(e) === id);
  if (!ev) throw kino.error("not_found", "evento no encontrado");
  const ch = matchChannel(await channelsData(), signals(ev));
  if (!ch) throw kino.error("unavailable", "no se encontró canal para este evento");
  return channelStream(ch);
}

// Logo de Epic+ TV para la barra (346 x 70, transparente).
const WORDMARK = "data:image/png;base64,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";

// ==================== SCREEN ====================
const tw = (es, en, k = "text") => ({ [k]: es, [k + "En"]: en });
const safeKey = (s) => String(s).replace(/[^A-Za-z0-9_-]/g, "_");
const FILL = { top: 0, left: 0, right: 0, bottom: 0 };
const ART = "https://raw.githubusercontent.com/xuper-plugin/kino-plugin-epic-tv/main/assets/hero-";
const ART_BY = [[/hockey/, "hockey"], [/bas(k|qu)et|balonc|nba/, "basquet"], [/^(futbol|football|soccer)$/, "futbol"]]; // los demás, el arte general
const artOf = (dep) => (ART_BY.find(([re]) => re.test(plain(dep))) || [0, "otros"])[1];
const EVENT_COLS = { compact: 1, medium: 2, expanded: 3 };
const PAGE = 60; // Kino admite 600 nodos por pantalla
const AGENDA_PAGE = 30;
const HERO_H = { compact: 320, expanded: 240 };

const label = (key, es, en, extra) => ({ type: "Text", key, style: "h4", bold: true, ...tw(es, en), ...extra });
const when = (e, format) => (e.t ? { time: e.t, timeFormat: format } : tw("Hora por confirmar", "Time to be confirmed"));
const small = (key, content, extra) => ({ type: "Text", key, style: "caption", color: "muted", maxLines: 1, ...content, ...extra });
const teams = (e) => [e.l, e.v].filter(Boolean).join(" vs ");
const playGo = (ref, id, title) => ({ go: { play: { ref, kind: "live", id: safeKey(id), title } } });

// En vivo se reproduce (o pide la verificación); lo que no empezó abre su ficha.
function tapFor(e, auth) {
  if (e.over) return undefined;
  if (!e.live) return { event: "info", arg: e.id };
  return auth ? playGo("evt:" + enc(e.id), e.id, teams(e)) : { event: "verificar" };
}

function liveBadge(key, e) {
  return { type: "Row", key, padding: { x: 8, y: 4 }, radius: "small", background: "error", children: [
    { type: "Text", key: key + "T", style: "label", bold: true, ...(e.min ? { text: e.min } : tw("En vivo", "Live")) }] };
}

function crest(key, url, name, size) {
  return { type: "Image", key, ...(url ? { url } : {}), w: size, h: size, aspect: "1:1", fit: "contain", alt: name || "",
    fallback: { type: "Column", key: key + "F", h: size, mainAxisAlignment: "center", crossAxisAlignment: "center", radius: "full", background: "surfaceVariant", children: [
      { type: "Text", key: key + "I", style: size > 40 ? "h3" : "caption", bold: true, text: (name || "?").slice(0, 1).toUpperCase() }] } };
}

// ---- Inicio: partidos destacados ----
function heroPage(e, auth) {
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
        ...(e.live && auth ? [{ type: "TextButton", key: k + "Ch", ...tw("Otros canales", "Other channels", "labelText"), onPressed: { event: "info", arg: e.id } }] : []),
        { type: "ElevatedButton", key: k + "Go", icon: e.live ? "play" : "schedule", ...(e.live ? tw("Ver ahora", "Watch now", "labelText") : tw("Dónde verlo", "Where to watch", "labelText")), onPressed: tapFor(e, auth) }] },
    ] }] };
}

function heroOf(events) {
  const rank = (e) => (e.live ? 0 : 4) + (e.sl === undefined ? 2 : 0) + (e.ll && e.vl ? 0 : 1);
  return events.filter((e) => !e.over).sort((a, b) => rank(a) - rank(b) || (a.pr ?? 99) - (b.pr ?? 99) || (a.t || Infinity) - (b.t || Infinity) || 0).slice(0, 5);
}

// ---- Fila de partido, como una tabla de marcadores ----
function eventRow(e, auth, showLiga) {
  const k = "ev-" + safeKey(e.id);
  const team = (s, url, name, score) => ({ type: "Row", key: k + s, gap: 8, crossAxisAlignment: "center", children: [
    crest(k + s + "C", url, name, 24),
    { type: "Text", key: k + s + "N", style: "p", bold: true, maxLines: 1, flex: 1, text: name || "" },
    ...(score !== undefined ? [{ type: "Text", key: k + s + "S", style: "h5", bold: true, text: score }] : [])] });
  return { type: "Row", key: k, gap: 12, padding: 12, radius: "medium", background: "surface", crossAxisAlignment: "center",
    ...(e.over ? {} : { onTap: tapFor(e, auth) }), ...(e.live && auth ? { onLongPress: { event: "info", arg: e.id } } : {}), children: [
      { type: "Column", key: k + "T", w: 80, crossAxisAlignment: "start", children: [
        e.live ? liveBadge(k + "L", e) : e.over ? small(k + "O", tw("Final", "Final")) : { type: "Text", key: k + "H", style: e.t ? "p" : "caption", bold: true, ...when(e, "clock") }] },
      { type: "Column", key: k + "M", flex: 1, gap: 8, crossAxisAlignment: "stretch", children: [...(showLiga && e.liga ? [small(k + "G", { text: e.liga })] : []), team("A", e.ll, e.l, e.sl), ...(e.v ? [team("B", e.vl, e.v, e.sv)] : [])] }] };
}
const eventGrid = (key, events, auth, showLiga) => ({ type: "GridView", key, columns: EVENT_COLS, gap: 8, children: events.map((e) => eventRow(e, auth, showLiga)) });

// ---- Canales ----
function channelTile(c, extra) {
  const k = "ch-" + safeKey(c[0]);
  return { type: "Column", key: k, gap: 8, padding: 8, radius: "medium", background: "surface", crossAxisAlignment: "stretch", onTap: playGo("live:" + enc(c[0]), c[0], c[1]), ...extra, children: [
    { type: "Image", key: k + "I", ...(c[2] ? { url: c[2] } : {}), h: 64, fit: "contain", alt: "",
      fallback: { type: "Column", key: k + "F", h: 64, mainAxisAlignment: "center", crossAxisAlignment: "center", children: [{ type: "Icon", key: k + "Ic", name: "tv", size: 32, color: "muted" }] } },
    { type: "Text", key: k + "N", style: "caption", maxLines: 1, textAlign: "center", text: c[1] }] };
}

const verifyButton = (key) => ({ type: "ElevatedButton", key, icon: "lock", ...tw("Verificar", "Verify", "labelText"), onPressed: { event: "verificar" } });
const failed = (key) => ({ type: "MaterialBanner", key, role: "error", ...tw("No se pudo cargar. Revisa tu conexión.", "Could not load. Check your connection."), action: { ...tw("Reintentar", "Retry", "label"), onTap: { event: "retry" } } });

function pager(page, pages, event) {
  if (pages < 2) return [];
  const turn = (key, icon, es, en, to) => ({ type: "TextButton", key, icon, ...tw(es, en, "labelText"), onPressed: { event, arg: String(to) } });
  return [{ type: "Row", key: "pager", gap: 12, mainAxisAlignment: "center", crossAxisAlignment: "center", children: [
    ...(page > 0 ? [turn("pgPrev", "arrow_back", "Anterior", "Previous", page - 1)] : []),
    small("pgT", tw(`Página ${page + 1} de ${pages}`, `Page ${page + 1} of ${pages}`)),
    ...(page + 1 < pages ? [turn("pgNext", "arrow_forward", "Siguiente", "Next", page + 1)] : [])] }];
}

function homeView(s) {
  const auth = !s.needsAuth;
  const hero = heroOf(s.events);
  const live = s.events.filter((e) => e.live && !hero.includes(e));
  const next = s.events.filter((e) => !e.live && !e.over && !hero.includes(e)).slice(0, 6);
  return [
    ...(hero.length ? [hero.length === 1 ? heroPage(hero[0], auth) : { type: "PageView", key: "hero", h: HERO_H, autoPlayMs: 8000, viewportFraction: { compact: 1, expanded: 0.6 }, padEnds: false, children: hero.map((e) => heroPage(e, auth)) }] : []),
    ...(live.length ? [label("liveH", "También en vivo", "Also live"), eventGrid("liveG", live.slice(0, 9), auth, true)] : []),
    ...(s.needsAuth ? [{ type: "Row", key: "verify", gap: 12, padding: 16, radius: "medium", background: "primaryContainer", crossAxisAlignment: "center", children: [
      { type: "Text", key: "verifyT", flex: 1, style: "p", ...tw("Verifica una vez para ver los canales y partidos.", "Verify once to watch channels and matches.") }, verifyButton("verifyB")] }]
      : s.sport && s.sport.length ? [
        { type: "Row", key: "spH", crossAxisAlignment: "center", children: [label("spT", s.sportCat[1], s.sportCat[1], { flex: 1 }),
          { type: "TextButton", key: "spAll", ...tw("Ver todos", "See all", "labelText"), onPressed: { event: "openCat", arg: s.sportCat[0] } }] },
        { type: "SingleChildScrollView", key: "spRail", direction: "horizontal", gap: 8, children: s.sport.map((c) => channelTile(c, { w: 120 })) }]
        : s.chFailed ? [failed("chFail")] : [{ type: "Skeleton", key: "spSkel", shape: "block", h: 96 }]),
    ...(next.length ? [
      { type: "Row", key: "nxH", crossAxisAlignment: "center", children: [label("nxT", "Lo que sigue", "Up next", { flex: 1 }),
        { type: "TextButton", key: "nxAll", ...tw("Ver agenda", "See schedule", "labelText"), onPressed: { event: "tab", arg: "agenda" } }] },
      eventGrid("nxG", next, auth, true)] : []),
    ...(s.events.length ? [] : [s.evFailed ? failed("evFail") : { type: "emptyState", key: "noEv", icon: "sports", ...tw("No hay partidos por ahora", "No matches right now", "title"), ...tw("Mira los canales en vivo mientras tanto.", "Watch the live channels meanwhile.") }]),
  ];
}

const DAY = 86400000;
function agendaView(s) {
  const auth = !s.needsAuth;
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
    if (single.length) out.push(eventGrid("agS" + n, single, auth, true));
    for (const [liga, evs] of ligas) {
      if (evs.length === 1) continue;
      n++; out.push({ type: "Column", key: "agL" + n, gap: 8, crossAxisAlignment: "stretch", children: [...(liga ? [small("agLt" + n, { text: liga })] : []), eventGrid("agG" + n, evs, auth)] }); }
  }
  return [...out, ...pager(page, pages, "agPage")];
}

function channelsView(s) {
  if (s.needsAuth) return [{ type: "emptyState", key: "vp", icon: "lock", ...tw("Verifica para ver los canales", "Verify to watch the channels", "title"), ...tw("Se abre una ventana, pasas un control de unos segundos y vuelves aquí.", "A window opens, you pass a check of a few seconds and come back here.") }, verifyButton("vpB")];
  if (s.chFailed) return [failed("chFail")];
  const ch = s.ch;
  if (!ch) return [{ type: "Skeleton", key: "chSk1", shape: "block", h: 48 }, { type: "GridView", key: "chSkG", columns: { compact: 3, medium: 5, expanded: 7 }, gap: 8, children: Array.from({ length: 12 }, (_, i) => ({ type: "Skeleton", key: "chSk-" + i, shape: "card", h: 96 })) }];
  const pages = Math.ceil(ch.total / PAGE);
  return [
    { type: "TextField", key: "q", kind: "search", ...tw("Buscar un canal", "Find a channel", "labelText"), maxLength: 60, value: ch.q || "", onSubmitted: "search", trailingIcon: "search", ...tw("Buscar", "Search", "trailingLabel"), onTrailingTap: "search" },
    { type: "SingleChildScrollView", key: "catS", direction: "horizontal", children: [{ type: "Chips", key: "cat", ...(ch.q ? {} : { value: ch.cat }), onChanged: "cat", options: s.cats.map((c) => ({ value: c[0], label: c[1] })) }] },
    ...(ch.items.length
      ? [{ type: "GridView", key: `chG-${safeKey(ch.q || ch.cat)}-${ch.page}`, columns: { compact: 3, medium: 5, expanded: 7 }, gap: 8, children: ch.items.map((c) => channelTile(c)) }]
      : [{ type: "emptyState", key: "noCh", icon: "search", ...tw("Ningún canal con ese nombre", "No channel with that name", "title"), ...tw("Prueba con otra palabra o elige una categoría.", "Try another word or pick a category.") }]),
    ...pager(ch.page, pages, "page"),
  ];
}

const TABS = { inicio: homeView, agenda: agendaView, canales: channelsView };
const tabOf = (s) => (TABS[s.tab] ? s.tab : "inicio");
const REFRESH_MS = 60000;

function mainView(ctx) {
  const s = ctx.state || {};
  const tab = tabOf(s);
  const loading = [{ type: "Skeleton", key: "skH", shape: "block", h: HERO_H }, { type: "Skeleton", key: "skT", shape: "line", width: 160 },
    { type: "GridView", key: "skG", columns: EVENT_COLS, gap: 8, children: [1, 2, 3].map((i) => ({ type: "Skeleton", key: "sk" + i, shape: "block", h: 80 })) }];
  const pending = !s.events || (!s.needsAuth && !s.cats && !s.chFailed);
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
      children: s.events ? TABS[tab](s) : loading } };
}

// ---- Ficha del partido: hora y canales donde verlo ----
async function infoSheet(id, state) {
  const e = (state.events || []).find((x) => x.id === id);
  if (!e) return null;
  const names = e.ch || [];
  let where;
  if (state.needsAuth) where = [...names.map((n, i) => ({ type: "Text", key: "shN" + i, text: n })), verifyButton("shV")];
  else {
    const cols = await columns().catch(() => []);
    const found = [...new Map(names.map((n) => matchChannel(cols, [n])).filter(Boolean).map((c) => [c.channelCode, c])).values()].slice(0, 8);
    where = found.length
      ? found.map((c, i) => ({ type: "ListTile", key: "shC" + i, title: c.channelName, leading: { type: "Icon", name: "play", color: "primary" }, onTap: playGo("live:" + enc(c.channelCode), c.channelCode, c.channelName) }))
      : [{ type: "Text", key: "shNone", color: "muted", ...tw("Todavía no hay un canal confirmado para este partido.", "No confirmed channel for this match yet.") }];
  }
  return { sheet: { title: teams(e), titleEn: teams(e), body: [
    { type: "Row", key: "shW", gap: 8, crossAxisAlignment: "center", children: [
      ...(e.live ? [liveBadge("shL", e)] : [{ type: "Text", key: "shT", style: "h3", bold: true, ...when(e, "clock") }, ...(e.t ? [small("shR", when(e, "relative"))] : [])]),
      ...(e.liga ? [small("shG", { text: e.liga }, { flex: 1 })] : [])] },
    label("shH", "Dónde verlo", "Where to watch"), ...where] } };
}

async function verifyWindow(thenEvent) {
  if (!kino.visualBrowser || !kino.visualBrowser.available)
    return { toast: tw("Este aparato no puede abrir la ventana. Pega la cookie en los ajustes.", "This device can't open the window. Paste the cookie in settings.") };
  try {
    const r = await kino.visualBrowser.open({
      url: WEB_BASE + "/",
      title: "Verificación",
      doneWhen: { cookies: ["bx_web"] },
      collect: { cookies: ["bx_web"], storeAs: { setting: "cookieHeader", format: "header", thenEvent } },
      userAgent: "browser",
      hide: VERIFY_HIDE,
      timeoutMs: 300000,
    });
    if (r.status === "done" && r.stored) {
      try { kino.storage.set("bxWeb", ""); } catch (e) { /* sin storage */ }
      return { toast: tw("Verificación lista.", "Verification done.") };
    }
    if (r.status === "timeout") return { toast: tw("Se agotó el tiempo. Intenta de nuevo.", "Timed out. Try again.") };
    return { toast: tw("No se completó la verificación.", "Verification not completed.") };
  } catch (e) {
    log("verificar falló", (e && e.message) || "");
    return { toast: tw("No se pudo abrir la verificación.", "Could not open the verification.") };
  }
}

// ---- Datos de la pantalla ----
let colsCache = null;
async function columns() {
  if (!colsCache || Date.now() - colsCache.at > 600000) colsCache = { at: Date.now(), cols: await channelsData() };
  return colsCache.cols;
}
const slim = (x) => [str(x.channelCode), str(x.channelName) || str(x.channelCode), link(x.logoUrl) || ""];
const playable = (c) => c.liveAddressList.filter((x) => x.webPlayable && str(x.channelCode));
const catId = (c) => colId(c.columnName) || safeKey(c.columnName);

async function eventsPatch(state) {
  try { return { events: await sportsData(), evFailed: null }; } catch (e) { return { events: state.events || [], evFailed: true }; }
}

// Una categoría o una búsqueda, por páginas: los ~1000 canales no caben en el estado de la pantalla.
async function channelsPatch(want = {}) {
  if (!cookieHeader()) return { needsAuth: true };
  try {
    const cols = (await columns()).filter((c) => playable(c).length);
    const cats = [...new Map(cols.map((c) => [catId(c), c.columnName]))];
    const sports = cols.find((c) => /deport|sport/.test(plain(c.columnName))) || cols[0];
    const q = (want.q || "").trim().toLowerCase();
    const cat = cats.some((c) => c[0] === want.cat) ? want.cat : (cats[0] || [""])[0];
    const all = q ? cols.flatMap(playable).filter((x) => (x.channelName || "").toLowerCase().includes(q))
      : cols.filter((c) => catId(c) === cat).flatMap(playable);
    const unique = [...new Map(all.map((x) => [x.channelCode, x])).values()];
    const page = Math.max(0, Math.min(Number(want.page) || 0, Math.ceil(unique.length / PAGE) - 1));
    return { needsAuth: null, chFailed: null, cats, sport: sports ? playable(sports).slice(0, 12).map(slim) : [], sportCat: sports ? [catId(sports), sports.columnName] : null,
      ch: { cat, q: want.q || "", page, total: unique.length, items: unique.slice(page * PAGE, (page + 1) * PAGE).map(slim) } };
  } catch (e) { return isAuthError(e) ? { needsAuth: true } : { chFailed: true }; }
}

// ==================== EXPORTS ====================
export async function home() { return []; }
export async function action(key) {
  if (key !== "verificar") return;
  const { toast } = await verifyWindow(null);
  return { message: toast.text };
}

export async function resolve(ref) {
  const r = String(ref);
  if (r.startsWith("live:")) return withRenew(resolveLive, ref);
  if (r.startsWith("evt:")) return withRenew(resolveEvent, ref);
  throw kino.error("not_found", "ref no reconocido");
}

export async function liveCategories() {
  const cols = await channelsData();
  return cols
    .filter((c) => (c.liveAddressList || []).some((x) => x.webPlayable))
    .map((c) => { const id = colId(c.columnName); return compact({ id, title: c.columnName, genre: LIVE_GENRE[id] }); });
}

export async function liveChannels(arg) {
  const catId = arg && arg.categoryId;
  const page = arg && arg.cursor ? Number(arg.cursor) : 1;
  const cols = await channelsData();
  const col = cols.find((c) => colId(c.columnName) === catId) || cols[0];
  if (!col) return { items: [], next: null };
  const all = (col.liveAddressList || []).filter((x) => x.webPlayable).map((x) => liveChannelItem(x, colId(col.columnName)));
  const size = 100;
  const items = all.slice((page - 1) * size, page * size);
  return { items, next: all.length > page * size ? String(page + 1) : null };
}

export async function liveSearch(arg) {
  const q = (typeof arg === "string" ? arg : (arg && arg.query) || "").toLowerCase();
  const cols = await channelsData();
  const out = [];
  for (const c of cols) for (const x of c.liveAddressList || []) {
    if (x.webPlayable && (x.channelName || "").toLowerCase().includes(q)) out.push(liveChannelItem(x, colId(c.columnName)));
  }
  return out.slice(0, 60);
}

// ==================== SCREEN: eventos ====================
export async function screen(c) {
  return mainView(c && typeof c === "object" ? c : {});
}

export async function screenEvent(ev) {
  const e = ev && typeof ev === "object" ? ev : {};
  const state = e.state || {};
  const raw = e.value != null ? e.value : e.arg;
  const val = Array.isArray(raw) ? raw[0] : raw; // Chips puede mandar su elección como lista de uno
  const ch = state.ch || {};
  switch (e.name) {
    case "open":
      return { state: { ...(await eventsPatch(state)), needsAuth: cookieHeader() ? null : true } };
    case "retry":
      colsCache = null;
      return { state: { ...(await eventsPatch(state)), ...(await channelsPatch(ch)) } };
    case "tick": // primero los canales que faltan; después, marcadores cada minuto
      return { state: state.events && !state.needsAuth && !state.cats && !state.chFailed ? await channelsPatch() : await eventsPatch(state) };
    case "tab": return { state: { tab: val } };
    case "openCat": return { state: { ...(await channelsPatch({ cat: val })), tab: "canales" } };
    case "sport": return { state: { sportPick: val || "all", agPage: 0 } };
    case "agPage": return { state: { agPage: Number(val) || 0 } };
    case "cat": return { state: await channelsPatch({ cat: val || ch.cat }) };
    case "search": return { state: await channelsPatch({ cat: ch.cat, q: String(val || "") }) };
    case "page": return { state: await channelsPatch({ ...ch, page: val }) };
    case "info": return infoSheet(val, state);
    case "verificar": return verifyWindow("verificado");
    case "verificado":
      try { kino.storage.set("bxWeb", ""); } catch (_) { /* sin storage */ }
      colsCache = null;
      return { state: await channelsPatch() };
    default: return null;
  }
}
