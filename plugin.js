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
  return (r && r.data && r.data.liveColumnList) || [];
}

function liveChannelItem(ch, catId) {
  return compact({ id: ch.channelCode, title: ch.channelName || "", ref: "live:" + enc(ch.channelCode), logo: ch.logoUrl, categoryId: catId });
}

async function resolveLive(ref) {
  const code = dec(String(ref).slice("live:".length));
  if (!code) throw kino.error("not_found", "canal sin código");
  const cols = await channelsData();
  let ch;
  for (const c of cols) { ch = (c.liveAddressList || []).find((x) => x.channelCode === code); if (ch) break; }
  if (!ch || !ch.playUrl) throw kino.error("not_found", "canal no encontrado");
  const url = /^https?:/.test(ch.playUrl) ? ch.playUrl : WEB_BASE + ch.playUrl;
  return compact({ url, mime: "application/vnd.apple.mpegurl", headers: url.startsWith(WEB_BASE) ? streamHeaders() : undefined, expiresInSeconds: 300 });
}

// ==================== DEPORTES: eventos ====================
// deportes/eventos.json es público (cache-control: public, max-age=86400). Sin cookie.
// Guardamos hasta MAX_EVENTS eventos compactos en el estado de la pantalla.
const MAX_EVENTS = 25;

async function sportsData() {
  const [evRes, mcRes] = await Promise.all([
    publicGet("deportes/eventos.json").catch(() => ({})),
    publicGet("deportes/marcadores.json").catch(() => ({})),
  ]);
  const scores = (mcRes && mcRes.marcadores) || {};
  return ((evRes && evRes.eventos) || []).slice(0, MAX_EVENTS).map((e) => {
    const m = scores[e.matchId];
    // Canales: nombres de las señales del evento (para buscar en /api/channels al reproducir).
    const canales = [];
    for (const x of (e.enlaces || [])) {
      for (const n of [x.canal, x.nombre]) if (n && !canales.includes(n)) canales.push(n);
      if (x.web) { const ms = /stream=([^&]+)/.exec(x.web); if (ms && !canales.includes(ms[1])) canales.push(ms[1]); }
      if (canales.length >= 4) break;
    }
    return compact({ id: e.id, deporte: e.deporte, liga: e.liga, inicio: e.inicio, local: e.local, visitante: e.visitante, localLogo: e.localLogo, visitanteLogo: e.visitanteLogo, estado: (m && m.estado) || undefined, scoreL: m ? String(m.local) : undefined, scoreV: m ? String(m.visitante) : undefined, canales: canales.length ? canales : undefined });
  });
}

// Busca un canal reproducible por nombre (normaliza y compara en ambos sentidos).
async function findChannelByName(name) {
  const cols = await channelsData();
  const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const t = norm(name);
  if (t.length < 3) return null;
  for (const c of cols) {
    for (const x of (c.liveAddressList || [])) {
      if (!x.webPlayable) continue;
      const n = norm(x.channelName);
      if (n.includes(t) || t.includes(n)) return x;
    }
  }
  return null;
}

async function resolveEvent(ref) {
  const id = String(ref).slice("evt:".length);
  // Re-pide los eventos (público, cacheado en HTTP) para obtener los enlaces frescos.
  const evRes = await publicGet("deportes/eventos.json").catch(() => ({}));
  const ev = ((evRes && evRes.eventos) || []).find((e) => String(e.id) === String(id));
  if (!ev) throw kino.error("not_found", "evento no encontrado");
  const names = [];
  for (const x of (ev.enlaces || [])) {
    for (const n of [x.canal, x.nombre]) if (n && !names.includes(n)) names.push(n);
    if (x.web) { const ms = /stream=([^&]+)/.exec(x.web); if (ms && !names.includes(ms[1])) names.push(ms[1]); }
  }
  for (const name of names) {
    const ch = await findChannelByName(name).catch(() => null);
    if (ch && ch.playUrl) {
      const url = /^https?:/.test(ch.playUrl) ? ch.playUrl : WEB_BASE + ch.playUrl;
      return compact({ url, mime: "application/vnd.apple.mpegurl", headers: url.startsWith(WEB_BASE) ? streamHeaders() : undefined, expiresInSeconds: 300 });
    }
  }
  throw kino.error("unavailable", "no se encontró canal para este evento");
}

// ==================== SCREEN ====================
const tw = (es, en, k = "text") => ({ [k]: es, [k + "En"]: en });
const dp = (v) => Math.min(400, Math.max(0, Math.round(Number(v)) || 0));
function look(c) {
  const insets = c.insets && typeof c.insets === "object" ? c.insets : {};
  const tv = c.device === "tv";
  return { tv, top: dp(insets.top), bottom: dp(insets.bottom) };
}
const PAD = { compact: 12, expanded: 24 };
const GRID = { compact: 3, medium: 4, expanded: 6 };
const LIVE_PER_COL = 18;
const heading = (key, es, en) => ({ type: "Text", key, style: "h5", bold: true, ...tw(es, en) });
const safeKey = (s) => String(s).replace(/[^A-Za-z0-9_-]/g, "_");

// ---- Canales: grid por columna/categoría ----
function liveCell(c) {
  return { type: "Column", key: "ch-" + safeKey(c[0]), gap: 4,
    onTap: { go: { play: { ref: c[4], kind: "live", id: c[0], title: c[1] } } },
    children: [
      { type: "Image", key: "chImg-" + safeKey(c[0]), url: c[5] || undefined, aspect: "16:9", fit: "contain", radius: "medium", background: "surfaceVariant", alt: c[1] },
      { type: "Text", key: "chName-" + safeKey(c[0]), style: "caption", maxLines: 1, textAlign: "center", text: c[1] },
    ]};
}

function liveGrid(groups) {
  return groups.map((g, i) => ({
    type: "Column", key: "lvcol" + i, gap: 8,
    children: [
      heading("lvh" + i, g.title, g.title),
      { type: "GridView", key: "lvgrid" + i, columns: GRID, gap: 12, children: g.items.map(liveCell) },
    ],
  }));
}

async function loadLive() {
  const cols = await channelsData();
  return cols.filter((c) => (c.liveAddressList || []).some((x) => x.webPlayable)).map((c, i) => ({
    id: "lv" + i, title: c.columnName,
    items: (c.liveAddressList || []).filter((x) => x.webPlayable).slice(0, LIVE_PER_COL).map((x) => [x.channelCode, x.channelName || "", "", "live", "live:" + enc(x.channelCode), x.logoUrl || ""]),
  }));
}

// ---- Deportes: tarjetas de eventos ----
function teamCol(logo, name, side, i) {
  return { type: "Column", key: "tm" + side + i, flex: 1, crossAxisAlignment: "center", gap: 4, children: [
    logo ? { type: "Image", key: "tl" + side + i, url: logo, width: 48, aspect: "1:1", fit: "contain", alt: name || "" }
         : { type: "Spacer", key: "ts" + side + i, h: 48 },
    { type: "Text", key: "tn" + side + i, style: "caption", bold: true, maxLines: 2, textAlign: "center", text: name || "" },
  ]};
}

function eventCard(e, i) {
  const live = e.estado === "live";
  const hora = (/T(\d\d:\d\d)/.exec(e.inicio || "") || [])[1] || "";
  const hasScore = live && e.scoreL !== undefined;
  const title = (e.local || "") + " vs " + (e.visitante || "");
  const center = { type: "Column", key: "ecc" + i, crossAxisAlignment: "center", gap: 4, children: [
    hasScore
      ? { type: "Text", key: "esc" + i, style: "h4", bold: true, ...(live ? { color: "primary" } : {}), text: e.scoreL + "  —  " + e.scoreV }
      : { type: "Text", key: "evs" + i, style: "h5", color: "muted", text: "VS" },
    live
      ? { type: "Text", key: "elvl" + i, style: "caption", color: "primary", text: "EN VIVO", textEn: "LIVE" }
      : hora ? { type: "Text", key: "ehr" + i, style: "caption", color: "muted", text: hora } : null,
  ].filter(Boolean) };
  return { type: "Column", key: "ev" + i, background: "surface", radius: "medium", padding: 12, gap: 4,
    onTap: { go: { play: { ref: "evt:" + enc(String(e.id)), kind: "live", title } } },
    children: [
      { type: "Row", key: "evr" + i, mainAxisAlignment: "spaceBetween", crossAxisAlignment: "center", gap: 8, children: [teamCol(e.localLogo, e.local, "l", i), center, teamCol(e.visitanteLogo, e.visitante, "v", i)] },
      { type: "Text", key: "evliga" + i, style: "caption", color: "muted", text: [e.deporte, e.liga].filter(Boolean).join(" · ") },
    ]};
}

function eventsSection(events) {
  if (!events || !events.length) return [];
  return [
    heading("evH", "Deportes en vivo", "Live sports"),
    { type: "Column", key: "evList", gap: 8, children: events.map(eventCard) },
  ];
}

// ---- Verificación ----
const verifyPromptNode = (key) => ({ type: "Column", key, gap: 12, crossAxisAlignment: "center", padding: 16, children: [
  { type: "errorState", key: key + "S", icon: "lock",
    ...tw("Verifica para ver los canales", "Verify to see channels", "title"),
    ...tw("Epic+ TV necesita una verificación rápida para cargar los canales de TV.", "Epic+ TV needs a quick check to load TV channels.") },
  { type: "ElevatedButton", key: key + "B", icon: "lock", ...tw("Verificar", "Verify", "labelText"), onPressed: { event: "verificar" } },
]});

async function verifyWindow(thenEvent) {
  if (!kino.visualBrowser || !kino.visualBrowser.available)
    return { toast: { text: "Este aparato no puede abrir la ventana. Pega la cookie en los ajustes.", textEn: "This device can't open the window. Paste the cookie in settings." } };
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
    if (r.status === "done" && r.stored) return { toast: { text: "Verificando…", textEn: "Verifying…" } };
    if (r.status === "timeout") return { toast: { text: "Se agotó el tiempo. Intenta de nuevo.", textEn: "Timed out. Try again." } };
    return { toast: { text: "No se completó la verificación.", textEn: "Verification not completed." } };
  } catch (e) {
    return { toast: { text: "Error: " + ((e && e.message) || ""), textEn: "Error: " + ((e && e.message) || "") } };
  }
}

// ---- Vista principal ----
// state: { events, groups, needsAuth, error }
// - events: siempre disponible (endpoint público); se carga en 'open'
// - groups: canales, solo si tiene cookie
// - needsAuth: sin cookie → muestra panel Verificar donde irían los canales
function mainView(ctx) {
  const state = ctx.state || {};
  const L = look(ctx);
  const pad = L.tv ? PAD.expanded : PAD.compact;
  const gapTop = { type: "Spacer", key: "gt", h: L.top + 8 };
  const end = { type: "Spacer", key: "end", h: L.bottom + 24 };

  if (!state.events && !state.groups && !state.needsAuth && !state.error) {
    // estado inicial vacío: muestra loading
    return { type: "Column", key: "root", children: [gapTop, { type: "loadingIndicator", key: "loading" }, end] };
  }

  const eventNodes = eventsSection(state.events);
  const channelNodes = state.needsAuth
    ? [verifyPromptNode("vp")]
    : state.error
      ? [{ type: "errorState", key: "err", icon: "warning", ...tw("No se pudo cargar", "Could not load", "title"), ...tw("Revisa tu conexión.", "Check your connection.") },
         { type: "ElevatedButton", key: "retryBtn", ...tw("Reintentar", "Retry", "labelText"), onPressed: { event: "retry" } }]
      : state.groups
        ? liveGrid(state.groups)
        : [{ type: "loadingIndicator", key: "chLoading" }];

  return { type: "Column", key: "root", padding: pad, gap: 16,
    children: [gapTop, ...eventNodes, ...channelNodes, end] };
}

// ==================== EXPORTS ====================
export async function home() { return []; }
export async function action(key) {
  if (key === "verificar") return verifyWindow(null);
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

export async function screen(c) {
  return mainView(c && typeof c === "object" ? c : {});
}

export async function screenEvent(ev) {
  const e = ev && typeof ev === "object" ? ev : {};
  const state = e.state || {};

  async function loadAll(loadChannels) {
    const [events, groups] = await Promise.all([
      sportsData().catch(() => null),
      loadChannels ? loadLive().catch((err) => { throw err; }) : Promise.resolve(undefined),
    ]);
    return { events, groups };
  }

  switch (e.name) {
    case "open":
    case "retry": {
      const hasCookie = !!cookieHeader();
      try {
        const { events, groups } = await loadAll(hasCookie);
        return { state: { events, groups: hasCookie ? groups : null, needsAuth: !hasCookie, error: false } };
      } catch (err) {
        if (isAuthError(err)) {
          const events = await sportsData().catch(() => null);
          return { state: { events, groups: null, needsAuth: true, error: false } };
        }
        const events = state.events || await sportsData().catch(() => null);
        return { state: { events, groups: null, needsAuth: false, error: true } };
      }
    }
    case "verificar":
      return verifyWindow("verificado");
    case "verificado":
      try { kino.storage.set("bxWeb", ""); } catch (_) { /* sin storage */ }
      try {
        const groups = await loadLive();
        return { state: { ...state, groups, needsAuth: false, error: false } };
      } catch (err) {
        return { state: { ...state, groups: null, needsAuth: false, error: true } };
      }
    default:
      return {};
  }
}
