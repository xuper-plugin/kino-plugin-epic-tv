var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/wordmark.js
var WORDMARK = "data:image/png;base64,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";

// src/oleada/refs.js
function liveRef(channelCode) {
  return `live:${channelCode}`;
}
var B64_ALPH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64ToStr(s) {
  const t2 = String(s).replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/]/g, "");
  let out = "", buf = 0, bits2 = 0;
  for (let k = 0; k < t2.length; k++) {
    buf = buf << 6 | B64_ALPH.indexOf(t2[k]);
    bits2 += 6;
    if (bits2 >= 8) {
      bits2 -= 8;
      out += String.fromCharCode(buf >> bits2 & 255);
    }
  }
  return out;
}
function unwrapPluginRef(ref) {
  const s = String(ref == null ? "" : ref);
  if (!s.startsWith("plg1:")) return s;
  const i2 = s.indexOf(":", s.indexOf(":") + 1);
  if (i2 < 0) return s;
  try {
    const obj = JSON.parse(b64ToStr(s.slice(i2 + 1)));
    if (obj && typeof obj.r === "string") return obj.r;
  } catch (_) {
  }
  return s;
}
function decodeRef(ref) {
  const s = unwrapPluginRef(ref);
  const i = s.indexOf(":");
  const kind = i < 0 ? s : s.slice(0, i);
  const rest = i < 0 ? "" : s.slice(i + 1);
  if (kind === "v") {
    const j = rest.lastIndexOf(":");
    return { kind: "item", contentId: j < 0 ? rest : rest.slice(0, j), type: j < 0 ? "" : rest.slice(j + 1) };
  }
  if (kind === "e") {
    const [seriesContentId = "", episodeNumber = "", episodeContentId = ""] = rest.split(":");
    return { kind: "episode", seriesContentId, episodeNumber, episodeContentId };
  }
  if (kind === "shelf") {
    const j = rest.indexOf(":");
    return { kind: "shelf", columnId: j < 0 ? rest : rest.slice(0, j), name: j < 0 ? "" : rest.slice(j + 1) };
  }
  if (kind === "cat") return { kind: "category", name: rest };
  if (kind === "live") return { kind: "live", channelCode: rest };
  return { kind: "unknown", raw: s };
}

// src/ui.js
var tw = (es, en, k = "text") => ({ [k]: es, [k + "En"]: en });
var plain = (v) => String(v ?? "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
var safeKey = (s) => String(s).replace(/[^A-Za-z0-9_-]/g, "_");
var FILL = { top: 0, left: 0, right: 0, bottom: 0 };
var ART = "https://raw.githubusercontent.com/xuper-plugin/kino-plugin-epic-tv/main/assets/hero-";
var ART_BY = [[/hockey/, "hockey"], [/bas(k|qu)et|balonc|nba/, "basquet"], [/^(futbol|football|soccer)$/, "futbol"]];
var artOf = (dep) => (ART_BY.find(([re]) => re.test(plain(dep))) || [0, "otros"])[1];
var EVENT_COLS = { compact: 1, medium: 2, expanded: 3 };
var AGENDA_PAGE = 30;
var HERO_H = { compact: 320, expanded: 240 };
var label = (key, es, en, extra) => ({ type: "Text", key, style: "h4", bold: true, ...tw(es, en), ...extra });
var when = (e, format) => e.t ? { time: e.t, timeFormat: format } : tw("Hora por confirmar", "Time to be confirmed");
var small = (key, content, extra) => ({ type: "Text", key, style: "caption", color: "muted", maxLines: 1, ...content, ...extra });
var teams = (e) => [e.l, e.v].filter(Boolean).join(" vs ");
var playGo = (ref, id, title) => ({ go: { play: { ref, kind: "live", id: safeKey(id), title } } });
var playChannel = (c) => playGo(liveRef(c[0]), c[0], c[1]);
function tapFor(e) {
  if (e.over) return void 0;
  return e.live && e.ch.length === 1 ? playChannel(e.ch[0]) : { event: "info", arg: e.id };
}
function liveBadge(key, e) {
  return { type: "Row", key, padding: { x: 8, y: 4 }, radius: "small", background: "error", children: [
    { type: "Text", key: key + "T", style: "label", bold: true, ...e.min ? { text: e.min } : tw("En vivo", "Live") }
  ] };
}
function crest(key, url, name, size) {
  return {
    type: "Image",
    key,
    ...url ? { url } : {},
    w: size,
    h: size,
    aspect: "1:1",
    fit: "contain",
    alt: name || "",
    fallback: { type: "Column", key: key + "F", h: size, mainAxisAlignment: "center", crossAxisAlignment: "center", radius: "full", background: "surfaceVariant", children: [
      { type: "Text", key: key + "I", style: size > 40 ? "h3" : "caption", bold: true, text: (name || "?").slice(0, 1).toUpperCase() }
    ] }
  };
}
function heroPage(e) {
  const k = "hero-" + safeKey(e.id);
  const side2 = (s, url, name) => ({ type: "Column", key: k + s, flex: 1, gap: 8, crossAxisAlignment: "center", children: [
    crest(k + s + "C", url, name, 80),
    { type: "Text", key: k + s + "N", style: "h5", bold: true, maxLines: 2, textAlign: "center", text: name }
  ] });
  const middle = e.sl !== void 0 ? { type: "Text", key: k + "S", style: "h1", bold: true, text: e.sl + " - " + e.sv } : e.live ? { type: "Text", key: k + "S", style: "h3", bold: true, text: "vs" } : { type: "Text", key: k + "S", style: e.t ? "h2" : "caption", bold: true, ...when(e, "clock") };
  return { type: "Stack", key: k, h: HERO_H, radius: "large", children: [
    { type: "Image", key: k + "Bg", url: ART + artOf(e.dep) + ".jpg", fit: "cover", focus: "bottom", h: HERO_H, alt: "", positioned: { top: 0, left: 0, right: 0 } },
    { type: "Column", key: k + "In", positioned: FILL, padding: { compact: 16, expanded: 12 }, mainAxisAlignment: "spaceBetween", crossAxisAlignment: "stretch", children: [
      { type: "Row", key: k + "Top", gap: 8, crossAxisAlignment: "center", children: [
        ...e.live ? [liveBadge(k + "L", e)] : [],
        ...e.liga || e.dep ? [{ type: "Text", key: k + "Lg", style: "label", bold: true, maxLines: 1, flex: 1, text: e.liga || e.dep }] : [],
        ...e.live ? [] : [...e.t ? [{ type: "Text", key: k + "W", style: "label", time: e.t, timeFormat: "relative" }] : []]
      ] },
      { type: "Row", key: k + "Mid", gap: 8, crossAxisAlignment: "center", children: e.v ? [side2("A", e.ll, e.l), middle, side2("B", e.vl, e.v)] : [side2("A", e.ll, e.l), middle] },
      { type: "Row", key: k + "Act", mainAxisAlignment: "end", gap: 8, children: [
        ...e.live && e.ch.length > 1 ? [{ type: "TextButton", key: k + "Ch", ...tw("Otros canales", "Other channels", "labelText"), onPressed: { event: "info", arg: e.id } }] : [],
        { type: "ElevatedButton", key: k + "Go", icon: e.live && e.ch.length ? "play" : "schedule", ...e.live && e.ch.length ? tw("Ver ahora", "Watch now", "labelText") : tw("D\xF3nde verlo", "Where to watch", "labelText"), onPressed: tapFor(e) }
      ] }
    ] }
  ] };
}
function heroOf(events) {
  const rank = (e) => (e.live ? 0 : 4) + (e.sl === void 0 ? 2 : 0) + (e.ll && e.vl ? 0 : 1);
  return events.filter((e) => !e.over).sort((a, b) => rank(a) - rank(b) || (a.pr ?? 99) - (b.pr ?? 99) || (a.t || Infinity) - (b.t || Infinity) || 0).slice(0, 5);
}
function eventRow(e, showLiga) {
  const k = "ev-" + safeKey(e.id);
  const team2 = (s, url, name, score) => ({ type: "Row", key: k + s, gap: 8, crossAxisAlignment: "center", children: [
    crest(k + s + "C", url, name, 24),
    { type: "Text", key: k + s + "N", style: "p", bold: true, maxLines: 1, flex: 1, text: name || "" },
    ...score !== void 0 ? [{ type: "Text", key: k + s + "S", style: "h5", bold: true, text: score }] : []
  ] });
  return {
    type: "Row",
    key: k,
    gap: 12,
    padding: 12,
    radius: "medium",
    background: "surface",
    crossAxisAlignment: "center",
    ...e.over ? {} : { onTap: tapFor(e) },
    ...e.live ? { onLongPress: { event: "info", arg: e.id } } : {},
    children: [
      { type: "Column", key: k + "T", w: 80, crossAxisAlignment: "start", children: [
        e.live ? liveBadge(k + "L", e) : e.over ? small(k + "O", tw("Final", "Final")) : { type: "Text", key: k + "H", style: e.t ? "p" : "caption", bold: true, ...when(e, "clock") }
      ] },
      { type: "Column", key: k + "M", flex: 1, gap: 8, crossAxisAlignment: "stretch", children: [...showLiga && e.liga ? [small(k + "G", { text: e.liga })] : [], team2("A", e.ll, e.l, e.sl), ...e.v ? [team2("B", e.vl, e.v, e.sv)] : []] }
    ]
  };
}
var eventGrid = (key, events, showLiga) => ({ type: "GridView", key, columns: EVENT_COLS, gap: 8, children: events.map((e) => eventRow(e, showLiga)) });
var blockedView = (code) => [
  {
    type: "emptyState",
    key: "blocked",
    icon: "lock",
    ...code === "not_member" ? tw("Solo para miembros del grupo de Kino en Telegram", "Only for members of Kino's Telegram group", "title") : tw("No se pudo activar", "Could not activate", "title"),
    ...tw("Revisa tu conexi\xF3n y reintenta.", "Check your connection and retry.")
  },
  { type: "ElevatedButton", key: "blockedGo", ...tw("Reintentar", "Retry", "labelText"), onPressed: { event: "retry" } }
];
function channelTile(c, extra) {
  const k = "ch-" + safeKey(c[0]);
  return { type: "Column", key: k, gap: 8, padding: 8, radius: "medium", background: "surface", crossAxisAlignment: "stretch", onTap: playChannel(c), ...extra, children: [
    {
      type: "Image",
      key: k + "I",
      ...c[2] ? { url: c[2] } : {},
      h: 64,
      fit: "contain",
      alt: "",
      fallback: { type: "Column", key: k + "F", h: 64, mainAxisAlignment: "center", crossAxisAlignment: "center", children: [{ type: "Icon", key: k + "Ic", name: "tv", size: 32, color: "muted" }] }
    },
    { type: "Text", key: k + "N", style: "caption", maxLines: 1, textAlign: "center", text: c[1] }
  ] };
}
var failed = (key) => ({ type: "MaterialBanner", key, role: "error", ...tw("No se pudo cargar. Revisa tu conexi\xF3n.", "Could not load. Check your connection."), action: { ...tw("Reintentar", "Retry", "label"), onTap: { event: "retry" } } });
function pager(page, more, event) {
  const hasNext = typeof more === "number" ? page + 1 < more : more;
  if (!page && !hasNext) return [];
  const turn = (key, icon, es, en, to) => ({ type: "TextButton", key, icon, ...tw(es, en, "labelText"), onPressed: { event, arg: String(to) } });
  const of = typeof more === "number" ? [` de ${more}`, ` of ${more}`] : ["", ""];
  return [{ type: "Row", key: "pager", gap: 12, mainAxisAlignment: "center", crossAxisAlignment: "center", children: [
    ...page > 0 ? [turn("pgPrev", "arrow_back", "Anterior", "Previous", page - 1)] : [],
    small("pgT", tw(`P\xE1gina ${page + 1}${of[0]}`, `Page ${page + 1}${of[1]}`)),
    ...hasNext ? [turn("pgNext", "arrow_forward", "Siguiente", "Next", page + 1)] : []
  ] }];
}
function homeView(s) {
  const hero = heroOf(s.events);
  const live = s.events.filter((e) => e.live && !hero.includes(e));
  const next = s.events.filter((e) => !e.live && !e.over && !hero.includes(e)).slice(0, 6);
  return [
    ...hero.length ? [hero.length === 1 ? heroPage(hero[0]) : { type: "PageView", key: "hero", h: HERO_H, autoPlayMs: 8e3, viewportFraction: { compact: 1, expanded: 0.6 }, padEnds: false, children: hero.map((e) => heroPage(e)) }] : [],
    ...live.length ? [label("liveH", "Tambi\xE9n en vivo", "Also live"), eventGrid("liveG", live.slice(0, 9), true)] : [],
    ...s.sport && s.sport.length ? [
      { type: "Row", key: "spH", crossAxisAlignment: "center", children: [
        label("spT", s.sportCat[1], s.sportCat[1], { flex: 1 }),
        { type: "TextButton", key: "spAll", ...tw("Ver todos", "See all", "labelText"), onPressed: { event: "openCat", arg: s.sportCat[0] } }
      ] },
      { type: "SingleChildScrollView", key: "spRail", direction: "horizontal", gap: 8, children: s.sport.map((c) => channelTile(c, { w: 120 })) }
    ] : s.chFailed ? [failed("chFail")] : [{ type: "Skeleton", key: "spSkel", shape: "block", h: 96 }],
    ...next.length ? [
      { type: "Row", key: "nxH", crossAxisAlignment: "center", children: [
        label("nxT", "Lo que sigue", "Up next", { flex: 1 }),
        { type: "TextButton", key: "nxAll", ...tw("Ver agenda", "See schedule", "labelText"), onPressed: { event: "tab", arg: "agenda" } }
      ] },
      eventGrid("nxG", next, true)
    ] : [],
    ...s.events.length ? [] : [s.evFailed ? failed("evFail") : { type: "emptyState", key: "noEv", icon: "sports", ...tw("No hay partidos por ahora", "No matches right now", "title"), ...tw("Mira los canales en vivo mientras tanto.", "Watch the live channels meanwhile.") }]
  ];
}
var DAY = 864e5;
function agendaView(s) {
  if (!s.events.length) return [s.evFailed ? failed("evFail") : { type: "emptyState", key: "noAg", icon: "calendar", ...tw("No hay partidos en la agenda", "No matches scheduled", "title"), ...tw("Vuelve m\xE1s tarde.", "Check back later.") }];
  const sports = [...new Set(s.events.map((e) => e.dep).filter(Boolean))];
  const pick = sports.includes(s.sportPick) ? s.sportPick : "all";
  const chips = { type: "SingleChildScrollView", key: "agChipsS", direction: "horizontal", children: [{ type: "Chips", key: "agChips", value: pick, onChanged: "sport", options: [
    { value: "all", label: "Todos", labelEn: "All" },
    ...sports.map((d) => ({ value: d, label: `${d} (${s.events.filter((e) => e.dep === d).length})` }))
  ] }] };
  const found = s.events.filter((e) => pick === "all" || e.dep === pick);
  const pages = Math.ceil(found.length / AGENDA_PAGE), page = Math.min(s.agPage || 0, pages - 1);
  const list = found.slice(page * AGENDA_PAGE, (page + 1) * AGENDA_PAGE);
  const today = (/* @__PURE__ */ new Date()).toDateString(), tomorrow = new Date(Date.now() + DAY).toDateString();
  const groups = /* @__PURE__ */ new Map();
  for (const e of list) {
    const d = new Date(e.t).toDateString();
    const day = e.live ? ["En vivo", "Live"] : e.over ? ["Resultados", "Results"] : !e.t ? ["Hora por confirmar", "Time to be confirmed"] : d === today ? ["Hoy", "Today"] : d === tomorrow ? ["Ma\xF1ana", "Tomorrow"] : ["M\xE1s adelante", "Later"];
    if (!groups.has(day[0])) groups.set(day[0], { day, ligas: /* @__PURE__ */ new Map() });
    const g = groups.get(day[0]).ligas;
    const liga = e.liga || e.dep || "";
    g.set(liga, [...g.get(liga) || [], e]);
  }
  const out = [chips];
  let n = 0;
  for (const { day, ligas } of groups.values()) {
    n++;
    out.push(label("agD" + n, day[0], day[1], { style: "h3" }));
    const single = [...ligas.values()].filter((evs) => evs.length === 1).flat();
    if (single.length) out.push(eventGrid("agS" + n, single, true));
    for (const [liga, evs] of ligas) {
      if (evs.length === 1) continue;
      n++;
      out.push({ type: "Column", key: "agL" + n, gap: 8, crossAxisAlignment: "stretch", children: [...liga ? [small("agLt" + n, { text: liga })] : [], eventGrid("agG" + n, evs)] });
    }
  }
  return [...out, ...pager(page, pages, "agPage")];
}
function channelsView(s) {
  if (s.chFailed) return [failed("chFail")];
  const ch = s.ch;
  if (!ch) return [{ type: "Skeleton", key: "chSk1", shape: "block", h: 48 }, { type: "GridView", key: "chSkG", columns: { compact: 3, medium: 5, expanded: 7 }, gap: 8, children: Array.from({ length: 12 }, (_, i) => ({ type: "Skeleton", key: "chSk-" + i, shape: "card", h: 96 })) }];
  return [
    { type: "TextField", key: "q", kind: "search", ...tw("Buscar un canal", "Find a channel", "labelText"), maxLength: 60, value: ch.q || "", onSubmitted: "search", trailingIcon: "search", ...tw("Buscar", "Search", "trailingLabel"), onTrailingTap: "search" },
    { type: "SingleChildScrollView", key: "catS", direction: "horizontal", children: [{ type: "Chips", key: "cat", ...ch.q ? {} : { value: ch.cat }, onChanged: "cat", options: s.cats.map((c) => ({ value: c[0], label: c[1] })) }] },
    ...ch.items.length ? [{ type: "GridView", key: `chG-${safeKey(ch.q || ch.cat)}-${ch.page}`, columns: { compact: 3, medium: 5, expanded: 7 }, gap: 8, children: ch.items.map((c) => channelTile(c)) }] : [{ type: "emptyState", key: "noCh", icon: "search", ...tw("Ning\xFAn canal con ese nombre", "No channel with that name", "title"), ...tw("Prueba con otra palabra o elige una categor\xEDa.", "Try another word or pick a category.") }],
    ...pager(ch.page, ch.more, "page")
  ];
}
var TABS = { inicio: homeView, agenda: agendaView, canales: channelsView };
var tabOf = (s) => TABS[s.tab] ? s.tab : "inicio";
var REFRESH_MS = 6e4;
function mainView(ctx) {
  const s = ctx.state || {};
  const tab = tabOf(s);
  const loading = s.blocked ? blockedView(s.blocked) : [
    { type: "Skeleton", key: "skH", shape: "block", h: HERO_H },
    { type: "Skeleton", key: "skT", shape: "line", width: 160 },
    { type: "GridView", key: "skG", columns: EVENT_COLS, gap: 8, children: [1, 2, 3].map((i) => ({ type: "Skeleton", key: "sk" + i, shape: "block", h: 80 })) }
  ];
  const pending = !s.blocked && (!s.events || !s.cats && !s.chFailed);
  return {
    type: "Scaffold",
    every: { ms: pending ? 1e3 : REFRESH_MS, event: "tick" },
    appBar: {
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      divider: false,
      leading: { type: "IconButton", key: "close", icon: "arrow_back", ...tw("Volver", "Back", "labelText"), onPressed: { go: { close: true } } },
      title: { type: "Image", key: "brand", url: WORDMARK, aspect: "346:70", fit: "contain", h: 32, alt: "Epic+ TV", fallback: { type: "Text", key: "brandT", style: "h4", bold: true, text: "Epic+ TV" } }
    },
    bottomNavigationBar: { type: "NavigationBar", key: "tabs", value: tab, onChanged: "tab", items: [
      { key: "inicio", icon: "home", label: "Inicio", labelEn: "Home" },
      { key: "agenda", icon: "calendar", label: "Agenda", labelEn: "Schedule" },
      { key: "canales", icon: "tv", label: "Canales", labelEn: "Channels" }
    ] },
    body: {
      type: "SingleChildScrollView",
      key: "body-" + tab,
      flex: 1,
      gap: 16,
      crossAxisAlignment: "stretch",
      padding: { compact: { top: 8, bottom: 24, start: 16, end: 16 }, expanded: { top: 8, bottom: 32, start: 48, end: 48 } },
      children: s.events && !s.blocked ? TABS[tab](s) : loading
    }
  };
}

// src/oleada/consts.js
var KEY = "oltv:consts";
var FIELDS = ["salt", "edc005", "b64", "cookieHeaders", "portalCode", "apk", "apkVer", "spkgVer", "device", "o3"];
var _memo = null;
function decryptBlob(blob) {
  const k = globalThis.kino;
  const txt = k.crypto.decrypt("aes-128-cbc", {
    key: k.secret("constKey"),
    iv: blob.iv,
    ivEncoding: "hex",
    data: blob.data,
    inputEncoding: "base64",
    outputEncoding: "utf8"
  });
  const o = JSON.parse(txt);
  for (const f of FIELDS) if (o[f] == null || o[f] === "") return null;
  const q = o.o3, n = (a, l) => Array.isArray(a) && a.length === l && a.every((x) => typeof x === "number");
  if (!n(q.k, 64) || !n(q.round1, 16) || !/^([0-9a-f]{2})+$/i.test(String(q.salt))) return null;
  return o;
}
var validBlob = (b) => !!b && b.v === 1 && typeof b.iv === "string" && typeof b.data === "string";
function consts() {
  if (_memo) return _memo;
  try {
    const raw = globalThis.kino.storage.get(KEY);
    if (!raw) return null;
    const blob = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!validBlob(blob)) return null;
    _memo = decryptBlob(blob);
    return _memo;
  } catch (e) {
    return null;
  }
}
var hasConsts = () => consts() != null;
var AT_KEY = KEY + ":at";
var CONSTS_FRESH_MS = 24 * 3600 * 1e3;
function constsFresh() {
  try {
    return hasConsts() && Date.now() - Number(globalThis.kino.storage.get(AT_KEY) || 0) < CONSTS_FRESH_MS;
  } catch (_) {
    return false;
  }
}
function needConsts() {
  const c = consts();
  if (c) return c;
  const e = new Error("Oleada TV no est\xE1 activado (faltan constantes)");
  e.code = "no_consts";
  throw e;
}
async function refreshConsts() {
  const k = globalThis.kino;
  try {
    const blob = await k.vault.get();
    if (!validBlob(blob)) throw Object.assign(new Error("blob inv\xE1lido"), { code: "unavailable" });
    const prev = k.storage.get(KEY);
    k.storage.set(KEY, JSON.stringify({ v: 1, iv: blob.iv, data: blob.data }));
    _memo = null;
    if (!consts()) {
      if (prev != null) k.storage.set(KEY, prev);
      else k.storage.remove(KEY);
      _memo = null;
      throw Object.assign(new Error("no descifra"), { code: "unavailable" });
    }
    try {
      k.storage.set(AT_KEY, String(Date.now()));
    } catch (_) {
    }
    return { ok: true };
  } catch (e) {
    if (consts()) return { ok: true };
    return { ok: false, code: e && e.code || "unavailable" };
  }
}

// node_modules/@noble/hashes/_u64.js
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE2) {
  const h = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE2 ? l : h, isLE2);
  view.setUint32(byteOffset + 4, isLE2 ? h : l, isLE2);
}

// node_modules/@noble/hashes/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abool(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abytes(value, length, title = "") {
  if (isBytes(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber(length, "length");
  const bytes = isBytes(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
function aexists(instance, checkFinished = true) {
  if (checkFinished !== true && checkFinished !== false)
    throw new TypeError('"checkFinished" expected boolean, got type=' + typeof checkFinished);
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function createView(arr2) {
  return new DataView(arr2.buffer, arr2.byteOffset, arr2.byteLength);
}
var hasHexBuiltin = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
function bytesToHex(bytes) {
  abytes(bytes);
  if (hasHexBuiltin)
    return bytes.toHex();
  const batch = [];
  let hex = "";
  for (const byte of bytes) {
    batch.push(hexes[byte]);
    if (batch.length === 4096) {
      hex += batch.join("");
      batch.length = 0;
    }
  }
  return hex + batch.join("");
}
function asciiToBase16(ch) {
  return ch >= 48 && ch <= 57 ? ch - 48 : ch >= 65 && ch <= 70 ? ch - (65 - 10) : ch >= 97 && ch <= 102 ? ch - (97 - 10) : void 0;
}
function hexToBytes(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  if (hasHexBuiltin) {
    try {
      return Uint8Array.fromHex(hex);
    } catch (error) {
      if (error instanceof SyntaxError)
        throw new RangeError(error.message);
      throw error;
    }
  }
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2)
    throw new RangeError("hex string expected, got unpadded hex of length " + hl);
  const array = new Uint8Array(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = asciiToBase16(hex.charCodeAt(hi));
    const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0) {
      const char = hex[hi] + hex[hi + 1];
      throw new RangeError('hex string expected, got non-hex character "' + char + '" at index ' + hi);
    }
    array[ai] = n1 * 16 + n2;
  }
  return array;
}
function _initHasher(hashC, hashCons, info) {
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  if (info)
    Object.assign(hashC, info);
  return Object.freeze(hashC);
}
function _createHasher(hashCons, info) {
  const hashC = (msg, opts) => {
    const h = hashCons(opts);
    try {
      return h.update(msg).digest();
    } catch (error) {
      h.destroy();
      throw error;
    }
  };
  return _initHasher(hashC, hashCons, info);
}
function randomBytes(bytesLength = 32) {
  anumber(bytesLength, "bytesLength");
  const cr = typeof globalThis === "object" ? globalThis.crypto : null;
  if (typeof cr?.getRandomValues !== "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (bytesLength > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
  return cr.getRandomValues(new Uint8Array(bytesLength));
}

// node_modules/@noble/hashes/_md.js
var HashMD = class {
  constructor(blockLen, outputLen, padOffset, isLE2) {
    __publicField(this, "blockLen");
    __publicField(this, "outputLen");
    __publicField(this, "canXOF", false);
    __publicField(this, "padOffset");
    __publicField(this, "isLE");
    // For partial updates less than block size
    __publicField(this, "buffer");
    __publicField(this, "view");
    __publicField(this, "finished", false);
    __publicField(this, "length", 0);
    __publicField(this, "pos", 0);
    __publicField(this, "destroyed", false);
    anumber(blockLen, "blockLen");
    anumber(outputLen, "outputLen");
    anumber(padOffset, "padOffset");
    abool(isLE2, "isLE");
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE2;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        if (len - pos < 2 * blockLen && data.byteLength - pos >= blockLen) {
          buffer.set(len === blockLen ? data : data.subarray(pos, pos + blockLen));
          this.process(view, 0);
          buffer.fill(0);
          pos += blockLen;
          processed = true;
          continue;
        }
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE: isLE2 } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE2);
    this.process(view, 0);
    this.roundClean();
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length)
      throw new Error("invalid outputLen");
    for (let i = 0, p = 0; i < outLen; i++, p += 4) {
      const w = state[i];
      if (isLE2) {
        out[p] = w;
        out[p + 1] = w >>> 8;
        out[p + 2] = w >>> 16;
        out[p + 3] = w >>> 24;
      } else {
        out[p] = w >>> 24;
        out[p + 1] = w >>> 16;
        out[p + 2] = w >>> 8;
        out[p + 3] = w;
      }
    }
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to) {
    const { buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (pos)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};

// node_modules/@noble/curves/utils.js
function aarray(item, title, inner = () => {
}) {
  if (!Array.isArray(item))
    throw new TypeError(`"${title}" expected array, got type=${typeof item}`);
  for (let i = 0; i < item.length; i++)
    inner(item[i], `${title}[${i}]`);
  return item;
}
var abytes2 = (value, length, title) => abytes(value, length, title);
var anumber2 = anumber;
function aobject(value, title = "object") {
  if (value === null || typeof value !== "object" || Array.isArray(value) || ArrayBuffer.isView(value) || Object.prototype.toString.call(value) !== "[object Object]")
    throw new TypeError(title === "object" ? "expected valid options object" : `"${title}" expected object, got type=${typeof value}`);
  return value;
}
var hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function _getOwnOption(options, key) {
  const o = options;
  if (hasOwn(o, key))
    return options[key];
  if (!(key in o))
    return void 0;
  for (let p = Object.getPrototypeOf(o); p !== null; p = Object.getPrototypeOf(p)) {
    if (!hasOwn(p, key))
      continue;
    if (p === Object.prototype)
      return void 0;
    throw new TypeError(`param "${String(key)}" is invalid: expected own property`);
  }
  return void 0;
}
function afunction(value, title) {
  if (typeof value !== "function")
    throw new TypeError(`"${title}" is invalid: expected function, got ${typeof value}`);
  return value;
}
var bytesToHex2 = bytesToHex;
var hexToBytes2 = (hex) => hexToBytes(hex);
var isBytes2 = isBytes;
var randomBytes2 = (bytesLength) => randomBytes(bytesLength);
var _0n = /* @__PURE__ */ BigInt(0);
var _1n = /* @__PURE__ */ BigInt(1);
var atitle2 = (title) => title ? `"${title}" ` : "";
function abool2(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle2(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abignumber(n) {
  if (typeof n === "bigint") {
    if (!isPosBig(n))
      throw new RangeError("positive bigint expected, got " + n);
  } else
    anumber2(n);
  return n;
}
function asafenumber(value, title = "") {
  if (typeof value !== "number") {
    const prefix = title && `"${title}" `;
    throw new TypeError(prefix + "expected number, got type=" + typeof value);
  }
  if (!Number.isSafeInteger(value)) {
    const prefix = title && `"${title}" `;
    throw new RangeError(prefix + "expected safe integer, got " + value);
  }
}
function hexToNumber(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  return hex === "" ? _0n : BigInt("0x" + hex);
}
function bytesToNumberBE(bytes) {
  return hexToNumber(bytesToHex(bytes));
}
function bytesToNumberLE(bytes) {
  return hexToNumber(bytesToHex(copyBytes(abytes(bytes)).reverse()));
}
function numberToBytesBE(n, len) {
  anumber(len);
  if (len === 0)
    throw new Error("zero output length is invalid");
  n = abignumber(n);
  const expectedLen = len * 2;
  const hex = n.toString(16);
  if (hex.length > expectedLen)
    throw new RangeError("number is too large");
  return hexToBytes(hex.padStart(expectedLen, "0"));
}
function numberToBytesLE(n, len) {
  return numberToBytesBE(n, len).reverse();
}
function copyBytes(bytes) {
  return Uint8Array.from(abytes2(bytes));
}
function isPosBig(n) {
  return typeof n === "bigint" && _0n <= n;
}
function inRange(n, min, max2) {
  return isPosBig(n) && isPosBig(min) && isPosBig(max2) && min <= n && n < max2;
}
function aInRange(title, n, min, max2) {
  if (!inRange(n, min, max2))
    throw new RangeError("expected valid " + title + ": " + min + " <= n < " + max2 + ", got " + n);
}
function bitLen(n) {
  if (n < _0n)
    throw new Error("expected non-negative bigint, got " + n);
  return n === _0n ? 0 : n.toString(2).length;
}
var bitMask = (n) => {
  anumber2(n, "n");
  return (_1n << BigInt(n)) - _1n;
};
function validateObject(object, fields = {}, optFields = {}, title = "object") {
  aobject(object, title);
  aobject(fields, "fields");
  aobject(optFields, "optFields");
  function checkField(fieldName, expectedType, isOpt) {
    const label2 = title === "object" ? `param "${String(fieldName)}"` : `"${title}.${String(fieldName)}"`;
    let val;
    if (!isOpt && expectedType === "function") {
      val = object[fieldName];
    } else {
      try {
        val = _getOwnOption(object, fieldName);
      } catch {
        throw new TypeError(`${label2} is invalid: expected own property`);
      }
    }
    if (isOpt && val === void 0)
      return;
    const current = typeof val;
    if (current !== expectedType || val === null)
      throw new TypeError(`${label2} is invalid: expected ${expectedType}, got ${current}`);
  }
  const iter = (f, isOpt) => Object.entries(f).forEach(([k, v]) => checkField(k, v, isOpt));
  iter(fields, false);
  iter(optFields, true);
}

// node_modules/@noble/curves/abstract/modular.js
var _0n2 = /* @__PURE__ */ BigInt(0);
var _1n2 = /* @__PURE__ */ BigInt(1);
var _2n = /* @__PURE__ */ BigInt(2);
var _3n = /* @__PURE__ */ BigInt(3);
var _4n = /* @__PURE__ */ BigInt(4);
var _5n = /* @__PURE__ */ BigInt(5);
var _7n = /* @__PURE__ */ BigInt(7);
var _8n = /* @__PURE__ */ BigInt(8);
var _9n = /* @__PURE__ */ BigInt(9);
var _15n = /* @__PURE__ */ BigInt(15);
var _16n = /* @__PURE__ */ BigInt(16);
var POW_WINDOWED_MIN = /* @__PURE__ */ BigInt("0x10000000000000000");
function mod(a, b) {
  if (b <= _0n2)
    throw new Error("mod: expected positive modulus, got " + b);
  const result = a % b;
  return result >= _0n2 ? result : b + result;
}
function pow(num, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow: expected modulus > 1, got " + modulo);
  if (typeof power !== "bigint")
    throw new TypeError("invalid exponent: expected bigint, got " + typeof power);
  if (power < _0n2)
    throw new Error("invalid exponent, negatives unsupported");
  if (power === _0n2)
    return _1n2;
  if (power === _1n2)
    return num;
  let d = num % modulo;
  if (d < _0n2)
    d += modulo;
  if (power < POW_WINDOWED_MIN) {
    let p2 = _1n2;
    while (power > _0n2) {
      if (power & _1n2)
        p2 = p2 * d % modulo;
      d = d * d % modulo;
      power >>= _1n2;
    }
    return p2;
  }
  const digits = [];
  while (power > _0n2) {
    digits.push(Number(power & _15n));
    power >>= _4n;
  }
  const table = new Array(16);
  table[0] = _1n2;
  table[1] = d;
  for (let i = 2; i < 16; i++)
    table[i] = table[i - 1] * d % modulo;
  let p = table[digits[digits.length - 1]];
  for (let w = digits.length - 2; w >= 0; w--) {
    p = p * p % modulo;
    p = p * p % modulo;
    p = p * p % modulo;
    p = p * p % modulo;
    const digit = digits[w];
    if (digit !== 0)
      p = p * table[digit] % modulo;
  }
  return p;
}
function pow2(x, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow2: expected modulus > 1, got " + modulo);
  if (power < _0n2)
    throw new Error("pow2: expected non-negative exponent, got " + power);
  let res = x;
  while (power-- > _0n2) {
    res *= res;
    res %= modulo;
  }
  return res;
}
function invert(number, modulo) {
  if (number === _0n2)
    throw new Error("invert: expected non-zero number");
  if (modulo <= _1n2)
    throw new Error("invert: expected modulus > 1, got " + modulo);
  let a = mod(number, modulo);
  let b = modulo;
  let x = _0n2, u = _1n2;
  while (a !== _0n2) {
    const q = b / a;
    const r = b - a * q;
    const m = x - u * q;
    b = a, a = r, x = u, u = m;
  }
  const gcd = b;
  if (gcd !== _1n2)
    throw new Error("invert: does not exist");
  return mod(x, modulo);
}
function assertIsSquare(Fp, root, n) {
  const F = Fp;
  if (!F.eql(F.sqr(root), n))
    throw new Error("Cannot find square root");
}
function aoddModulus(order, fnName) {
  if ((order & _1n2) === _0n2)
    throw new Error(fnName + ": expected odd modulus, got " + order);
}
function sqrt3mod4(Fp, n) {
  const F = Fp;
  const p1div4 = (F.ORDER + _1n2) / _4n;
  const root = F.pow(n, p1div4);
  assertIsSquare(F, root, n);
  return root;
}
function sqrt5mod8(Fp, n) {
  const F = Fp;
  const p5div8 = (F.ORDER - _5n) / _8n;
  const n2 = F.mul(n, _2n);
  const v = F.pow(n2, p5div8);
  const nv = F.mul(n, v);
  const i = F.mul(F.mul(nv, _2n), v);
  const root = F.mul(nv, F.sub(i, F.ONE));
  assertIsSquare(F, root, n);
  return root;
}
function sqrt9mod16(P) {
  const Fp_ = Field(P);
  const tn = tonelliShanks(P);
  const c1 = tn(Fp_, Fp_.neg(Fp_.ONE));
  const c2 = tn(Fp_, c1);
  const c3 = tn(Fp_, Fp_.neg(c1));
  const c4 = (P + _7n) / _16n;
  return (Fp, n) => {
    const F = Fp;
    let tv1 = F.pow(n, c4);
    let tv2 = F.mul(tv1, c1);
    const tv3 = F.mul(tv1, c2);
    const tv4 = F.mul(tv1, c3);
    const e1 = F.eql(F.sqr(tv2), n);
    const e2 = F.eql(F.sqr(tv3), n);
    tv1 = F.cmov(tv1, tv2, e1);
    tv2 = F.cmov(tv4, tv3, e2);
    const e3 = F.eql(F.sqr(tv2), n);
    const root = F.cmov(tv1, tv2, e3);
    assertIsSquare(F, root, n);
    return root;
  };
}
function tonelliShanks(P) {
  if (P < _3n)
    throw new Error("sqrt is not defined for small field");
  aoddModulus(P, "tonelliShanks");
  let Q = P - _1n2;
  let S2 = 0;
  while (Q % _2n === _0n2) {
    Q /= _2n;
    S2++;
  }
  let Z = _2n;
  const _Fp = Field(P);
  while (FpLegendre(_Fp, Z) === 1) {
    if (Z++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  }
  if (S2 === 1)
    return sqrt3mod4;
  let cc = _Fp.pow(Z, Q);
  const Q1div2 = (Q + _1n2) / _2n;
  return function tonelliSlow(Fp, n) {
    const F = Fp;
    if (F.is0(n))
      return n;
    if (FpLegendre(F, n) !== 1)
      throw new Error("Cannot find square root");
    let M = S2;
    let c = F.mul(F.ONE, cc);
    let t2 = F.pow(n, Q);
    let R = F.pow(n, Q1div2);
    while (!F.eql(t2, F.ONE)) {
      if (F.is0(t2))
        throw new Error("Cannot find square root: probably non-prime P");
      let i = 1;
      let t_tmp = F.sqr(t2);
      while (!F.eql(t_tmp, F.ONE)) {
        i++;
        t_tmp = F.sqr(t_tmp);
        if (i === M)
          throw new Error("Cannot find square root");
      }
      const exponent = _1n2 << BigInt(M - i - 1);
      const b = F.pow(c, exponent);
      M = i;
      c = F.sqr(b);
      t2 = F.mul(t2, c);
      R = F.mul(R, b);
    }
    return R;
  };
}
function FpSqrt(P) {
  aoddModulus(P, "Fp.sqrt");
  if (P % _4n === _3n)
    return sqrt3mod4;
  if (P % _8n === _5n)
    return sqrt5mod8;
  if (P % _16n === _9n)
    return sqrt9mod16(P);
  return tonelliShanks(P);
}
var isNegativeLE = (num, modulo) => (mod(num, modulo) & _1n2) === _1n2;
var FIELD_FIELDS = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function validateField(field) {
  aobject(field, "field");
  if (typeof field.ORDER !== "bigint")
    throw new TypeError('param "ORDER" is invalid: expected bigint, got ' + typeof field.ORDER);
  asafenumber(field.BYTES, "BYTES");
  asafenumber(field.BITS, "BITS");
  for (const name of FIELD_FIELDS)
    afunction(field[name], "field." + name);
  if (field.BYTES < 1 || field.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (field.ORDER <= _1n2)
    throw new Error("invalid field: expected ORDER > 1, got " + field.ORDER);
  return field;
}
function FpInvertBatch(Fp, nums, passZero = false) {
  validateField(Fp);
  aarray(nums, "nums");
  abool2(passZero, "passZero");
  const F = Fp;
  const inverted = new Array(nums.length).fill(passZero ? F.ZERO : void 0);
  const multipliedAcc = nums.reduce((acc, num, i) => {
    if (F.is0(num))
      return acc;
    inverted[i] = acc;
    return F.mul(acc, num);
  }, F.ONE);
  const invertedAcc = F.inv(multipliedAcc);
  nums.reduceRight((acc, num, i) => {
    if (F.is0(num))
      return acc;
    inverted[i] = F.mul(acc, inverted[i]);
    return F.mul(acc, num);
  }, invertedAcc);
  return inverted;
}
function FpLegendre(Fp, n) {
  validateField(Fp);
  const F = Fp;
  aoddModulus(F.ORDER, "FpLegendre");
  const p1mod2 = (F.ORDER - _1n2) / _2n;
  const powered = F.pow(n, p1mod2);
  const yes = F.eql(powered, F.ONE);
  const zero = F.eql(powered, F.ZERO);
  const no = F.eql(powered, F.neg(F.ONE));
  if (!yes && !zero && !no)
    throw new Error("invalid Legendre symbol result");
  return yes ? 1 : zero ? 0 : -1;
}
function nLength(n, nBitLength) {
  if (nBitLength !== void 0)
    anumber2(nBitLength);
  if (n <= _0n2)
    throw new Error("invalid n length: expected positive n, got " + n);
  if (nBitLength !== void 0 && nBitLength < 1)
    throw new Error("invalid n length: expected positive bit length, got " + nBitLength);
  const bits2 = bitLen(n);
  if (nBitLength !== void 0 && nBitLength < bits2)
    throw new Error(`invalid n length: expected nBitLength (${nBitLength}) >= bitLen(n) (${bits2})`);
  const _nBitLength = nBitLength !== void 0 ? nBitLength : bits2;
  const nByteLength = Math.ceil(_nBitLength / 8);
  return { nBitLength: _nBitLength, nByteLength };
}
var FIELD_SQRT = /* @__PURE__ */ new WeakMap();
var _Field = class {
  constructor(ORDER, opts = {}) {
    __publicField(this, "ORDER");
    __publicField(this, "BITS");
    __publicField(this, "BYTES");
    __publicField(this, "isLE");
    __publicField(this, "ZERO", _0n2);
    __publicField(this, "ONE", _1n2);
    __publicField(this, "_lengths");
    __publicField(this, "_mod");
    if (ORDER <= _1n2)
      throw new Error("invalid field: expected ORDER > 1, got " + ORDER);
    let _nbitLength = void 0;
    this.isLE = false;
    validateObject(opts, {}, {
      BITS: "number",
      sqrt: "function",
      isLE: "boolean",
      allowedLengths: "object",
      modFromBytes: "boolean"
    });
    const BITS = _getOwnOption(opts, "BITS");
    const sqrt = _getOwnOption(opts, "sqrt");
    const isLE2 = _getOwnOption(opts, "isLE");
    const allowedLengths = _getOwnOption(opts, "allowedLengths");
    const modFromBytes = _getOwnOption(opts, "modFromBytes");
    if (typeof BITS === "number")
      _nbitLength = BITS;
    if (typeof sqrt === "function")
      Object.defineProperty(this, "sqrt", { value: sqrt, enumerable: true });
    if (typeof isLE2 === "boolean")
      this.isLE = isLE2;
    if (allowedLengths)
      this._lengths = Object.freeze(allowedLengths.slice());
    if (typeof modFromBytes === "boolean")
      this._mod = modFromBytes;
    const { nBitLength, nByteLength } = nLength(ORDER, _nbitLength);
    if (nByteLength > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = ORDER;
    this.BITS = nBitLength;
    this.BYTES = nByteLength;
    Object.freeze(this);
  }
  create(num) {
    return mod(num, this.ORDER);
  }
  isValid(num) {
    if (typeof num !== "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof num);
    return _0n2 <= num && num < this.ORDER;
  }
  is0(num) {
    return num === _0n2;
  }
  // is valid and invertible
  isValidNot0(num) {
    return !this.is0(num) && this.isValid(num);
  }
  isOdd(num) {
    return (num & _1n2) === _1n2;
  }
  neg(num) {
    return mod(-num, this.ORDER);
  }
  eql(lhs, rhs) {
    return lhs === rhs;
  }
  sqr(num) {
    return mod(num * num, this.ORDER);
  }
  add(lhs, rhs) {
    return mod(lhs + rhs, this.ORDER);
  }
  sub(lhs, rhs) {
    return mod(lhs - rhs, this.ORDER);
  }
  mul(lhs, rhs) {
    return mod(lhs * rhs, this.ORDER);
  }
  pow(num, power) {
    return pow(num, power, this.ORDER);
  }
  div(lhs, rhs) {
    return mod(lhs * invert(rhs, this.ORDER), this.ORDER);
  }
  // Same as above, but doesn't normalize
  sqrN(num) {
    return num * num;
  }
  addN(lhs, rhs) {
    return lhs + rhs;
  }
  subN(lhs, rhs) {
    return lhs - rhs;
  }
  mulN(lhs, rhs) {
    return lhs * rhs;
  }
  inv(num) {
    return invert(num, this.ORDER);
  }
  sqrt(num) {
    let sqrt = FIELD_SQRT.get(this);
    if (!sqrt)
      FIELD_SQRT.set(this, sqrt = FpSqrt(this.ORDER));
    return sqrt(this, num);
  }
  toBytes(num) {
    return this.isLE ? numberToBytesLE(num, this.BYTES) : numberToBytesBE(num, this.BYTES);
  }
  fromBytes(bytes, skipValidation = false) {
    abytes2(bytes);
    abool2(skipValidation, "skipValidation");
    const { _lengths: allowedLengths, BYTES, isLE: isLE2, ORDER, _mod: modFromBytes } = this;
    if (allowedLengths) {
      if (bytes.length < 1 || !allowedLengths.includes(bytes.length) || bytes.length > BYTES) {
        throw new Error("Field.fromBytes: expected " + allowedLengths + " bytes, got " + bytes.length);
      }
      const padded = new Uint8Array(BYTES);
      padded.set(bytes, isLE2 ? 0 : padded.length - bytes.length);
      bytes = padded;
    }
    if (bytes.length !== BYTES)
      throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
    let scalar = isLE2 ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
    if (modFromBytes)
      scalar = mod(scalar, ORDER);
    if (!skipValidation) {
      if (!this.isValid(scalar))
        throw new Error("invalid field element: outside of range 0..ORDER");
    }
    return scalar;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(lst) {
    return FpInvertBatch(this, lst, true);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(a, b, condition) {
    abool2(condition, "condition");
    return condition ? b : a;
  }
};
function Field(ORDER, opts = {}) {
  Object.freeze(_Field.prototype);
  return new _Field(ORDER, opts);
}

// node_modules/@noble/curves/abstract/curve.js
var _0n3 = /* @__PURE__ */ BigInt(0);
var _1n3 = /* @__PURE__ */ BigInt(1);
var _4n2 = /* @__PURE__ */ BigInt(4);
var BLIND_BYTES = 16;
var BLIND_BITS = 128;
var FW_WINDOW = 5;
var TABLE_BYTES_MAX = /* @__PURE__ */ (() => 2 ** 31)();
function validatePointCons(Point) {
  const pc = Point;
  if (typeof pc !== "function")
    throw new TypeError('"Point" expected constructor, got type=' + typeof Point);
  afunction(pc.fromAffine, "Point.fromAffine");
  afunction(pc.fromBytes, "Point.fromBytes");
  afunction(pc.fromHex, "Point.fromHex");
  aobject(pc.BASE, "Point.BASE");
  aobject(pc.ZERO, "Point.ZERO");
  validateField(pc.Fp);
  validateField(pc.Fn);
}
function normalizeZ(c, points) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  const invertedZs = FpInvertBatch(c.Fp, points.map((p) => p.Z));
  return points.map((p, i) => c.fromAffine(p.toAffine(invertedZs[i])));
}
function validateW(W, bits2, min = 1) {
  anumber2(W, "windowSize");
  if (W < min || W > bits2)
    throw new RangeError("invalid window size, expected [" + min + ".." + bits2 + "], got W=" + W);
}
function validateTableBytes(numPoints, fpBytes) {
  const bytes = numPoints * (4 * fpBytes + 128);
  if (bytes > TABLE_BYTES_MAX)
    throw new RangeError("invalid window size: table would need ~" + Math.ceil(bytes / 2 ** 20) + " MiB, max " + TABLE_BYTES_MAX / 2 ** 20 + " MiB");
}
function probeRandomBytes(randomBytes3, length) {
  if (randomBytes3 === void 0)
    return void 0;
  afunction(randomBytes3, "randomBytes");
  try {
    const probe = randomBytes3(length);
    if (!isBytes2(probe) || probe.length !== length)
      return void 0;
  } catch {
    return void 0;
  }
  return randomBytes3;
}
function validateMSMPoints(points, c) {
  aarray(points, "points");
  points.forEach((p, i) => {
    if (!(p instanceof c))
      throw new Error("invalid point at index " + i);
  });
}
function validateMSMScalars(scalars, field, maxScalar) {
  if (!Array.isArray(scalars))
    throw new Error("array of scalars expected");
  scalars.forEach((s, i) => {
    const ok = maxScalar === void 0 ? field.isValid(s) : isPosBig(s) && s < maxScalar;
    if (!ok)
      throw new Error("invalid scalar at index " + i);
  });
}
var pointWindowSizes = /* @__PURE__ */ new WeakMap();
function getWindowSize(P) {
  return pointWindowSizes.get(P) || 1;
}
function oddMultiples(p, size) {
  const dbl = p.double();
  const t2 = [p];
  for (let j = 1; j < size; j++)
    t2.push(t2[j - 1].add(dbl));
  return t2;
}
function wnafDigits(n, W) {
  const size = 2 ** W;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const d = [];
  while (n > _0n3) {
    let w = 0;
    if (n & _1n3) {
      w = Number(n & mask);
      if (w >= half)
        w -= size;
      n -= BigInt(w);
    }
    d.push(w);
    n >>= _1n3;
  }
  return d;
}
function signedWindowDigits(n, W, windows) {
  const size = 2 ** W;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const shiftBy = BigInt(W);
  const d = [];
  for (let w = 0; w < windows; w++) {
    let v = Number(n & mask);
    n >>= shiftBy;
    if (v > half) {
      v -= size;
      n += _1n3;
    }
    d.push(v);
  }
  if (n !== _0n3)
    throw new Error("invalid wnaf");
  return d;
}
function wnafWalk(zero, tables, digits) {
  let max2 = 0;
  for (const d of digits)
    max2 = Math.max(max2, d.length);
  let acc = zero;
  for (let bit = max2 - 1; bit >= 0; bit--) {
    if (bit !== max2 - 1)
      acc = acc.double();
    for (let i = 0; i < digits.length; i++) {
      const w = digits[i][bit];
      if (w) {
        const item = tables[i][Math.abs(w) - 1 >> 1];
        acc = acc.add(w < 0 ? item.negate() : item);
      }
    }
  }
  return acc;
}
var ScalarMultiplier = class {
  // Parametrized with a given Point class (not individual point)
  constructor(Point, randomBytes3) {
    __publicField(this, "Point");
    __publicField(this, "BASE");
    __publicField(this, "ZERO");
    __publicField(this, "randomBytes");
    __publicField(this, "wnafPrecomputes", /* @__PURE__ */ new WeakMap());
    __publicField(this, "baseCanBeBlinded");
    __publicField(this, "bits");
    validatePointCons(Point);
    this.randomBytes = probeRandomBytes(randomBytes3, BLIND_BYTES);
    this.Point = Point;
    this.BASE = Point.BASE;
    this.ZERO = Point.ZERO;
    this.bits = Point.Fn.BITS;
  }
  /**
   * Creates a signed fixed-window wNAF precomputation table: for every window w, the
   * multiples `[1..2^(W−1)]⋅2^(w⋅W)⋅P`, flattened. All doublings are baked into the table,
   * so cached multiplication is additions-only. `windows = ceil(bits/W) + 1`: the extra
   * window absorbs the final carry of signed-digit recoding.
   * For a 256-bit curve and W=6, the table is 44⋅32 = 1408 points.
   * @param point - Point instance
   * @param W - window size
   * @param bits - scalar bitlength the table must cover
   */
  buildWnafTable(point, W, bits2) {
    const windows = Math.ceil(bits2 / W) + 1;
    const half = 2 ** (W - 1);
    const comp = [];
    let base = point;
    for (let w = 0; w < windows; w++) {
      let acc = base;
      for (let i = 0; i < half; i++) {
        comp.push(acc);
        acc = acc.add(base);
      }
      base = comp[comp.length - 1].double();
    }
    return { W, bits: bits2, windows, comp };
  }
  /**
   * Implements ec multiplication using precomputed signed fixed-window wNAF tables.
   * Constant-time: fixed window count with one table addition per window — zero digits feed
   * the fake accumulator — and no doublings; the lookup scans the whole window slice.
   * Scalar bounds are validated by the public entry points ({@link ScalarMultiplier.mulCT},
   * {@link ScalarMultiplier.mulCTBlinded}, {@link ScalarMultiplier.mulUnsafe});
   * signedWindowDigits throws if `n` exceeds the table.
   * @returns real and fake (for const-time) points
   */
  wnafCachedCT(precomputes, n) {
    const { W, windows, comp } = precomputes;
    const half = 2 ** (W - 1);
    const digits = signedWindowDigits(n, W, windows);
    let p = this.ZERO;
    let f = this.BASE;
    for (let w = 0; w < windows; w++) {
      const digit = digits[w];
      const start = w * half;
      const idx = Math.abs(digit) - 1;
      let sel = comp[start];
      for (let i = 1; i < half; i++)
        sel = i === idx ? comp[start + i] : sel;
      const neg = sel.negate();
      if (digit === 0)
        f = f.add(comp[start]);
      else
        p = p.add(digit < 0 ? neg : sel);
    }
    return { p, f };
  }
  // Cache key is point identity plus (W, bits); at most two entries exist per point (public-width
  // `Fn.BITS` and blinded `Fn.BITS + BLIND_BITS`). Callers must not reuse the same point with
  // incompatible `transform(...)` layouts and expect a separate cache entry.
  getWnafPrecomputes(W, point, bits2, transform) {
    let entries = this.wnafPrecomputes.get(point);
    let comp = entries?.find((entry) => entry.W === W && entry.bits === bits2);
    if (!comp) {
      comp = this.buildWnafTable(point, W, bits2);
      if (typeof transform === "function")
        comp = { ...comp, comp: transform(comp.comp) };
      if (!entries) {
        entries = [];
        this.wnafPrecomputes.set(point, entries);
      }
      entries.push(comp);
    }
    return comp;
  }
  assertPoint(point) {
    if (!(point instanceof this.Point))
      throw new TypeError('"point" expected Point instance, got type=' + typeof point);
  }
  // Shared prologue of the constant-time entry points. Rejects scalar 0: in key/signature-style
  // callers a zero scalar means broken upstream plumbing, and concrete Points already reject it.
  // Uses inRange instead of Fn.isValidNot0: validateField() only certifies the arithmetic subset.
  validateMulInput(point, scalar) {
    this.assertPoint(point);
    if (!inRange(scalar, _1n3, this.Point.Fn.ORDER))
      throw new Error("invalid scalar");
  }
  // Constant-time dispatch shared by mulCT / mulCTBlinded. Un-precomputed points (W===1, e.g.
  // ECDH peer keys) skip building a throwaway cached table in favor of a small fixed-window
  // multiply. `n` must be < 2^bits.
  runCT(point, n, bits2, transform) {
    const W = getWindowSize(point);
    if (W === 1)
      return this.fixedWindowCT(point, n, bits2);
    return this.wnafCachedCT(this.getWnafPrecomputes(W, point, bits2, transform), n);
  }
  mulCT(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    return this.runCT(point, scalar, this.bits, transform);
  }
  mulCTBlinded(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    if (this.randomBytes === void 0)
      throw new Error("randomBytes is required for scalar blinding");
    const bits2 = this.Point.Fn.BITS + BLIND_BITS;
    const blind = this.randomBytes(BLIND_BYTES);
    if (!isBytes2(blind) || blind.length !== BLIND_BYTES)
      throw new Error("randomBytes returned invalid byte array");
    blind[0] = blind[0] & 63 | 128;
    const n = scalar + bytesToNumberBE(blind) * this.Point.Fn.ORDER;
    return this.runCT(point, n, bits2, transform);
  }
  /**
   * Constant-time multiplication `n*point` for an un-precomputed point, via a small fixed window.
   * A cached wNAF table only pays off when reused; a flat 2^FW_WINDOW table (`size-1` adds) is
   * far cheaper to build for a single use. The point-operation sequence is independent of `n`:
   * build the table, then per window exactly FW_WINDOW doublings, a data-oblivious scan over
   * every table entry, and one addition (adds the identity when the window digit is 0 — never
   * skipped).
   *
   * `n` must be `< 2^bits`. Assumes complete addition (adding the identity costs the same as any
   * add), which holds for the Weierstrass/Edwards point types used here. The table is left in
   * projective form (no normalizeZ): normalizing this small a table costs more than the
   * mixed-add savings it would buy for a single multiply.
   * @returns real point `p`; `f` duplicates it only to match {@link wnafCachedCT}'s return shape
   * (this path needs no fake accumulator — its op-count is already scalar-independent).
   */
  fixedWindowCT(point, n, bits2) {
    const W = FW_WINDOW;
    const size = 1 << W;
    const mask = bitMask(W);
    const table = new Array(size);
    table[0] = this.ZERO;
    for (let i = 1; i < size; i++)
      table[i] = table[i - 1].add(point);
    const windows = Math.ceil(bits2 / W);
    let acc = this.ZERO;
    for (let window = windows - 1; window >= 0; window--) {
      if (window !== windows - 1)
        for (let d = 0; d < W; d++)
          acc = acc.double();
      const digit = Number(n >> BigInt(window * W) & mask);
      let sel = table[0];
      for (let i = 1; i < size; i++)
        sel = i === digit ? table[i] : sel;
      acc = acc.add(sel);
    }
    return { p: acc, f: acc };
  }
  shouldBlind(point, cofactor) {
    if (this.randomBytes === void 0)
      return false;
    if (cofactor === _1n3)
      return true;
    if (point !== this.BASE)
      return false;
    if (this.baseCanBeBlinded === void 0)
      this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0();
    return this.baseCanBeBlinded;
  }
  mulSecret(point, scalar, cofactor, transform) {
    return this.shouldBlind(point, cofactor) ? this.mulCTBlinded(point, scalar, transform) : this.mulCT(point, scalar, transform);
  }
  mulUnsafe(point, scalar, transform) {
    this.assertPoint(point);
    if (!isPosBig(scalar))
      throw new Error("invalid scalar");
    const W = getWindowSize(point);
    if (W === 1 || scalar >= this.Point.Fn.ORDER)
      return mulAddUnsafe(this.Point, [point], [scalar], true);
    const precomputes = this.getWnafPrecomputes(W, point, this.bits, transform);
    return this.wnafCachedCT(precomputes, scalar).p;
  }
  // Remembers the window size used for precomputed wNAF multiplication of the given point
  // and drops any previously built tables. Usually only the base point is precomputed.
  // W=1 resets the point to the un-precomputed (table-less) paths.
  // W is additionally capped so tables stay under ~2 GiB ({@link TABLE_BYTES_MAX}).
  setWindowSize(point, W) {
    this.assertPoint(point);
    validateW(W, this.bits);
    const windows = Math.ceil((this.bits + BLIND_BITS) / W) + 1;
    validateTableBytes(windows * 2 ** (W - 1), this.Point.Fp.BYTES);
    pointWindowSizes.set(point, W);
    this.wnafPrecomputes.delete(point);
  }
  // True when a window size is set: tables themselves are built lazily on first multiply.
  hasWindowSize(point) {
    return getWindowSize(point) !== 1;
  }
};
function mulAddUnsafe(c, points, scalars, allowOversized = false) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  abool2(allowOversized, "allowOversized");
  validateMSMScalars(scalars, c.Fn, allowOversized ? c.Fn.ORDER ** _4n2 : void 0);
  if (points.length !== scalars.length)
    throw new Error("arrays of points and scalars must have equal length");
  const tables = points.map((p) => oddMultiples(p, 4));
  const digits = scalars.map((n) => wnafDigits(n, 4));
  return wnafWalk(c.ZERO, tables, digits);
}
function createField(order, field, isLE2) {
  if (field) {
    if (field.ORDER !== order)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    validateField(field);
    return field;
  } else {
    return Field(order, { isLE: isLE2 });
  }
}
function createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
  if (type !== "weierstrass" && type !== "edwards")
    throw new Error('expected curve type "weierstrass" or "edwards"');
  if (FpFnLE === void 0)
    FpFnLE = type === "edwards";
  if (!CURVE || typeof CURVE !== "object")
    throw new Error(`expected valid ${type} CURVE object`);
  validateObject(curveOpts);
  const _b2 = type === "weierstrass" ? "b" : "d";
  const own = {};
  for (const p of ["p", "n", "h", "Gx", "Gy", "a", _b2]) {
    const val = _getOwnOption(CURVE, p);
    if (val !== void 0)
      own[p] = val;
  }
  for (const p of ["p", "n", "h"]) {
    const val = own[p];
    if (!(isPosBig(val) && val !== _0n3))
      throw new Error(`CURVE.${p} must be positive bigint`);
  }
  const Fp = createField(own.p, _getOwnOption(curveOpts, "Fp"), FpFnLE);
  const Fn = createField(own.n, _getOwnOption(curveOpts, "Fn"), FpFnLE);
  for (const p of ["Gx", "Gy", "a", _b2]) {
    if (!Fp.isValid(own[p]))
      throw new Error(`CURVE.${p} must be valid field element of CURVE.Fp`);
  }
  CURVE = Object.freeze({ ...CURVE, ...own });
  return { CURVE, Fp, Fn };
}
function createKeygen(randomSecretKey, getPublicKey) {
  return function keygen(seed) {
    const secretKey = randomSecretKey(seed);
    return { secretKey, publicKey: getPublicKey(secretKey) };
  };
}

// node_modules/@noble/curves/abstract/edwards.js
var _0n4 = /* @__PURE__ */ BigInt(0);
var _1n4 = /* @__PURE__ */ BigInt(1);
var _2n2 = /* @__PURE__ */ BigInt(2);
var _4n3 = /* @__PURE__ */ BigInt(4);
var _8n2 = /* @__PURE__ */ BigInt(8);
function isEdValidXY(Fp, CURVE, x, y) {
  const x2 = Fp.sqr(x);
  const y2 = Fp.sqr(y);
  const left = Fp.add(Fp.mul(CURVE.a, x2), y2);
  const right = Fp.add(Fp.ONE, Fp.mul(CURVE.d, Fp.mul(x2, y2)));
  return Fp.eql(left, right);
}
function edwards(params, extraOpts = {}) {
  validateObject(extraOpts, {}, { FpFnLE: "boolean" }, "extraOpts");
  const opts = extraOpts;
  const validated = createCurveFields("edwards", params, opts, _getOwnOption(opts, "FpFnLE"));
  const { Fp, Fn } = validated;
  let CURVE = validated.CURVE;
  const { h: cofactor } = CURVE;
  if (FpLegendre(Fp, CURVE.a) !== 1)
    throw new Error("edwards: CURVE.a must be a square in Fp for complete addition formulas");
  if (FpLegendre(Fp, CURVE.d) !== -1)
    throw new Error("edwards: CURVE.d must be a non-square in Fp for complete addition formulas");
  validateObject(opts, {}, { uvRatio: "function", randomBytes: "function" });
  const randomBytes3 = _getOwnOption(opts, "randomBytes") ?? randomBytes2;
  const uvRatioOpt = _getOwnOption(opts, "uvRatio");
  const MASK = _2n2 << BigInt(Fp.BYTES * 8) - _1n4;
  if (!Fp.isLE)
    throw new RangeError("edwards: Fp must be little-endian");
  if (Fp.ORDER >= MASK >> _1n4)
    throw new RangeError("edwards: Fp needs a spare top bit for the sign of x, use wider Fp");
  function isOdd(n) {
    if (!Fp.isOdd)
      throw new Error("Field does not have .isOdd()");
    return Fp.isOdd(n);
  }
  const uvRatio2 = uvRatioOpt === void 0 ? (u, v) => {
    try {
      return { isValid: true, value: Fp.sqrt(Fp.div(u, v)) };
    } catch (e) {
      return { isValid: false, value: _0n4 };
    }
  } : uvRatioOpt;
  if (!isEdValidXY(Fp, CURVE, CURVE.Gx, CURVE.Gy))
    throw new Error("bad curve params: generator point");
  const mulA = Fp.eql(CURVE.a, Fp.neg(Fp.ONE)) ? (x) => Fp.neg(x) : Fp.eql(CURVE.a, Fp.ONE) ? (x) => x : (x) => Fp.mul(CURVE.a, x);
  function acoord(title, n, banZero = false) {
    const min = banZero ? _1n4 : _0n4;
    aInRange("coordinate " + title, n, min, Fp.ORDER);
    return n;
  }
  function aedpoint(other) {
    if (!(other instanceof Point))
      throw new Error("EdwardsPoint expected");
  }
  const _Point = class _Point {
    constructor(X, Y, Z, T2) {
      __publicField(this, "X");
      __publicField(this, "Y");
      __publicField(this, "Z");
      __publicField(this, "T");
      this.X = acoord("x", X);
      this.Y = acoord("y", Y);
      this.Z = acoord("z", Z, true);
      this.T = acoord("t", T2);
      Object.freeze(this);
    }
    static CURVE() {
      return CURVE;
    }
    /**
     * Create one extended Edwards point from affine coordinates.
     * Does NOT validate that the point is on-curve or torsion-free.
     * Use `.assertValidity()` on adversarial inputs.
     */
    static fromAffine(p) {
      if (p instanceof _Point)
        throw new Error("extended point not allowed");
      const { x, y } = p || {};
      acoord("x", x);
      acoord("y", y);
      return new _Point(x, y, Fp.ONE, Fp.mul(x, y));
    }
    // Uses algo from RFC8032 5.1.3.
    static fromBytes(bytes, zip215 = false) {
      const len = Fp.BYTES;
      const { a, d } = CURVE;
      bytes = copyBytes(abytes2(bytes, len, "point"));
      abool2(zip215, "zip215");
      const normed = copyBytes(bytes);
      const lastByte = bytes[len - 1];
      normed[len - 1] = lastByte & ~128;
      const y = bytesToNumberLE(normed);
      const max2 = zip215 ? MASK : Fp.ORDER;
      aInRange("point.y", y, _0n4, max2);
      const y2 = Fp.sqr(y);
      const u = Fp.sub(y2, Fp.ONE);
      const v = Fp.sub(Fp.mulN(d, y2), a);
      let { isValid, value: x } = uvRatio2(u, v);
      if (!isValid)
        throw new RangeError("bad point: invalid y coordinate");
      const isXOdd = isOdd(x);
      const isLastByteOdd = (lastByte & 128) !== 0;
      if (!zip215 && Fp.is0(x) && isLastByteOdd)
        throw new RangeError("bad point: x=0 and x_0=1");
      if (isLastByteOdd !== isXOdd)
        x = Fp.neg(x);
      return _Point.fromAffine({ x, y: zip215 ? Fp.create(y) : y });
    }
    static fromHex(hex, zip215 = false) {
      return _Point.fromBytes(hexToBytes2(hex), zip215);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    precompute(windowSize = 6, isLazy = true) {
      abool2(isLazy, "isLazy");
      wnaf.setWindowSize(this, windowSize);
      if (!isLazy)
        this.multiply(_2n2);
      return this;
    }
    // Useful in fromAffine() - not for fromBytes(), which always created valid points.
    assertValidity() {
      const p = this;
      const { a, d } = CURVE;
      if (p.is0())
        throw new RangeError("bad point: ZERO");
      const { X, Y, Z, T: T2 } = p;
      const X2 = Fp.sqr(X);
      const Y2 = Fp.sqr(Y);
      const Z2 = Fp.sqr(Z);
      const Z4 = Fp.sqr(Z2);
      const aX2 = Fp.mul(X2, a);
      const left = Fp.mul(Fp.add(aX2, Y2), Z2);
      const right = Fp.add(Z4, Fp.mul(d, Fp.mul(X2, Y2)));
      if (!Fp.eql(left, right))
        throw new RangeError("bad point: equation left != right (1)");
      const XY = Fp.mul(X, Y);
      const ZT = Fp.mul(Z, T2);
      if (!Fp.eql(XY, ZT))
        throw new RangeError("bad point: equation left != right (2)");
    }
    // Compare one point to another.
    equals(other) {
      aedpoint(other);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      const X1Z2 = Fp.mul(X1, Z2);
      const X2Z1 = Fp.mul(X2, Z1);
      const Y1Z2 = Fp.mul(Y1, Z2);
      const Y2Z1 = Fp.mul(Y2, Z1);
      return Fp.eql(X1Z2, X2Z1) && Fp.eql(Y1Z2, Y2Z1);
    }
    is0() {
      return this.equals(_Point.ZERO);
    }
    negate() {
      return new _Point(Fp.neg(this.X), this.Y, this.Z, Fp.neg(this.T));
    }
    // Fast algo for doubling Extended Point.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#doubling-dbl-2008-hwcd
    // Cost: 4M + 4S + 1*a + 6add + 1*2.
    double() {
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const A = Fp.sqr(X1);
      const B = Fp.sqr(Y1);
      const C = Fp.mul(Fp.sqr(Z1), _2n2);
      const D = mulA(A);
      const x1y1 = Fp.addN(X1, Y1);
      const E = Fp.sub(Fp.subN(Fp.sqr(x1y1), A), B);
      const G = Fp.addN(D, B);
      const F = Fp.subN(G, C);
      const H = Fp.subN(D, B);
      const X3 = Fp.mul(E, F);
      const Y3 = Fp.mul(G, H);
      const T3 = Fp.mul(E, H);
      const Z3 = Fp.mul(F, G);
      return new _Point(X3, Y3, Z3, T3);
    }
    // Fast algo for adding 2 Extended Points.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#addition-add-2008-hwcd
    // Cost: 9M + 1*a + 1*d + 7add.
    add(other) {
      aedpoint(other);
      const { d } = CURVE;
      const { X: X1, Y: Y1, Z: Z1, T: T1 } = this;
      const { X: X2, Y: Y2, Z: Z2, T: T2 } = other;
      const A = Fp.mul(X1, X2);
      const B = Fp.mul(Y1, Y2);
      const C = Fp.mul(Fp.mulN(T1, d), T2);
      const D = Fp.mul(Z1, Z2);
      const E = Fp.sub(Fp.subN(Fp.mulN(Fp.addN(X1, Y1), Fp.addN(X2, Y2)), A), B);
      const F = Fp.subN(D, C);
      const G = Fp.addN(D, C);
      const H = Fp.sub(B, mulA(A));
      const X3 = Fp.mul(E, F);
      const Y3 = Fp.mul(G, H);
      const T3 = Fp.mul(E, H);
      const Z3 = Fp.mul(F, G);
      return new _Point(X3, Y3, Z3, T3);
    }
    subtract(other) {
      aedpoint(other);
      return this.add(other.negate());
    }
    // Constant-time multiplication.
    multiply(scalar) {
      if (!Fn.isValidNot0(scalar))
        throw new RangeError("invalid scalar: expected 1 <= sc < curve.n");
      const { p, f } = wnaf.mulSecret(this, scalar, cofactor, normalize);
      return normalize([p, f])[0];
    }
    // Non-constant-time multiplication. Uses double-and-add algorithm.
    // It's faster, but should only be used when you don't care about
    // an exposed private key e.g. sig verification.
    // Keeps the same subgroup-scalar contract: 0 is allowed for public-scalar callers, but
    // n and larger values are rejected instead of being reduced mod n to the identity point.
    multiplyUnsafe(scalar) {
      if (!Fn.isValid(scalar))
        throw new RangeError("invalid scalar: expected 0 <= sc < curve.n");
      if (scalar === _0n4)
        return _Point.ZERO;
      if (this.is0() || scalar === _1n4)
        return this;
      return wnaf.mulUnsafe(this, scalar, normalize);
    }
    // Checks if point is of small order.
    // If you add something to small order point, you will have "dirty"
    // point with torsion component.
    // Clears cofactor and checks if the result is 0.
    isSmallOrder() {
      return this.clearCofactor().is0();
    }
    // Multiplies point by curve order and checks if the result is 0.
    // Returns `false` is the point is dirty.
    isTorsionFree() {
      return wnaf.mulUnsafe(this, CURVE.n).is0();
    }
    // Converts Extended point to default (x, y) coordinates.
    // Can accept precomputed Z^-1 - for example, from invertBatch.
    toAffine(invertedZ) {
      const p = this;
      let iz = invertedZ;
      if (iz != null && typeof iz !== "bigint")
        throw new TypeError('"invertedZ" expected bigint, got type=' + typeof iz);
      const { X, Y, Z } = p;
      const is0 = p.is0();
      if (iz == null)
        iz = is0 ? Fp.create(_8n2) : Fp.inv(Z);
      const x = Fp.mul(X, iz);
      const y = Fp.mul(Y, iz);
      const zz = Fp.mul(Z, iz);
      if (is0)
        return { x: Fp.ZERO, y: Fp.ONE };
      if (!Fp.eql(zz, Fp.ONE))
        throw new Error("invZ was invalid");
      return { x, y };
    }
    clearCofactor() {
      if (cofactor === _1n4)
        return this;
      if (cofactor === _2n2)
        return this.double();
      if (cofactor === _4n3)
        return this.double().double();
      if (cofactor === _8n2)
        return this.double().double().double();
      return this.multiplyUnsafe(cofactor);
    }
    toBytes() {
      const { x, y } = this.toAffine();
      const bytes = Fp.toBytes(y);
      bytes[bytes.length - 1] |= isOdd(x) ? 128 : 0;
      return bytes;
    }
    toHex() {
      return bytesToHex2(this.toBytes());
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  };
  __publicField(_Point, "BASE", new _Point(CURVE.Gx, CURVE.Gy, Fp.ONE, Fp.mul(CURVE.Gx, CURVE.Gy)));
  __publicField(_Point, "ZERO", new _Point(Fp.ZERO, Fp.ONE, Fp.ONE, Fp.ZERO));
  __publicField(_Point, "Fp", Fp);
  __publicField(_Point, "Fn", Fn);
  let Point = _Point;
  const normalize = (points) => normalizeZ(Point, points);
  const wnaf = new ScalarMultiplier(Point, randomBytes3);
  if (wnaf.bits >= 6)
    Point.BASE.precompute(6);
  Object.freeze(Point.prototype);
  Object.freeze(Point);
  return Point;
}

// node_modules/@noble/curves/abstract/montgomery.js
var _0n5 = /* @__PURE__ */ BigInt(0);
var _1n5 = /* @__PURE__ */ BigInt(1);
var _2n3 = /* @__PURE__ */ BigInt(2);
function cmask(P, swap) {
  return P + swap - (swap >> _1n5 << _1n5);
}
function cswap(P) {
  const offset = BigInt(6) * P;
  return (mask, x_2, x_3) => {
    const sum = x_2 + x_3;
    const d = offset + x_3 - x_2;
    const a = (d * mask + x_2) % P;
    return { x_2: a, x_3: sum - a };
  };
}
function validateOpts(curve) {
  validateObject(curve, {
    P: "bigint",
    type: "string",
    adjustScalarBytes: "function",
    powPminus2: "function"
  }, {
    randomBytes: "function",
    scalarMultBase: "function"
  });
  const c = curve;
  return Object.freeze({
    ...c,
    P: c.P,
    type: c.type,
    adjustScalarBytes: c.adjustScalarBytes,
    powPminus2: c.powPminus2,
    randomBytes: _getOwnOption(c, "randomBytes"),
    scalarMultBase: _getOwnOption(c, "scalarMultBase")
  });
}
function montgomery(curveDef) {
  const CURVE = validateOpts(curveDef);
  const { P, type, adjustScalarBytes: adjustScalarBytes2, powPminus2, randomBytes: rand } = CURVE;
  const mulBaseHook = CURVE.scalarMultBase;
  const is25519 = type === "x25519";
  if (!is25519 && type !== "x448")
    throw new Error("invalid type");
  const randomBytes_ = rand === void 0 ? randomBytes2 : rand;
  const montgomeryBits = is25519 ? 255 : 448;
  const swap = cswap(P);
  const fieldLen = is25519 ? 32 : 56;
  const Gu = is25519 ? BigInt(9) : BigInt(5);
  const a24 = is25519 ? BigInt(121665) : BigInt(39081);
  const minScalar = is25519 ? _2n3 ** BigInt(254) : _2n3 ** BigInt(447);
  const maxAdded = is25519 ? BigInt(8) * (_2n3 ** BigInt(251) - _1n5) : BigInt(4) * (_2n3 ** BigInt(445) - _1n5);
  const maxScalar = minScalar + maxAdded + _1n5;
  const modP = (n) => mod(n, P);
  const GuBytes = encodeU(Gu);
  function encodeU(u) {
    return numberToBytesLE(modP(u), fieldLen);
  }
  function decodeU(u) {
    const _u = copyBytes(abytes2(u, fieldLen, "uCoordinate"));
    if (is25519)
      _u[31] &= 127;
    return modP(bytesToNumberLE(_u));
  }
  function decodeScalar(scalar) {
    return bytesToNumberLE(adjustScalarBytes2(copyBytes(abytes2(scalar, fieldLen, "scalar"))));
  }
  const lowOrderU = new Set(is25519 ? [
    _0n5,
    _1n5,
    P - _1n5,
    BigInt("325606250916557431795983626356110631294008115727848805560023387167927233504"),
    BigInt("39382357235489614581723060781553021112529911719440698176882885853963445705823")
  ] : [_0n5, _1n5, P - _1n5]);
  function scalarMult(scalar, u) {
    const pointU = decodeU(u);
    if (lowOrderU.has(pointU))
      throw new Error("invalid private or public key received");
    const pu = montgomeryLadder(pointU, decodeScalar(scalar));
    if (pu === _0n5)
      throw new Error("invalid private or public key received");
    return encodeU(pu);
  }
  function scalarMultBase(scalar) {
    if (mulBaseHook === void 0)
      return scalarMult(scalar, GuBytes);
    const k = decodeScalar(scalar);
    aInRange("scalar", k, minScalar, maxScalar);
    const pu = modP(mulBaseHook(k));
    if (pu === _0n5)
      throw new Error("invalid private or public key received");
    return encodeU(pu);
  }
  const getPublicKey = scalarMultBase;
  const getSharedSecret = scalarMult;
  function montgomeryLadder(u, scalar) {
    aInRange("u", u, _0n5, P);
    aInRange("scalar", scalar, minScalar, maxScalar);
    const k = scalar;
    const x_1 = P + u;
    let x_2 = _1n5;
    let z_2 = _0n5;
    let x_3 = u;
    let z_3 = _1n5;
    const kx = k ^ k >> _1n5;
    for (let t2 = BigInt(montgomeryBits - 1); t2 >= _0n5; t2--) {
      const mask2 = cmask(P, kx >> t2);
      ({ x_2, x_3 } = swap(mask2, x_2, x_3));
      ({ x_2: z_2, x_3: z_3 } = swap(mask2, z_2, z_3));
      const A = x_2 + z_2;
      const AA = modP(A * A);
      const B = x_2 - z_2;
      const BB = modP(B * B);
      const E = AA - BB;
      const C = x_3 + z_3;
      const D = x_3 - z_3;
      const DA = modP(D * A);
      const CB = modP(C * B);
      const dacb = DA + CB;
      const da_cb = DA - CB;
      x_3 = modP(dacb * dacb);
      z_3 = modP(x_1 * modP(da_cb * da_cb));
      x_2 = modP(AA * BB);
      z_2 = modP(E * (AA + modP(a24 * E)));
    }
    const mask = cmask(P, k);
    ({ x_2, x_3 } = swap(mask, x_2, x_3));
    ({ x_2: z_2, x_3: z_3 } = swap(mask, z_2, z_3));
    const z2 = powPminus2(z_2);
    return modP(x_2 * z2);
  }
  const lengths = {
    secretKey: fieldLen,
    publicKey: fieldLen,
    seed: fieldLen
  };
  const randomSecretKey = (seed) => {
    seed = seed === void 0 ? randomBytes_(fieldLen) : seed;
    abytes2(seed, lengths.seed, "seed");
    return seed;
  };
  const utils = { randomSecretKey };
  Object.freeze(lengths);
  Object.freeze(utils);
  return Object.freeze({
    keygen: createKeygen(randomSecretKey, getPublicKey),
    getSharedSecret,
    getPublicKey,
    scalarMult,
    scalarMultBase,
    utils,
    GuBytes: GuBytes.slice(),
    lengths
  });
}

// node_modules/@noble/curves/ed25519.js
var _0n6 = /* @__PURE__ */ BigInt(0);
var _1n6 = /* @__PURE__ */ BigInt(1);
var _2n4 = /* @__PURE__ */ BigInt(2);
var _3n2 = /* @__PURE__ */ BigInt(3);
var _5n2 = /* @__PURE__ */ BigInt(5);
var _8n3 = /* @__PURE__ */ BigInt(8);
var ed25519_CURVE_p = /* @__PURE__ */ BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed");
var ed25519_CURVE = /* @__PURE__ */ (() => ({
  p: ed25519_CURVE_p,
  n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
  h: _8n3,
  a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
  d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
  Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
  Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
}))();
function ed25519_pow_2_252_3(x) {
  const _10n = BigInt(10), _20n = BigInt(20), _40n = BigInt(40), _80n = BigInt(80);
  const P = ed25519_CURVE_p;
  const x2 = x * x % P;
  const b2 = x2 * x % P;
  const b4 = pow2(b2, _2n4, P) * b2 % P;
  const b5 = pow2(b4, _1n6, P) * x % P;
  const b10 = pow2(b5, _5n2, P) * b5 % P;
  const b20 = pow2(b10, _10n, P) * b10 % P;
  const b40 = pow2(b20, _20n, P) * b20 % P;
  const b80 = pow2(b40, _40n, P) * b40 % P;
  const b160 = pow2(b80, _80n, P) * b80 % P;
  const b240 = pow2(b160, _80n, P) * b80 % P;
  const b250 = pow2(b240, _10n, P) * b10 % P;
  const pow_p_5_8 = pow2(b250, _2n4, P) * x % P;
  return { pow_p_5_8, b2 };
}
function adjustScalarBytes(bytes) {
  bytes[0] &= 248;
  bytes[31] &= 127;
  bytes[31] |= 64;
  return bytes;
}
var ED25519_SQRT_M1 = /* @__PURE__ */ BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752");
function uvRatio(u, v) {
  const P = ed25519_CURVE_p;
  const v3 = mod(v * v * v, P);
  const v7 = mod(v3 * v3 * v, P);
  const pow3 = ed25519_pow_2_252_3(u * v7).pow_p_5_8;
  let x = mod(u * v3 * pow3, P);
  const vx2 = mod(v * x * x, P);
  const root1 = x;
  const root2 = mod(x * ED25519_SQRT_M1, P);
  const useRoot1 = vx2 === u;
  const useRoot2 = vx2 === mod(-u, P);
  const noRoot = vx2 === mod(-u * ED25519_SQRT_M1, P);
  if (useRoot1)
    x = root1;
  if (useRoot2 || noRoot)
    x = root2;
  if (isNegativeLE(x, P))
    x = mod(-x, P);
  return { isValid: useRoot1 || useRoot2, value: x };
}
var ed25519_Point = /* @__PURE__ */ edwards(ed25519_CURVE, { uvRatio });
var x25519 = /* @__PURE__ */ (() => {
  const P = ed25519_CURVE_p;
  const powPminus2 = (x) => {
    const { pow_p_5_8, b2 } = ed25519_pow_2_252_3(x);
    return mod(pow2(pow_p_5_8, _3n2, P) * b2, P);
  };
  return montgomery({
    P,
    type: "x25519",
    powPminus2,
    adjustScalarBytes,
    // ~3x faster fixed-base: [k]B on the birationally-equivalent Edwards curve using cached
    // base tables, mapped back via u = (1+y)/(1-y) = (Z+Y)/(Z-Y) with one Fermat inversion.
    // Same construction as libsodium's crypto_scalarmult_curve25519_base.
    scalarMultBase: (k) => {
      const kn = mod(k, ed25519_Point.Fn.ORDER);
      if (kn === _0n6)
        return _0n6;
      const p = ed25519_Point.BASE.multiply(kn);
      return mod((p.Z + p.Y) * powPminus2(mod(p.Z - p.Y, P)), P);
    }
  });
})();

// node_modules/@noble/hashes/legacy.js
var SHA1_IV = /* @__PURE__ */ Uint32Array.from([
  1732584193,
  4023233417,
  2562383102,
  271733878,
  3285377520
]);
var K = /* @__PURE__ */ new Int32Array([
  3614090360,
  3905402710,
  606105819,
  3250441966,
  4118548399,
  1200080426,
  2821735955,
  4249261313,
  1770035416,
  2336552879,
  4294925233,
  2304563134,
  1804603682,
  4254626195,
  2792965006,
  1236535329,
  4129170786,
  3225465664,
  643717713,
  3921069994,
  3593408605,
  38016083,
  3634488961,
  3889429448,
  568446438,
  3275163606,
  4107603335,
  1163531501,
  2850285829,
  4243563512,
  1735328473,
  2368359562,
  4294588738,
  2272392833,
  1839030562,
  4259657740,
  2763975236,
  1272893353,
  4139469664,
  3200236656,
  681279174,
  3936430074,
  3572445317,
  76029189,
  3654602809,
  3873151461,
  530742520,
  3299628645,
  4096336452,
  1126891415,
  2878612391,
  4237533241,
  1700485571,
  2399980690,
  4293915773,
  2240044497,
  1873313359,
  4264355552,
  2734768916,
  1309151649,
  4149444226,
  3174756917,
  718787259,
  3951481745
]);
var md5F = (a, b, c, d, x, s) => {
  const F = (a + x | 0) + (d ^ b & (c ^ d)) | 0;
  return b + (F << s | F >>> 32 - s) | 0;
};
var md5G = (a, b, c, d, x, s) => {
  const F = (a + x | 0) + (b & d ^ c & ~d) | 0;
  return b + (F << s | F >>> 32 - s) | 0;
};
var md5H = (a, b, c, d, x, s) => {
  const F = (a + x | 0) + (b ^ (c ^ d)) | 0;
  return b + (F << s | F >>> 32 - s) | 0;
};
var md5I = (a, b, c, d, x, s) => {
  const F = (a + x | 0) + (c ^ (b | ~d)) | 0;
  return b + (F << s | F >>> 32 - s) | 0;
};
var MD5_IV = /* @__PURE__ */ SHA1_IV.slice(0, 4);
var MD5_W = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64));
var _MD5 = class extends HashMD {
  constructor() {
    super(64, 16, 8, true);
    __publicField(this, "A", MD5_IV[0] | 0);
    __publicField(this, "B", MD5_IV[1] | 0);
    __publicField(this, "C", MD5_IV[2] | 0);
    __publicField(this, "D", MD5_IV[3] | 0);
  }
  get() {
    const { A, B, C, D } = this;
    return [A, B, C, D];
  }
  set(A, B, C, D) {
    this.A = A | 0;
    this.B = B | 0;
    this.C = C | 0;
    this.D = D | 0;
  }
  _cloneInto(to) {
    (to || (to = new this.constructor())).set(...this.get());
    return this._cloneIntoMeta(to);
  }
  // BEGIN generated MD5 compression
  // Generated by test/misc/unrolled-legacy.js from RFC 1321. Do not edit by hand.
  // prettier-ignore
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4)
      MD5_W[i] = view.getInt32(offset, true);
    let { A, B, C, D } = this;
    for (let i = 0; i < 16; i += 4) {
      A = md5F(A, B, C, D, K[i] + MD5_W[i] | 0, 7);
      D = md5F(D, A, B, C, K[i + 1] + MD5_W[i + 1] | 0, 12);
      C = md5F(C, D, A, B, K[i + 2] + MD5_W[i + 2] | 0, 17);
      B = md5F(B, C, D, A, K[i + 3] + MD5_W[i + 3] | 0, 22);
    }
    for (let i = 16; i < 32; i += 4) {
      A = md5G(A, B, C, D, K[i] + MD5_W[5 * i + 1 & 15] | 0, 5);
      D = md5G(D, A, B, C, K[i + 1] + MD5_W[5 * (i + 1) + 1 & 15] | 0, 9);
      C = md5G(C, D, A, B, K[i + 2] + MD5_W[5 * (i + 2) + 1 & 15] | 0, 14);
      B = md5G(B, C, D, A, K[i + 3] + MD5_W[5 * (i + 3) + 1 & 15] | 0, 20);
    }
    for (let i = 32; i < 48; i += 4) {
      A = md5H(A, B, C, D, K[i] + MD5_W[3 * i + 5 & 15] | 0, 4);
      D = md5H(D, A, B, C, K[i + 1] + MD5_W[3 * (i + 1) + 5 & 15] | 0, 11);
      C = md5H(C, D, A, B, K[i + 2] + MD5_W[3 * (i + 2) + 5 & 15] | 0, 16);
      B = md5H(B, C, D, A, K[i + 3] + MD5_W[3 * (i + 3) + 5 & 15] | 0, 23);
    }
    for (let i = 48; i < 64; i += 4) {
      A = md5I(A, B, C, D, K[i] + MD5_W[7 * i & 15] | 0, 6);
      D = md5I(D, A, B, C, K[i + 1] + MD5_W[7 * (i + 1) & 15] | 0, 10);
      C = md5I(C, D, A, B, K[i + 2] + MD5_W[7 * (i + 2) & 15] | 0, 15);
      B = md5I(B, C, D, A, K[i + 3] + MD5_W[7 * (i + 3) & 15] | 0, 21);
    }
    this.set(A + this.A | 0, B + this.B | 0, C + this.C | 0, D + this.D | 0);
  }
  // END generated MD5 compression
  roundClean() {
    for (let i = 0; i < 16; i++)
      MD5_W[i] = 0;
  }
  destroy() {
    this.destroyed = true;
    this.set(0, 0, 0, 0);
    this.buffer.fill(0);
  }
};
var md5 = /* @__PURE__ */ _createHasher(() => new _MD5());

// node_modules/@noble/ciphers/utils.js
function isBytes3(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle3 = (title) => title ? `"${title}" ` : "";
function abool3(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle3(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function anumber3(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle3(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle3(title) + "expected integer >= 0, got " + n);
  return n;
}
function abytes3(value, length, title = "") {
  if (isBytes3(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber3(length, "length");
  const bytes = isBytes3(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle3(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
var aobject2 = (value, label2) => {
  if (value === null || typeof value !== "object" || Array.isArray(value) || ArrayBuffer.isView(value) || Object.prototype.toString.call(value) !== "[object Object]")
    throw new TypeError(label2 === "object" ? "expected valid options object" : `"${label2}" expected object, got ${value === null ? "null" : "type=" + typeof value}`);
};
var hasOwn2 = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function _getOwnOption2(opts, key) {
  if (hasOwn2(opts, key))
    return opts[key];
  if (!(key in opts))
    return void 0;
  for (let p = Object.getPrototypeOf(opts); p !== null; p = Object.getPrototypeOf(p)) {
    if (!hasOwn2(p, key))
      continue;
    if (p === Object.prototype)
      return void 0;
    throw new TypeError(`"${key}" option must be an own property`);
  }
  return void 0;
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
var isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
function overlapBytes(a, b) {
  if (!a.byteLength || !b.byteLength)
    return false;
  return a.buffer === b.buffer && // best we can do, may fail with an obscure Proxy
  a.byteOffset < b.byteOffset + b.byteLength && // a starts before b end
  b.byteOffset < a.byteOffset + a.byteLength;
}
function complexOverlapBytes(input, output) {
  if (overlapBytes(input, output) && input.byteOffset < output.byteOffset)
    throw new RangeError("complex overlap of input and output is not supported");
}
function checkOpts(defaults, opts) {
  aobject2(defaults, "defaults");
  aobject2(opts, "opts");
  if (hasOwn2(opts, "__proto__"))
    throw new TypeError('"opts.__proto__" is not allowed');
  const merged = defaults;
  const known = Object.keys(defaults);
  for (const k of known) {
    const v = _getOwnOption2(opts, k);
    if (hasOwn2(opts, k))
      merged[k] = v;
  }
  for (const k of Object.keys(opts))
    if (!hasOwn2(defaults, k))
      merged[k] = opts[k];
  return merged;
}
function _checkExtraAAD(args, withAAD, start = 0) {
  for (let i = start; i < args.length; i++) {
    if (isBytes3(args[i]))
      throw new TypeError(withAAD ? "AAD expected as a single argument" : "AAD not supported");
  }
}
function _consumeEncryption(consumed) {
  if (!consumed)
    return true;
  const error = new Error("cannot encrypt() twice with same key + nonce");
  Object.defineProperty(error, "code", { value: "ERR_CIPHER_ENCRYPT_TWICE" });
  throw error;
}
var wrapCipher = /* @__NO_SIDE_EFFECTS__ */ (params, constructor) => {
  function wrappedCipher(key, ...args) {
    abytes3(key, void 0, "key");
    if (params.nonceLength !== void 0) {
      const nonce = args[0];
      abytes3(nonce, params.varSizeNonce ? void 0 : params.nonceLength, "nonce");
      args[0] = copyBytes2(nonce);
    }
    const tagl = params.tagLength;
    const aadStart = params.nonceLength !== void 0 ? 1 : 0;
    if (!params.withAAD)
      _checkExtraAAD(args, false, aadStart);
    if (params.withAAD && args[aadStart] !== void 0)
      abytes3(args[aadStart], void 0, "AAD");
    const cipher = constructor(key, ...args);
    const checkOutput = (fnLength, output) => {
      if (output !== void 0) {
        if (fnLength !== 2)
          throw new TypeError("cipher output not supported");
        abytes3(output, void 0, "output");
      }
    };
    let consumed = false;
    const wrCipher = {
      encrypt(data, output) {
        consumed = _consumeEncryption(consumed);
        abytes3(data, void 0, "data");
        checkOutput(cipher.encrypt.length, output);
        return cipher.encrypt(data, output);
      },
      decrypt(data, output) {
        abytes3(data, void 0, "data");
        if (tagl && data.length < tagl)
          throw new Error('"ciphertext" expected length >= tagLength=' + tagl);
        checkOutput(cipher.decrypt.length, output);
        return cipher.decrypt(data, output);
      }
    };
    return wrCipher;
  }
  Object.assign(wrappedCipher, params);
  return wrappedCipher;
};
function getOutput(expectedLength, out, onlyAligned = true) {
  anumber3(expectedLength, "expectedLength");
  abool3(onlyAligned, "onlyAligned");
  if (out === void 0)
    return new Uint8Array(expectedLength);
  abytes3(out, expectedLength, "output");
  if (onlyAligned && !isAligned32(out))
    throw new Error("invalid output, must be aligned");
  return out;
}
function isAligned32(bytes) {
  return bytes.byteOffset % 4 === 0;
}
function copyBytes2(bytes) {
  abytes3(bytes);
  const res = new Uint8Array(bytes.length);
  res.set(bytes);
  return res;
}

// node_modules/@noble/ciphers/aes.js
var BLOCK_SIZE = 16;
var POLY = 283;
function validateKeyLength(key) {
  if (![16, 24, 32].includes(key.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + key.length);
}
function mul2(n) {
  return n << 1 ^ POLY & -(n >> 7);
}
function mul(a, b) {
  let res = 0;
  for (; b > 0; b >>= 1) {
    res ^= a & -(b & 1);
    a = mul2(a);
  }
  return res;
}
var sbox = /* @__PURE__ */ (() => {
  const t2 = new Uint8Array(256);
  for (let i = 0, x = 1; i < 256; i++, x ^= mul2(x))
    t2[i] = x;
  const box = new Uint8Array(256);
  box[0] = 99;
  for (let i = 0; i < 255; i++) {
    let x = t2[255 - i];
    x |= x << 8;
    box[t2[i]] = (x ^ x >> 4 ^ x >> 5 ^ x >> 6 ^ x >> 7 ^ 99) & 255;
  }
  clean(t2);
  return box;
})();
var invSbox = /* @__PURE__ */ (() => {
  const inv = new Uint8Array(256);
  for (let i = 0; i < 256; i++)
    inv[sbox[i]] = i;
  return inv;
})();
var rotr32_8 = (n) => n << 24 | n >>> 8;
var rotl32_8 = (n) => n << 8 | n >>> 24;
var genEncT = (shift) => {
  const t2 = new Int32Array(256);
  for (let i = 0; i < 256; i++) {
    const s = sbox[i];
    let v = mul(s, 3) << 24 | s << 16 | s << 8 | mul(s, 2);
    for (let k = 0; k < shift; k++)
      v = rotl32_8(v);
    t2[i] = v;
  }
  return t2;
};
var TE0 = /* @__PURE__ */ genEncT(0);
var TE1 = /* @__PURE__ */ genEncT(1);
var TE2 = /* @__PURE__ */ genEncT(2);
var TE3 = /* @__PURE__ */ genEncT(3);
var genDecT = (shift) => {
  const t2 = new Int32Array(256);
  for (let i = 0; i < 256; i++) {
    const s = invSbox[i];
    let v = mul(s, 11) << 24 | mul(s, 13) << 16 | mul(s, 9) << 8 | mul(s, 14);
    for (let k = 0; k < shift; k++)
      v = rotl32_8(v);
    t2[i] = v;
  }
  return t2;
};
var TD0 = /* @__PURE__ */ genDecT(0);
var TD1 = /* @__PURE__ */ genDecT(1);
var TD2 = /* @__PURE__ */ genDecT(2);
var TD3 = /* @__PURE__ */ genDecT(3);
var xPowers = /* @__PURE__ */ (() => {
  const p = new Uint8Array(16);
  for (let i = 0, x = 1; i < 16; i++, x = mul2(x))
    p[i] = x;
  return p;
})();
var XK = /* @__PURE__ */ new Int32Array(60);
var BLK = /* @__PURE__ */ new Int32Array(4);
var IO_CHUNK = /* @__PURE__ */ new Int32Array(1024);
var CTR_TAIL = /* @__PURE__ */ new Uint8Array(BLOCK_SIZE);
var le32 = (b, i) => b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24;
var putLE32 = (o, i, v) => {
  o[i] = v;
  o[i + 1] = v >>> 8;
  o[i + 2] = v >>> 16;
  o[i + 3] = v >>> 24;
};
var subWord = (w) => sbox[w & 255] | sbox[w >>> 8 & 255] << 8 | sbox[w >>> 16 & 255] << 16 | sbox[w >>> 24] << 24;
function expandKeyInto(key, out) {
  abytes3(key, void 0, "aes key");
  validateKeyLength(key);
  const len = key.length;
  const nk = len >>> 2;
  const totalWords = len + 28;
  for (let i = 0, p = 0; i < nk; i++, p += 4)
    out[i] = le32(key, p);
  for (let i = nk; i < totalWords; i++) {
    let t2 = out[i - 1];
    if (i % nk === 0)
      t2 = subWord(rotr32_8(t2)) ^ xPowers[i / nk - 1];
    else if (nk > 6 && (i & 7) === 4)
      t2 = subWord(t2);
    out[i] = out[i - nk] ^ t2;
  }
  return totalWords;
}
function expandKeyDecInto(key, out) {
  const totalWords = expandKeyInto(key, out);
  const half = totalWords >>> 1;
  for (let i = 0; i < half; i += 4) {
    const j = totalWords - 4 - i;
    for (let k = 0; k < 4; k++) {
      const a = out[i + k];
      out[i + k] = out[j + k];
      out[j + k] = a;
    }
  }
  for (let i = 4; i < totalWords - 4; i++) {
    const w = out[i];
    out[i] = TD0[sbox[w & 255]] ^ TD1[sbox[w >>> 8 & 255]] ^ TD2[sbox[w >>> 16 & 255]] ^ TD3[sbox[w >>> 24]];
  }
  return totalWords;
}
function aesEncBlockXK(s0, s1, s2, s3, totalWords) {
  const rkEnd = totalWords - 4;
  s0 ^= XK[0];
  s1 ^= XK[1];
  s2 ^= XK[2];
  s3 ^= XK[3];
  let t0 = 0, t1 = 0, t2 = 0, t3 = 0;
  for (let k = 4; k < rkEnd - 4; k += 8) {
    t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ XK[k];
    t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ XK[k + 1];
    t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ XK[k + 2];
    t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ XK[k + 3];
    s0 = TE0[t0 & 255] ^ TE1[t1 >>> 8 & 255] ^ TE2[t2 >>> 16 & 255] ^ TE3[t3 >>> 24] ^ XK[k + 4];
    s1 = TE0[t1 & 255] ^ TE1[t2 >>> 8 & 255] ^ TE2[t3 >>> 16 & 255] ^ TE3[t0 >>> 24] ^ XK[k + 5];
    s2 = TE0[t2 & 255] ^ TE1[t3 >>> 8 & 255] ^ TE2[t0 >>> 16 & 255] ^ TE3[t1 >>> 24] ^ XK[k + 6];
    s3 = TE0[t3 & 255] ^ TE1[t0 >>> 8 & 255] ^ TE2[t1 >>> 16 & 255] ^ TE3[t2 >>> 24] ^ XK[k + 7];
  }
  t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ XK[rkEnd - 4];
  t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ XK[rkEnd - 3];
  t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ XK[rkEnd - 2];
  t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ XK[rkEnd - 1];
  BLK[0] = (sbox[t0 & 255] | sbox[t1 >>> 8 & 255] << 8 | sbox[t2 >>> 16 & 255] << 16 | sbox[t3 >>> 24] << 24) ^ XK[rkEnd];
  BLK[1] = (sbox[t1 & 255] | sbox[t2 >>> 8 & 255] << 8 | sbox[t3 >>> 16 & 255] << 16 | sbox[t0 >>> 24] << 24) ^ XK[rkEnd + 1];
  BLK[2] = (sbox[t2 & 255] | sbox[t3 >>> 8 & 255] << 8 | sbox[t0 >>> 16 & 255] << 16 | sbox[t1 >>> 24] << 24) ^ XK[rkEnd + 2];
  BLK[3] = (sbox[t3 & 255] | sbox[t0 >>> 8 & 255] << 8 | sbox[t1 >>> 16 & 255] << 16 | sbox[t2 >>> 24] << 24) ^ XK[rkEnd + 3];
}
var MAX_ALIGNED_CHUNK = 1073741824;
function validateBlockDecrypt(data, dst) {
  abytes3(data);
  if (data.length % BLOCK_SIZE !== 0) {
    throw new Error("ciphertext must be multiple of " + BLOCK_SIZE);
  }
  if (dst !== void 0) {
    getOutput(data.length, dst);
    complexOverlapBytes(data, dst);
  }
}
function validateBlockEncrypt(plaintext, pkcs5, dst) {
  abytes3(plaintext);
  let outLen = plaintext.length;
  const remaining = outLen % BLOCK_SIZE;
  if (!pkcs5 && remaining !== 0)
    throw new Error("plaintext must be multiple of " + BLOCK_SIZE);
  if (pkcs5) {
    let left = BLOCK_SIZE - remaining;
    if (!left)
      left = BLOCK_SIZE;
    outLen = outLen + left;
  }
  if (dst !== void 0) {
    getOutput(outLen, dst);
    complexOverlapBytes(plaintext, dst);
  }
  return outLen;
}
function validatePKCS(data, pkcs5) {
  if (!pkcs5)
    return data;
  const len = data.length;
  if (len === 0)
    throw new Error("pkcs7: empty ciphertext not allowed");
  const lastByte = data[len - 1];
  let valid = 1;
  valid &= lastByte - 1 >>> 31 ^ 1;
  valid &= 16 - lastByte >>> 31 ^ 1;
  for (let i = 0; i < 16; i++) {
    const shouldCheck = i - lastByte >>> 31;
    const eq = (data[len - 1 - i] ^ lastByte) === 0 ? 1 : 0;
    valid &= eq | shouldCheck ^ 1;
  }
  if (!valid) {
    clean(data);
    throw new Error("aes: bad decrypt");
  }
  return data.subarray(0, len - lastByte);
}
function paddingEnabled(opts) {
  const { disablePadding = false } = checkOpts({ disablePadding: false }, opts);
  return !abool3(disablePadding, "disablePadding");
}
function cbcEncLoop(c0, c1, c2, c3, src32, dst32, n32, o) {
  const k0 = XK[0], k1 = XK[1], k2 = XK[2], k3 = XK[3];
  const k4 = XK[4], k5 = XK[5], k6 = XK[6], k7 = XK[7];
  const k8 = XK[8], k9 = XK[9], k10 = XK[10], k11 = XK[11];
  const k12 = XK[12], k13 = XK[13], k14 = XK[14], k15 = XK[15];
  const k16 = XK[16], k17 = XK[17], k18 = XK[18], k19 = XK[19];
  const m0 = XK[o], m1 = XK[o + 1], m2 = XK[o + 2], m3 = XK[o + 3];
  const m4 = XK[o + 4], m5 = XK[o + 5], m6 = XK[o + 6], m7 = XK[o + 7];
  const m8 = XK[o + 8], m9 = XK[o + 9], m10 = XK[o + 10], m11 = XK[o + 11];
  const m12 = XK[o + 12], m13 = XK[o + 13], m14 = XK[o + 14], m15 = XK[o + 15];
  const m16 = XK[o + 16], m17 = XK[o + 17], m18 = XK[o + 18], m19 = XK[o + 19];
  const m20 = XK[o + 20], m21 = XK[o + 21], m22 = XK[o + 22], m23 = XK[o + 23];
  const m24 = XK[o + 24], m25 = XK[o + 25], m26 = XK[o + 26], m27 = XK[o + 27];
  const m28 = XK[o + 28], m29 = XK[o + 29], m30 = XK[o + 30], m31 = XK[o + 31];
  const m32 = XK[o + 32], m33 = XK[o + 33], m34 = XK[o + 34], m35 = XK[o + 35];
  const m36 = XK[o + 36], m37 = XK[o + 37], m38 = XK[o + 38], m39 = XK[o + 39];
  for (let p = 0; p < n32; p += 4) {
    let s0 = c0 ^ src32[p] ^ k0, s1 = c1 ^ src32[p + 1] ^ k1, s2 = c2 ^ src32[p + 2] ^ k2, s3 = c3 ^ src32[p + 3] ^ k3;
    let t0 = 0, t1 = 0, t2 = 0, t3 = 0;
    if (o > 4) {
      t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ k4;
      t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ k5;
      t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ k6;
      t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ k7;
      s0 = TE0[t0 & 255] ^ TE1[t1 >>> 8 & 255] ^ TE2[t2 >>> 16 & 255] ^ TE3[t3 >>> 24] ^ k8;
      s1 = TE0[t1 & 255] ^ TE1[t2 >>> 8 & 255] ^ TE2[t3 >>> 16 & 255] ^ TE3[t0 >>> 24] ^ k9;
      s2 = TE0[t2 & 255] ^ TE1[t3 >>> 8 & 255] ^ TE2[t0 >>> 16 & 255] ^ TE3[t1 >>> 24] ^ k10;
      s3 = TE0[t3 & 255] ^ TE1[t0 >>> 8 & 255] ^ TE2[t1 >>> 16 & 255] ^ TE3[t2 >>> 24] ^ k11;
      if (o > 12) {
        t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ k12;
        t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ k13;
        t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ k14;
        t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ k15;
        s0 = TE0[t0 & 255] ^ TE1[t1 >>> 8 & 255] ^ TE2[t2 >>> 16 & 255] ^ TE3[t3 >>> 24] ^ k16;
        s1 = TE0[t1 & 255] ^ TE1[t2 >>> 8 & 255] ^ TE2[t3 >>> 16 & 255] ^ TE3[t0 >>> 24] ^ k17;
        s2 = TE0[t2 & 255] ^ TE1[t3 >>> 8 & 255] ^ TE2[t0 >>> 16 & 255] ^ TE3[t1 >>> 24] ^ k18;
        s3 = TE0[t3 & 255] ^ TE1[t0 >>> 8 & 255] ^ TE2[t1 >>> 16 & 255] ^ TE3[t2 >>> 24] ^ k19;
      }
    }
    t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ m0;
    t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ m1;
    t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ m2;
    t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ m3;
    s0 = TE0[t0 & 255] ^ TE1[t1 >>> 8 & 255] ^ TE2[t2 >>> 16 & 255] ^ TE3[t3 >>> 24] ^ m4;
    s1 = TE0[t1 & 255] ^ TE1[t2 >>> 8 & 255] ^ TE2[t3 >>> 16 & 255] ^ TE3[t0 >>> 24] ^ m5;
    s2 = TE0[t2 & 255] ^ TE1[t3 >>> 8 & 255] ^ TE2[t0 >>> 16 & 255] ^ TE3[t1 >>> 24] ^ m6;
    s3 = TE0[t3 & 255] ^ TE1[t0 >>> 8 & 255] ^ TE2[t1 >>> 16 & 255] ^ TE3[t2 >>> 24] ^ m7;
    t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ m8;
    t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ m9;
    t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ m10;
    t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ m11;
    s0 = TE0[t0 & 255] ^ TE1[t1 >>> 8 & 255] ^ TE2[t2 >>> 16 & 255] ^ TE3[t3 >>> 24] ^ m12;
    s1 = TE0[t1 & 255] ^ TE1[t2 >>> 8 & 255] ^ TE2[t3 >>> 16 & 255] ^ TE3[t0 >>> 24] ^ m13;
    s2 = TE0[t2 & 255] ^ TE1[t3 >>> 8 & 255] ^ TE2[t0 >>> 16 & 255] ^ TE3[t1 >>> 24] ^ m14;
    s3 = TE0[t3 & 255] ^ TE1[t0 >>> 8 & 255] ^ TE2[t1 >>> 16 & 255] ^ TE3[t2 >>> 24] ^ m15;
    t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ m16;
    t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ m17;
    t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ m18;
    t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ m19;
    s0 = TE0[t0 & 255] ^ TE1[t1 >>> 8 & 255] ^ TE2[t2 >>> 16 & 255] ^ TE3[t3 >>> 24] ^ m20;
    s1 = TE0[t1 & 255] ^ TE1[t2 >>> 8 & 255] ^ TE2[t3 >>> 16 & 255] ^ TE3[t0 >>> 24] ^ m21;
    s2 = TE0[t2 & 255] ^ TE1[t3 >>> 8 & 255] ^ TE2[t0 >>> 16 & 255] ^ TE3[t1 >>> 24] ^ m22;
    s3 = TE0[t3 & 255] ^ TE1[t0 >>> 8 & 255] ^ TE2[t1 >>> 16 & 255] ^ TE3[t2 >>> 24] ^ m23;
    t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ m24;
    t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ m25;
    t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ m26;
    t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ m27;
    s0 = TE0[t0 & 255] ^ TE1[t1 >>> 8 & 255] ^ TE2[t2 >>> 16 & 255] ^ TE3[t3 >>> 24] ^ m28;
    s1 = TE0[t1 & 255] ^ TE1[t2 >>> 8 & 255] ^ TE2[t3 >>> 16 & 255] ^ TE3[t0 >>> 24] ^ m29;
    s2 = TE0[t2 & 255] ^ TE1[t3 >>> 8 & 255] ^ TE2[t0 >>> 16 & 255] ^ TE3[t1 >>> 24] ^ m30;
    s3 = TE0[t3 & 255] ^ TE1[t0 >>> 8 & 255] ^ TE2[t1 >>> 16 & 255] ^ TE3[t2 >>> 24] ^ m31;
    t0 = TE0[s0 & 255] ^ TE1[s1 >>> 8 & 255] ^ TE2[s2 >>> 16 & 255] ^ TE3[s3 >>> 24] ^ m32;
    t1 = TE0[s1 & 255] ^ TE1[s2 >>> 8 & 255] ^ TE2[s3 >>> 16 & 255] ^ TE3[s0 >>> 24] ^ m33;
    t2 = TE0[s2 & 255] ^ TE1[s3 >>> 8 & 255] ^ TE2[s0 >>> 16 & 255] ^ TE3[s1 >>> 24] ^ m34;
    t3 = TE0[s3 & 255] ^ TE1[s0 >>> 8 & 255] ^ TE2[s1 >>> 16 & 255] ^ TE3[s2 >>> 24] ^ m35;
    dst32[p] = c0 = (sbox[t0 & 255] | sbox[t1 >>> 8 & 255] << 8 | sbox[t2 >>> 16 & 255] << 16 | sbox[t3 >>> 24] << 24) ^ m36;
    dst32[p + 1] = c1 = (sbox[t1 & 255] | sbox[t2 >>> 8 & 255] << 8 | sbox[t3 >>> 16 & 255] << 16 | sbox[t0 >>> 24] << 24) ^ m37;
    dst32[p + 2] = c2 = (sbox[t2 & 255] | sbox[t3 >>> 8 & 255] << 8 | sbox[t0 >>> 16 & 255] << 16 | sbox[t1 >>> 24] << 24) ^ m38;
    dst32[p + 3] = c3 = (sbox[t3 & 255] | sbox[t0 >>> 8 & 255] << 8 | sbox[t1 >>> 16 & 255] << 16 | sbox[t2 >>> 24] << 24) ^ m39;
  }
  BLK[0] = c0;
  BLK[1] = c1;
  BLK[2] = c2;
  BLK[3] = c3;
}
function cbcDecLoop(c0, c1, c2, c3, src32, dst32, n32, o) {
  const k0 = XK[0], k1 = XK[1], k2 = XK[2], k3 = XK[3];
  const k4 = XK[4], k5 = XK[5], k6 = XK[6], k7 = XK[7];
  const k8 = XK[8], k9 = XK[9], k10 = XK[10], k11 = XK[11];
  const k12 = XK[12], k13 = XK[13], k14 = XK[14], k15 = XK[15];
  const k16 = XK[16], k17 = XK[17], k18 = XK[18], k19 = XK[19];
  const m0 = XK[o], m1 = XK[o + 1], m2 = XK[o + 2], m3 = XK[o + 3];
  const m4 = XK[o + 4], m5 = XK[o + 5], m6 = XK[o + 6], m7 = XK[o + 7];
  const m8 = XK[o + 8], m9 = XK[o + 9], m10 = XK[o + 10], m11 = XK[o + 11];
  const m12 = XK[o + 12], m13 = XK[o + 13], m14 = XK[o + 14], m15 = XK[o + 15];
  const m16 = XK[o + 16], m17 = XK[o + 17], m18 = XK[o + 18], m19 = XK[o + 19];
  const m20 = XK[o + 20], m21 = XK[o + 21], m22 = XK[o + 22], m23 = XK[o + 23];
  const m24 = XK[o + 24], m25 = XK[o + 25], m26 = XK[o + 26], m27 = XK[o + 27];
  const m28 = XK[o + 28], m29 = XK[o + 29], m30 = XK[o + 30], m31 = XK[o + 31];
  const m32 = XK[o + 32], m33 = XK[o + 33], m34 = XK[o + 34], m35 = XK[o + 35];
  const m36 = XK[o + 36], m37 = XK[o + 37], m38 = XK[o + 38], m39 = XK[o + 39];
  for (let p = 0; p < n32; p += 4) {
    const n0 = src32[p], n1 = src32[p + 1], n2 = src32[p + 2], n3 = src32[p + 3];
    let s0 = n0 ^ k0, s1 = n1 ^ k1, s2 = n2 ^ k2, s3 = n3 ^ k3;
    let t0 = 0, t1 = 0, t2 = 0, t3 = 0;
    if (o > 4) {
      t0 = TD0[s0 & 255] ^ TD1[s3 >>> 8 & 255] ^ TD2[s2 >>> 16 & 255] ^ TD3[s1 >>> 24] ^ k4;
      t1 = TD0[s1 & 255] ^ TD1[s0 >>> 8 & 255] ^ TD2[s3 >>> 16 & 255] ^ TD3[s2 >>> 24] ^ k5;
      t2 = TD0[s2 & 255] ^ TD1[s1 >>> 8 & 255] ^ TD2[s0 >>> 16 & 255] ^ TD3[s3 >>> 24] ^ k6;
      t3 = TD0[s3 & 255] ^ TD1[s2 >>> 8 & 255] ^ TD2[s1 >>> 16 & 255] ^ TD3[s0 >>> 24] ^ k7;
      s0 = TD0[t0 & 255] ^ TD1[t3 >>> 8 & 255] ^ TD2[t2 >>> 16 & 255] ^ TD3[t1 >>> 24] ^ k8;
      s1 = TD0[t1 & 255] ^ TD1[t0 >>> 8 & 255] ^ TD2[t3 >>> 16 & 255] ^ TD3[t2 >>> 24] ^ k9;
      s2 = TD0[t2 & 255] ^ TD1[t1 >>> 8 & 255] ^ TD2[t0 >>> 16 & 255] ^ TD3[t3 >>> 24] ^ k10;
      s3 = TD0[t3 & 255] ^ TD1[t2 >>> 8 & 255] ^ TD2[t1 >>> 16 & 255] ^ TD3[t0 >>> 24] ^ k11;
      if (o > 12) {
        t0 = TD0[s0 & 255] ^ TD1[s3 >>> 8 & 255] ^ TD2[s2 >>> 16 & 255] ^ TD3[s1 >>> 24] ^ k12;
        t1 = TD0[s1 & 255] ^ TD1[s0 >>> 8 & 255] ^ TD2[s3 >>> 16 & 255] ^ TD3[s2 >>> 24] ^ k13;
        t2 = TD0[s2 & 255] ^ TD1[s1 >>> 8 & 255] ^ TD2[s0 >>> 16 & 255] ^ TD3[s3 >>> 24] ^ k14;
        t3 = TD0[s3 & 255] ^ TD1[s2 >>> 8 & 255] ^ TD2[s1 >>> 16 & 255] ^ TD3[s0 >>> 24] ^ k15;
        s0 = TD0[t0 & 255] ^ TD1[t3 >>> 8 & 255] ^ TD2[t2 >>> 16 & 255] ^ TD3[t1 >>> 24] ^ k16;
        s1 = TD0[t1 & 255] ^ TD1[t0 >>> 8 & 255] ^ TD2[t3 >>> 16 & 255] ^ TD3[t2 >>> 24] ^ k17;
        s2 = TD0[t2 & 255] ^ TD1[t1 >>> 8 & 255] ^ TD2[t0 >>> 16 & 255] ^ TD3[t3 >>> 24] ^ k18;
        s3 = TD0[t3 & 255] ^ TD1[t2 >>> 8 & 255] ^ TD2[t1 >>> 16 & 255] ^ TD3[t0 >>> 24] ^ k19;
      }
    }
    t0 = TD0[s0 & 255] ^ TD1[s3 >>> 8 & 255] ^ TD2[s2 >>> 16 & 255] ^ TD3[s1 >>> 24] ^ m0;
    t1 = TD0[s1 & 255] ^ TD1[s0 >>> 8 & 255] ^ TD2[s3 >>> 16 & 255] ^ TD3[s2 >>> 24] ^ m1;
    t2 = TD0[s2 & 255] ^ TD1[s1 >>> 8 & 255] ^ TD2[s0 >>> 16 & 255] ^ TD3[s3 >>> 24] ^ m2;
    t3 = TD0[s3 & 255] ^ TD1[s2 >>> 8 & 255] ^ TD2[s1 >>> 16 & 255] ^ TD3[s0 >>> 24] ^ m3;
    s0 = TD0[t0 & 255] ^ TD1[t3 >>> 8 & 255] ^ TD2[t2 >>> 16 & 255] ^ TD3[t1 >>> 24] ^ m4;
    s1 = TD0[t1 & 255] ^ TD1[t0 >>> 8 & 255] ^ TD2[t3 >>> 16 & 255] ^ TD3[t2 >>> 24] ^ m5;
    s2 = TD0[t2 & 255] ^ TD1[t1 >>> 8 & 255] ^ TD2[t0 >>> 16 & 255] ^ TD3[t3 >>> 24] ^ m6;
    s3 = TD0[t3 & 255] ^ TD1[t2 >>> 8 & 255] ^ TD2[t1 >>> 16 & 255] ^ TD3[t0 >>> 24] ^ m7;
    t0 = TD0[s0 & 255] ^ TD1[s3 >>> 8 & 255] ^ TD2[s2 >>> 16 & 255] ^ TD3[s1 >>> 24] ^ m8;
    t1 = TD0[s1 & 255] ^ TD1[s0 >>> 8 & 255] ^ TD2[s3 >>> 16 & 255] ^ TD3[s2 >>> 24] ^ m9;
    t2 = TD0[s2 & 255] ^ TD1[s1 >>> 8 & 255] ^ TD2[s0 >>> 16 & 255] ^ TD3[s3 >>> 24] ^ m10;
    t3 = TD0[s3 & 255] ^ TD1[s2 >>> 8 & 255] ^ TD2[s1 >>> 16 & 255] ^ TD3[s0 >>> 24] ^ m11;
    s0 = TD0[t0 & 255] ^ TD1[t3 >>> 8 & 255] ^ TD2[t2 >>> 16 & 255] ^ TD3[t1 >>> 24] ^ m12;
    s1 = TD0[t1 & 255] ^ TD1[t0 >>> 8 & 255] ^ TD2[t3 >>> 16 & 255] ^ TD3[t2 >>> 24] ^ m13;
    s2 = TD0[t2 & 255] ^ TD1[t1 >>> 8 & 255] ^ TD2[t0 >>> 16 & 255] ^ TD3[t3 >>> 24] ^ m14;
    s3 = TD0[t3 & 255] ^ TD1[t2 >>> 8 & 255] ^ TD2[t1 >>> 16 & 255] ^ TD3[t0 >>> 24] ^ m15;
    t0 = TD0[s0 & 255] ^ TD1[s3 >>> 8 & 255] ^ TD2[s2 >>> 16 & 255] ^ TD3[s1 >>> 24] ^ m16;
    t1 = TD0[s1 & 255] ^ TD1[s0 >>> 8 & 255] ^ TD2[s3 >>> 16 & 255] ^ TD3[s2 >>> 24] ^ m17;
    t2 = TD0[s2 & 255] ^ TD1[s1 >>> 8 & 255] ^ TD2[s0 >>> 16 & 255] ^ TD3[s3 >>> 24] ^ m18;
    t3 = TD0[s3 & 255] ^ TD1[s2 >>> 8 & 255] ^ TD2[s1 >>> 16 & 255] ^ TD3[s0 >>> 24] ^ m19;
    s0 = TD0[t0 & 255] ^ TD1[t3 >>> 8 & 255] ^ TD2[t2 >>> 16 & 255] ^ TD3[t1 >>> 24] ^ m20;
    s1 = TD0[t1 & 255] ^ TD1[t0 >>> 8 & 255] ^ TD2[t3 >>> 16 & 255] ^ TD3[t2 >>> 24] ^ m21;
    s2 = TD0[t2 & 255] ^ TD1[t1 >>> 8 & 255] ^ TD2[t0 >>> 16 & 255] ^ TD3[t3 >>> 24] ^ m22;
    s3 = TD0[t3 & 255] ^ TD1[t2 >>> 8 & 255] ^ TD2[t1 >>> 16 & 255] ^ TD3[t0 >>> 24] ^ m23;
    t0 = TD0[s0 & 255] ^ TD1[s3 >>> 8 & 255] ^ TD2[s2 >>> 16 & 255] ^ TD3[s1 >>> 24] ^ m24;
    t1 = TD0[s1 & 255] ^ TD1[s0 >>> 8 & 255] ^ TD2[s3 >>> 16 & 255] ^ TD3[s2 >>> 24] ^ m25;
    t2 = TD0[s2 & 255] ^ TD1[s1 >>> 8 & 255] ^ TD2[s0 >>> 16 & 255] ^ TD3[s3 >>> 24] ^ m26;
    t3 = TD0[s3 & 255] ^ TD1[s2 >>> 8 & 255] ^ TD2[s1 >>> 16 & 255] ^ TD3[s0 >>> 24] ^ m27;
    s0 = TD0[t0 & 255] ^ TD1[t3 >>> 8 & 255] ^ TD2[t2 >>> 16 & 255] ^ TD3[t1 >>> 24] ^ m28;
    s1 = TD0[t1 & 255] ^ TD1[t0 >>> 8 & 255] ^ TD2[t3 >>> 16 & 255] ^ TD3[t2 >>> 24] ^ m29;
    s2 = TD0[t2 & 255] ^ TD1[t1 >>> 8 & 255] ^ TD2[t0 >>> 16 & 255] ^ TD3[t3 >>> 24] ^ m30;
    s3 = TD0[t3 & 255] ^ TD1[t2 >>> 8 & 255] ^ TD2[t1 >>> 16 & 255] ^ TD3[t0 >>> 24] ^ m31;
    t0 = TD0[s0 & 255] ^ TD1[s3 >>> 8 & 255] ^ TD2[s2 >>> 16 & 255] ^ TD3[s1 >>> 24] ^ m32;
    t1 = TD0[s1 & 255] ^ TD1[s0 >>> 8 & 255] ^ TD2[s3 >>> 16 & 255] ^ TD3[s2 >>> 24] ^ m33;
    t2 = TD0[s2 & 255] ^ TD1[s1 >>> 8 & 255] ^ TD2[s0 >>> 16 & 255] ^ TD3[s3 >>> 24] ^ m34;
    t3 = TD0[s3 & 255] ^ TD1[s2 >>> 8 & 255] ^ TD2[s1 >>> 16 & 255] ^ TD3[s0 >>> 24] ^ m35;
    dst32[p] = (invSbox[t0 & 255] | invSbox[t3 >>> 8 & 255] << 8 | invSbox[t2 >>> 16 & 255] << 16 | invSbox[t1 >>> 24] << 24) ^ m36 ^ c0;
    dst32[p + 1] = (invSbox[t1 & 255] | invSbox[t0 >>> 8 & 255] << 8 | invSbox[t3 >>> 16 & 255] << 16 | invSbox[t2 >>> 24] << 24) ^ m37 ^ c1;
    dst32[p + 2] = (invSbox[t2 & 255] | invSbox[t1 >>> 8 & 255] << 8 | invSbox[t0 >>> 16 & 255] << 16 | invSbox[t3 >>> 24] << 24) ^ m38 ^ c2;
    dst32[p + 3] = (invSbox[t3 & 255] | invSbox[t2 >>> 8 & 255] << 8 | invSbox[t1 >>> 16 & 255] << 16 | invSbox[t0 >>> 24] << 24) ^ m39 ^ c3;
    c0 = n0;
    c1 = n1;
    c2 = n2;
    c3 = n3;
  }
  BLK[0] = c0;
  BLK[1] = c1;
  BLK[2] = c2;
  BLK[3] = c3;
}
var cbc = /* @__PURE__ */ wrapCipher({ blockSize: 16, nonceLength: 16 }, function aescbc(key, iv, opts = {}) {
  const pkcs5 = paddingEnabled(opts);
  return {
    encrypt(plaintext, dst) {
      const outLen = validateBlockEncrypt(plaintext, pkcs5, dst);
      try {
        const tw2 = expandKeyInto(key, XK);
        const out = dst ?? new Uint8Array(outLen);
        let c0 = le32(iv, 0), c1 = le32(iv, 4), c2 = le32(iv, 8), c3 = le32(iv, 12);
        const len = plaintext.length;
        const full = len - len % BLOCK_SIZE;
        const o = tw2 - 40;
        if (full > 0) {
          if (isLE && ((plaintext.byteOffset | out.byteOffset) & 3) === 0) {
            let off = 0;
            while (off < full) {
              const chunk = full - off > MAX_ALIGNED_CHUNK ? MAX_ALIGNED_CHUNK : full - off;
              const n32 = chunk >>> 2;
              const s32 = new Int32Array(plaintext.buffer, plaintext.byteOffset + off, n32);
              const d32 = new Int32Array(out.buffer, out.byteOffset + off, n32);
              cbcEncLoop(c0, c1, c2, c3, s32, d32, n32, o);
              c0 = BLK[0];
              c1 = BLK[1];
              c2 = BLK[2];
              c3 = BLK[3];
              off += chunk;
            }
          } else {
            try {
              let off = 0;
              while (off < full) {
                const chunk = full - off > 4096 ? 4096 : full - off;
                const n32 = chunk >>> 2;
                for (let i = 0, p = off; i < n32; i++, p += 4)
                  IO_CHUNK[i] = le32(plaintext, p);
                cbcEncLoop(c0, c1, c2, c3, IO_CHUNK, IO_CHUNK, n32, o);
                c0 = BLK[0];
                c1 = BLK[1];
                c2 = BLK[2];
                c3 = BLK[3];
                for (let i = 0, p = off; i < n32; i++, p += 4)
                  putLE32(out, p, IO_CHUNK[i]);
                off += chunk;
              }
            } finally {
              IO_CHUNK.fill(0);
            }
          }
        }
        if (pkcs5) {
          const rem = len - full;
          const padByte = BLOCK_SIZE - rem;
          try {
            for (let i = 0; i < rem; i++)
              CTR_TAIL[i] = plaintext[full + i];
            for (let i = rem; i < BLOCK_SIZE; i++)
              CTR_TAIL[i] = padByte;
            aesEncBlockXK(c0 ^ le32(CTR_TAIL, 0), c1 ^ le32(CTR_TAIL, 4), c2 ^ le32(CTR_TAIL, 8), c3 ^ le32(CTR_TAIL, 12), tw2);
            putLE32(out, full, BLK[0]);
            putLE32(out, full + 4, BLK[1]);
            putLE32(out, full + 8, BLK[2]);
            putLE32(out, full + 12, BLK[3]);
          } finally {
            CTR_TAIL.fill(0);
          }
        }
        return out;
      } finally {
        XK.fill(0);
        BLK.fill(0);
      }
    },
    decrypt(ciphertext, dst) {
      validateBlockDecrypt(ciphertext, dst);
      const len = ciphertext.length;
      let out;
      try {
        const tw2 = expandKeyDecInto(key, XK);
        out = dst ?? new Uint8Array(len);
        let c0 = le32(iv, 0), c1 = le32(iv, 4), c2 = le32(iv, 8), c3 = le32(iv, 12);
        const o = tw2 - 40;
        if (len > 0) {
          if (isLE && ((ciphertext.byteOffset | out.byteOffset) & 3) === 0) {
            let off = 0;
            while (off < len) {
              const chunk = len - off > MAX_ALIGNED_CHUNK ? MAX_ALIGNED_CHUNK : len - off;
              const n32 = chunk >>> 2;
              const s32 = new Int32Array(ciphertext.buffer, ciphertext.byteOffset + off, n32);
              const d32 = new Int32Array(out.buffer, out.byteOffset + off, n32);
              cbcDecLoop(c0, c1, c2, c3, s32, d32, n32, o);
              c0 = BLK[0];
              c1 = BLK[1];
              c2 = BLK[2];
              c3 = BLK[3];
              off += chunk;
            }
          } else {
            try {
              let off = 0;
              while (off < len) {
                const chunk = len - off > 4096 ? 4096 : len - off;
                const n32 = chunk >>> 2;
                for (let i = 0, p = off; i < n32; i++, p += 4)
                  IO_CHUNK[i] = le32(ciphertext, p);
                cbcDecLoop(c0, c1, c2, c3, IO_CHUNK, IO_CHUNK, n32, o);
                c0 = BLK[0];
                c1 = BLK[1];
                c2 = BLK[2];
                c3 = BLK[3];
                for (let i = 0, p = off; i < n32; i++, p += 4)
                  putLE32(out, p, IO_CHUNK[i]);
                off += chunk;
              }
            } finally {
              IO_CHUNK.fill(0);
            }
          }
        }
      } finally {
        XK.fill(0);
        BLK.fill(0);
      }
      return validatePKCS(out, pkcs5);
    }
  };
});

// src/oleada/crypto.js
function utf8Encode(str4) {
  const s = String(str4 == null ? "" : str4);
  const out = [];
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    if (c < 128) out.push(c);
    else if (c < 2048) out.push(192 | c >> 6, 128 | c & 63);
    else if (c >= 55296 && c <= 56319 && i + 1 < s.length) {
      const c2 = s.charCodeAt(i + 1);
      if (c2 >= 56320 && c2 <= 57343) {
        c = 65536 + (c - 55296 << 10) + (c2 - 56320);
        i++;
        out.push(240 | c >> 18, 128 | c >> 12 & 63, 128 | c >> 6 & 63, 128 | c & 63);
      } else out.push(239, 191, 189);
    } else out.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
  }
  return new Uint8Array(out);
}
function utf8Decode(bytes) {
  const b = bytes || [];
  let s = "";
  let i = 0;
  while (i < b.length) {
    const c = b[i++];
    if (c < 128) s += String.fromCharCode(c);
    else if (c >= 192 && c < 224) s += String.fromCharCode((c & 31) << 6 | b[i++] & 63);
    else if (c >= 224 && c < 240)
      s += String.fromCharCode((c & 15) << 12 | (b[i++] & 63) << 6 | b[i++] & 63);
    else if (c >= 240) {
      const cp = (c & 7) << 18 | (b[i++] & 63) << 12 | (b[i++] & 63) << 6 | b[i++] & 63;
      const u = cp - 65536;
      s += String.fromCharCode(55296 + (u >> 10), 56320 + (u & 1023));
    } else s += "\uFFFD";
  }
  return s;
}
var utf8 = utf8Encode;
function hexToBytes3(hex) {
  if (hex.length % 2 !== 0) throw new Error("hex: longitud impar");
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    const v = parseInt(hex.substr(i * 2, 2), 16);
    if (Number.isNaN(v)) throw new Error("hex: car\xE1cter inv\xE1lido");
    out[i] = v;
  }
  return out;
}
function bytesToHex3(b) {
  let s = "";
  for (let i = 0; i < b.length; i++) s += b[i].toString(16).padStart(2, "0");
  return s;
}
var COOKIE_S_MAGIC = new Uint8Array([111, 49]);
function md5Hex(input) {
  const b = typeof input === "string" ? utf8(input) : input;
  return bytesToHex3(md5(b));
}
function x25519Base(scalar) {
  return x25519.getPublicKey(scalar);
}
function x255192(scalar, point) {
  return x25519.getSharedSecret(scalar, point);
}
function field164(scalar) {
  return x25519Base(scalar);
}
function concat(...arrs) {
  let n = 0;
  for (const a of arrs) n += a.length;
  const out = new Uint8Array(n);
  let o = 0;
  for (const a of arrs) {
    out.set(a, o);
    o += a.length;
  }
  return out;
}
function deriveKeyD(scalar) {
  const EDC005 = hexToBytes3(needConsts().edc005);
  const shared = x255192(scalar, EDC005);
  return md5(concat(shared, EDC005, x25519Base(scalar)));
}
var _rev = null;
var _revFor = "";
function rev() {
  const A = needConsts().b64;
  if (_revFor !== A) {
    _rev = {};
    for (let i = 0; i < A.length; i++) _rev[A[i]] = i;
    _revFor = A;
  }
  return _rev;
}
function customB64Encode(bytes) {
  const B64_ALPHABET = needConsts().b64;
  let out = "";
  let i = 0;
  for (; i + 2 < bytes.length; i += 3) {
    const n = bytes[i] << 16 | bytes[i + 1] << 8 | bytes[i + 2];
    out += B64_ALPHABET[n >> 18 & 63] + B64_ALPHABET[n >> 12 & 63] + B64_ALPHABET[n >> 6 & 63] + B64_ALPHABET[n & 63];
  }
  const rem = bytes.length - i;
  if (rem === 1) {
    const n = bytes[i] << 16;
    out += B64_ALPHABET[n >> 18 & 63] + B64_ALPHABET[n >> 12 & 63];
  } else if (rem === 2) {
    const n = bytes[i] << 16 | bytes[i + 1] << 8;
    out += B64_ALPHABET[n >> 18 & 63] + B64_ALPHABET[n >> 12 & 63] + B64_ALPHABET[n >> 6 & 63];
  }
  return out;
}
function customB64Decode(str4) {
  let s = str4;
  while (s.length > 0 && s[s.length - 1] === "=") s = s.slice(0, -1);
  if (s.length % 4 === 1) throw new Error("custom_b64: longitud inv\xE1lida");
  const REV = rev();
  const out = new Uint8Array(Math.floor(s.length * 6 / 8));
  let acc = 0;
  let bits2 = 0;
  let o = 0;
  for (let i = 0; i < s.length; i++) {
    const v = REV[s[i]];
    if (v === void 0) throw new Error("custom_b64: car\xE1cter fuera de alfabeto");
    acc = acc << 6 | v;
    bits2 += 6;
    if (bits2 >= 8) {
      bits2 -= 8;
      out[o++] = acc >> bits2 & 255;
      acc &= (1 << bits2) - 1;
    }
  }
  return out;
}
function contentEncryptJs(plain2, keyD) {
  return customB64Encode(cbc(keyD, keyD).encrypt(plain2));
}
var _mapFor = "";
var _toStd = null;
var _toCustom = null;
function maps() {
  const A = needConsts().b64;
  if (_mapFor !== A) {
    _toStd = new Int16Array(128).fill(-1);
    _toCustom = new Int16Array(128).fill(-1);
    for (let i = 0; i < 64; i++) {
      _toStd[A.charCodeAt(i)] = STD_B64.charCodeAt(i);
      _toCustom[STD_B64.charCodeAt(i)] = A.charCodeAt(i);
    }
    _mapFor = A;
  }
}
function codesToString(u83) {
  let out = "";
  for (let i = 0; i < u83.length; i += 8192) out += String.fromCharCode.apply(null, u83.subarray(i, i + 8192));
  return out;
}
function translate(str4, n, table, padTo4) {
  const pad = padTo4 ? (4 - n % 4) % 4 : 0;
  const out = new Uint8Array(n + pad);
  for (let i = 0; i < n; i++) {
    const c = str4.charCodeAt(i);
    const v = c < 128 ? table[c] : -1;
    if (v < 0) throw new Error("custom_b64: car\xE1cter fuera de alfabeto");
    out[i] = v;
  }
  out.fill(61, n);
  return codesToString(out);
}
function customToStd(str4) {
  let n = str4.length;
  while (n > 0 && str4.charCodeAt(n - 1) === 61) n--;
  if (n % 4 === 1) throw new Error("custom_b64: longitud inv\xE1lida");
  maps();
  return translate(str4, n, _toStd, true);
}
function stdToCustom(b64) {
  let n = b64.length;
  while (n > 0 && b64.charCodeAt(n - 1) === 61) n--;
  maps();
  return translate(b64, n, _toCustom, false);
}
function nativeFn(name) {
  const c = globalThis.kino && globalThis.kino.crypto;
  return c && typeof c[name] === "function" ? c : null;
}
var AES = "aes-128-cbc";
function contentDecryptNative(blob, keyD, outputEncoding) {
  const c = nativeFn("decrypt");
  if (!c) return null;
  try {
    const k = bytesToHex3(keyD);
    const r = c.decrypt(AES, { key: k, keyEncoding: "hex", iv: k, ivEncoding: "hex", data: customToStd(blob), inputEncoding: "base64", outputEncoding });
    return typeof r === "string" ? r : null;
  } catch (e) {
    nativeErr.last = String(e && e.code || "") + " " + String(e && e.message || e).slice(0, 120);
    return null;
  }
}
var nativeErr = { last: "" };
function contentEncrypt(plain2, keyD) {
  const c = nativeFn("encrypt");
  if (c) {
    try {
      const k = bytesToHex3(keyD);
      const r = c.encrypt(AES, { key: k, keyEncoding: "hex", iv: k, ivEncoding: "hex", data: stdB64Encode(plain2), inputEncoding: "base64", outputEncoding: "base64" });
      if (typeof r === "string") return stdToCustom(r);
    } catch (_) {
    }
  }
  return contentEncryptJs(plain2, keyD);
}
var STD_B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function stdB64Encode(bytes) {
  let out = "";
  let i = 0;
  for (; i + 2 < bytes.length; i += 3) {
    const n = bytes[i] << 16 | bytes[i + 1] << 8 | bytes[i + 2];
    out += STD_B64[n >> 18 & 63] + STD_B64[n >> 12 & 63] + STD_B64[n >> 6 & 63] + STD_B64[n & 63];
  }
  const rem = bytes.length - i;
  if (rem === 1) {
    const n = bytes[i] << 16;
    out += STD_B64[n >> 18 & 63] + STD_B64[n >> 12 & 63] + "==";
  } else if (rem === 2) {
    const n = bytes[i] << 16 | bytes[i + 1] << 8;
    out += STD_B64[n >> 18 & 63] + STD_B64[n >> 12 & 63] + STD_B64[n >> 6 & 63] + "=";
  }
  return out;
}
function contentDecrypt(blob, keyD) {
  const hex = contentDecryptNative(blob, keyD, "hex");
  return hex !== null ? hexToBytes3(hex) : cbc(keyD, keyD).decrypt(customB64Decode(blob));
}
function mintCookieS(f164) {
  return customB64Encode(concat(COOKIE_S_MAGIC, f164));
}
function mintCookieD(scalar) {
  return contentEncrypt(utf8(needConsts().cookieHeaders), deriveKeyD(scalar));
}
function randomScalar() {
  const k = globalThis.kino;
  if (k && k.crypto && typeof k.crypto.randomBytes === "function") {
    return hexToBytes3(k.crypto.randomBytes(32));
  }
  const out = new Uint8Array(32);
  globalThis.crypto.getRandomValues(out);
  return out;
}

// node_modules/fflate/esm/browser.js
var u82 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u82([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u82([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u82([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i = 0; i < 31; ++i) {
    b[i] = start += 1 << eb[i - 1];
  }
  var r = new i32(b[30]);
  for (var i = 1; i < 30; ++i) {
    for (var j = b[i]; j < b[i + 1]; ++j) {
      r[j] = j - b[i] << 5 | i;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev2 = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev2[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = function(cd, mb, r) {
  var s = cd.length;
  var i = 0;
  var l = new u16(mb);
  for (; i < s; ++i) {
    if (cd[i])
      ++l[cd[i] - 1];
  }
  var le = new u16(mb);
  for (i = 1; i < mb; ++i) {
    le[i] = le[i - 1] + l[i - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i = 0; i < s; ++i) {
      if (cd[i]) {
        var sv = i << 4 | cd[i];
        var r_1 = mb - cd[i];
        var v = le[cd[i] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev2[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i = 0; i < s; ++i) {
      if (cd[i]) {
        co[i] = rev2[le[cd[i] - 1]++] >> 15 - cd[i];
      }
    }
  }
  return co;
};
var flt = new u82(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u82(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i = 1; i < a.length; ++i) {
    if (a[i] > m)
      m = a[i];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u82(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u82(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u82(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u82(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t2 = s + l;
        if (t2 > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t2, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t2 * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u82(tl);
        var clt = new u82(19);
        for (var i = 0; i < hcLen; ++i) {
          clt[clim[i]] = bits(dat, pos + i * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i = 0; i < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i = sym - 257, b = fleb[i];
          add = bits(dat, pos, (1 << b) - 1) + fl[i];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var et = /* @__PURE__ */ new u82(0);
var gzs = function(d) {
  if (d[0] != 31 || d[1] != 139 || d[2] != 8)
    err(6, "invalid gzip data");
  var flg = d[3];
  var st = 10;
  if (flg & 4)
    st += (d[10] | d[11] << 8) + 2;
  for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
    ;
  return st + (flg & 2);
};
var gzl = function(d) {
  var l = d.length;
  return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
};
function gunzipSync(data, opts) {
  var st = gzs(data), sc = data.length - st - 8, su = gzl(data);
  if (sc < 0 || su > sc * 1032)
    err(6, "invalid gzip data");
  return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u82(su), opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}

// src/oleada/session.js
function sessionFromScalar(scalar) {
  const pub = field164(scalar);
  return {
    scalar,
    pub,
    keyD: deriveKeyD(scalar),
    cookieD: mintCookieD(scalar),
    cookieS: mintCookieS(pub),
    userToken: "",
    userId: "",
    sn: ""
  };
}
function newSession() {
  return sessionFromScalar(randomScalar());
}
function cookieHeader(sess) {
  return `d=${sess.cookieD};s=${sess.cookieS}`;
}

// src/oleada/constants.js
var PORTAL_HOST = "cobgj.qw5ld24mj.com";
var PORTAL_HOST_SPARE = "koexy.78j1e2zk.com";

// src/oleada/portal.js
var _preferred = null;
function hostOrder() {
  const all = [PORTAL_HOST, PORTAL_HOST_SPARE];
  return _preferred ? [_preferred, ...all.filter((h) => h !== _preferred)] : all;
}
function isTransport2(e) {
  return !(e instanceof PortalError) || /^(http|decode)/.test(String(e.returnCode));
}
var PortalError = class extends Error {
  constructor(returnCode, message, path) {
    super(`${path}: returnCode=${returnCode} ${JSON.stringify(message)}`);
    this.name = "PortalError";
    this.returnCode = returnCode;
    this.detail = message;
  }
};
function buildRequestBody(sess, endpoint, bean, { authed: authed2 = true, host } = {}) {
  const C = needConsts();
  const deviceBody = { ...C.device, sn: sess.sn || "", deviceToken: "", reserve1: "" };
  const body = {
    ...deviceBody,
    ...authed2 ? { userId: sess.userId || "", userToken: sess.userToken } : {},
    ...bean || {}
  };
  const wire = contentEncrypt(utf8Encode(JSON.stringify(body)), sess.keyD);
  return {
    url: "https://" + (host || PORTAL_HOST) + "/api/portalCore/" + endpoint,
    headers: {
      apk: C.apk,
      apkVer: C.apkVer,
      spkgVer: C.spkgVer,
      "Content-type": "application/json;charset=utf-8",
      "Cache-Control": "no-store",
      Cookie: cookieHeader(sess)
    },
    body: wire
  };
}
function nativeText(txt, keyD) {
  const b64 = contentDecryptNative(txt, keyD, "base64");
  if (b64 === null) return null;
  if (b64.startsWith("H4sI")) {
    const k2 = globalThis.kino.crypto;
    if (typeof k2.gunzip !== "function") return null;
    try {
      const t2 = k2.gunzip(b64);
      return typeof t2 === "string" ? t2 : null;
    } catch (_) {
      return null;
    }
  }
  const k = globalThis.kino.crypto;
  if (typeof k.convert === "function") {
    try {
      const t2 = k.convert(b64, "base64", "utf8");
      if (typeof t2 === "string") return t2;
    } catch (_) {
    }
  }
  return contentDecryptNative(txt, keyD, "utf8");
}
var lastDecode = {};
function decodeResponse(rawText, keyD, status = 0) {
  const txt = String(rawText == null ? "" : rawText).trim();
  lastDecode.len = txt.length;
  lastDecode.path = "plain";
  lastDecode.decMs = 0;
  lastDecode.parseMs = 0;
  try {
    const obj2 = JSON.parse(txt);
    if (obj2 && typeof obj2 === "object" && !Array.isArray(obj2)) return obj2;
  } catch (_) {
  }
  if (!txt || txt[0] === "<" || txt[0] === "!" || status >= 400) {
    throw new PortalError(
      "http" + (status || "?"),
      "respuesta no-JSON (" + txt.slice(0, 80) + ")",
      "portal"
    );
  }
  let obj;
  try {
    const t0 = Date.now();
    let text = nativeText(txt, keyD);
    lastDecode.path = text === null ? "js" : "native";
    if (text === null) {
      let pt = contentDecrypt(txt, keyD);
      if (pt[0] === 31 && pt[1] === 139) pt = gunzipSync(pt);
      text = utf8Decode(pt);
    }
    const t1 = Date.now();
    obj = JSON.parse(text);
    lastDecode.decMs = t1 - t0;
    lastDecode.parseMs = Date.now() - t1;
    lastDecode.textLen = text.length;
  } catch (e) {
    throw new PortalError("decode", "respuesta no descifrable: " + (e && e.name), "portal");
  }
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new PortalError("decode", "respuesta descifrada no es objeto JSON", "portal");
  }
  return obj;
}
async function call(sess, endpoint, bean, { authed: authed2 = true, host, fetchImpl } = {}) {
  const f = fetchImpl || globalThis.kino?.fetch;
  if (typeof f !== "function") throw new PortalError("transport", "fetch no disponible", endpoint);
  let lastErr;
  for (const h of host ? [host] : hostOrder()) {
    let ans;
    try {
      const { url, headers, body } = buildRequestBody(sess, endpoint, bean, { authed: authed2, host: h });
      const res = await f(url, { method: "POST", headers, body, cookies: false });
      const status = Number(res?.status) || 0;
      let text;
      if (typeof res?.text === "function") text = await res.text();
      else if (typeof res?.body === "string") text = res.body;
      else if (res?.body instanceof Uint8Array) text = utf8Decode(res.body);
      else text = "";
      ans = decodeResponse(text, sess.keyD, status);
    } catch (e) {
      if (!isTransport2(e)) throw e;
      lastErr = e;
      continue;
    }
    if (!host) _preferred = h;
    if (String(ans.returnCode) !== "0") {
      throw new PortalError(ans.returnCode, ans.errorMessage, endpoint);
    }
    return ans;
  }
  throw lastErr;
}
async function callGet(sess, pathWithQuery, { fetchImpl } = {}) {
  const f = fetchImpl || globalThis.kino?.fetch;
  if (typeof f !== "function") throw new PortalError("transport", "fetch no disponible", pathWithQuery);
  const { headers } = buildRequestBody(sess, "x", {});
  let lastErr;
  for (const h of hostOrder()) {
    let ans;
    try {
      const tf = Date.now();
      const res = await f("https://" + h + "/api/portalCore/" + pathWithQuery, { method: "GET", headers, cookies: false });
      const status = Number(res?.status) || 0;
      const tt = Date.now();
      const text = typeof res?.text === "function" ? await res.text() : typeof res?.body === "string" ? res.body : "";
      lastDecode.fetchMs = tt - tf;
      lastDecode.textMs = Date.now() - tt;
      ans = decodeResponse(text, sess.keyD, status);
    } catch (e) {
      if (!isTransport2(e)) throw e;
      lastErr = e;
      continue;
    }
    _preferred = h;
    if (String(ans.returnCode) !== "0") throw new PortalError(ans.returnCode, ans.errorMessage, pathWithQuery);
    return ans;
  }
  throw lastErr;
}

// src/oleada/auth.js
var _cached = null;
function log(...args) {
  try {
    const k = globalThis.kino;
    if (k && typeof k.log === "function") k.log(...args);
  } catch (_) {
  }
}
function store() {
  const s = globalThis.kino && globalThis.kino.storage;
  return s && typeof s.get === "function" && typeof s.set === "function" ? s : null;
}
var STORE_KEY = "oltv:session";
function loadStored() {
  const st = store();
  if (!st) return null;
  try {
    const o = JSON.parse(st.get(STORE_KEY) || "null");
    if (!o || !o.scalar || !o.userToken) return null;
    const sess = sessionFromScalar(hexToBytes3(o.scalar));
    sess.userToken = o.userToken;
    sess.userId = o.userId || "";
    sess.sn = o.sn || "";
    sess.meta = o.meta || null;
    return sess;
  } catch (_) {
    return null;
  }
}
function saveStored(sess) {
  const st = store();
  if (!st) return;
  try {
    st.set(STORE_KEY, JSON.stringify({
      scalar: bytesToHex3(sess.scalar),
      sn: sess.sn,
      userToken: sess.userToken,
      userId: sess.userId,
      meta: sess.meta || null
    }));
  } catch (_) {
  }
}
function stale(sess, now = Date.now()) {
  return !sess.meta || sess.meta.tokenExp > 0 && now >= sess.meta.tokenExp;
}
function jwtPayload(token) {
  const seg = String(token || "").split(".")[1] || "";
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const out = [];
  let val = 0, bits2 = 0;
  for (const c of seg) {
    const i = A.indexOf(c);
    if (i < 0) continue;
    val = (val << 6 | i) & 16777215;
    bits2 += 6;
    if (bits2 >= 8) {
      bits2 -= 8;
      out.push(val >> bits2 & 255);
    }
  }
  try {
    return JSON.parse(utf8Decode(Uint8Array.from(out)));
  } catch (_) {
    return null;
  }
}
function accountMeta(data, now = Date.now()) {
  const jwt = jwtPayload(data.jwtToken);
  let auths = data.authInfoList;
  if (typeof auths === "string") {
    try {
      auths = JSON.parse(auths);
    } catch (_) {
      auths = [];
    }
  }
  const until = (Array.isArray(auths) ? auths : []).filter((a) => a && String(a.status) === "1" && a.invalidTime).map((a) => String(a.invalidTime)).sort().pop();
  const days = Number(data.remainingDays);
  return {
    loginAt: now,
    tokenExp: jwt && Number(jwt.exp) > 0 ? Number(jwt.exp) * 1e3 : 0,
    remainingDays: Number.isFinite(days) ? days : null,
    memberUntil: until || "",
    getFreeAuthFlag: data.getFreeAuthFlag || "no",
    getFreeAuthDays: data.getFreeAuthDays || "",
    hasFreeAuth: data.hasFreeAuth || "0"
  };
}
function membershipExpired(meta, now = Date.now()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/.exec(String(meta?.memberUntil || ""));
  if (m) return now >= new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime();
  const days = meta?.remainingDays;
  if (typeof days === "number" && Number.isFinite(days) && meta.loginAt) return now >= meta.loginAt + days * 864e5;
  return false;
}
function canActivateTrial(meta) {
  return meta?.getFreeAuthFlag === "yes" && meta?.hasFreeAuth !== "1";
}
function randHex(n) {
  const rb = globalThis.kino && globalThis.kino.crypto && globalThis.kino.crypto.randomBytes;
  if (typeof rb === "function") {
    const h = String(rb(n)).toLowerCase().replace(/[^0-9a-f]/g, "");
    if (h.length >= n * 2) return h.slice(0, n * 2);
  }
  let s = "";
  for (let i = 0; i < n * 2; i++) s += Math.floor(Math.random() * 16).toString(16);
  return s;
}
function randMac() {
  return randHex(6).match(/.{2}/g).join(":");
}
async function anonSession({ fetchImpl } = {}) {
  const sess = newSession();
  const fp = { sn: "", androidId: randHex(8), cpuId: randHex(8), serialNumber: randHex(8), etheMac: randMac(), wifiMac: randMac() };
  const tokData = (await call(sess, "v3/snToken", fp, { authed: false, fetchImpl })).data || {};
  const snTok = tokData.snToken;
  if (!snTok) throw Object.assign(new Error("Oleada TV no devolvi\xF3 snToken"), { code: "no_token" });
  const sn = (tokData.sn || md5Hex(snTok + needConsts().salt)).toLowerCase();
  sess.sn = sn;
  const act = (await call(sess, "v8/active", {
    snToken: snTok,
    authVersion: "",
    authCode: "",
    preCode: "",
    macAddr: randMac(),
    reserve1: "",
    openNum: 4,
    channel: "default",
    matadata: "",
    signdata: "",
    sn
  }, { authed: false, fetchImpl })).data || {};
  sess.userToken = act.userToken || "";
  sess.userId = act.userId || "";
  sess.meta = accountMeta(act);
  if (!sess.userToken) throw Object.assign(new Error("Oleada TV no devolvi\xF3 sesi\xF3n"), { code: "no_token" });
  log("anon: active ok", { userId: sess.userId, free: act.getFreeAuthFlag });
  return sess;
}
async function getSession({ fetchImpl } = {}) {
  if (_cached && !stale(_cached)) return _cached;
  const stored = loadStored();
  if (stored && !stale(stored)) {
    _cached = stored;
    return stored;
  }
  if (stored) {
    try {
      const hd = (await call(stored, "v5/heartbeat", {}, { fetchImpl })).data || {};
      if (hd.userToken) {
        stored.userToken = hd.userToken;
        stored.meta = { ...stored.meta || {}, loginAt: (stored.meta || {}).loginAt || Date.now(), tokenExp: Date.now() + (Number(hd.availableTime) || 28800) * 1e3 };
        _cached = stored;
        saveStored(stored);
        return stored;
      }
    } catch (_) {
    }
  }
  return null;
}
var _activating = null;
function activate(opts = {}) {
  _activating || (_activating = doActivate(opts).finally(() => {
    _activating = null;
  }));
  return _activating;
}
async function doActivate({ fetchImpl } = {}) {
  const sess = await anonSession({ fetchImpl });
  if (canActivateTrial(sess.meta)) {
    try {
      await call(sess, "v2/getFree", { portalCode: needConsts().portalCode }, { fetchImpl });
    } catch (e) {
      if (e instanceof PortalError && !isTransport(e)) e.code = "getfree_denied";
      throw e;
    }
    const auth = (await call(sess, "v9/getAuthInfo", { type: "1", lang: "en" }, { fetchImpl })).data || {};
    sess.meta = { ...sess.meta, ...accountMeta(auth) };
    log("activate: trial ok", { days: sess.meta.remainingDays });
  }
  _cached = sess;
  saveStored(sess);
  return sess;
}
function resetSession() {
  _cached = null;
  const st = store();
  if (st && typeof st.remove === "function") {
    try {
      st.remove(STORE_KEY);
    } catch (_) {
    }
  }
}
function isExpired(e) {
  if (!(e instanceof PortalError)) return false;
  const code = String(e.returnCode == null ? "" : e.returnCode);
  const msg = String(e.message || "") + String(e.detail || "");
  return code.startsWith("aaa") || msg.includes("\u767B\u5F55");
}
async function withAuth(fn, { fetchImpl } = {}) {
  let sess = await getSession({ fetchImpl });
  if (!sess || membershipExpired(sess.meta)) {
    resetSession();
    sess = await activate({ fetchImpl });
  }
  try {
    return await fn(sess);
  } catch (e) {
    if (!isExpired(e)) throw e;
    if (_cached === sess) resetSession();
    const fresh = _cached || await activate({ fetchImpl });
    return await fn(fresh);
  }
}

// src/relay/flight.js
var flights = /* @__PURE__ */ new Map();
var seq = 0;
var startedAt = 0;
function beginCall() {
  flights.clear();
  seq++;
  startedAt = Date.now();
}
function once(key, fn, opts) {
  const force = !!(opts && opts.force);
  let p = force ? void 0 : flights.get(key);
  if (!p) {
    p = Promise.resolve().then(fn);
    flights.set(key, p);
  }
  return p;
}
function inFlight(key) {
  return flights.has(key);
}
function callStartedAt() {
  return startedAt || Date.now();
}
var CLOCK_SKEW_MS = 60 * 1e3;

// src/relay/config.js
var DEFAULT_SERVER = "https://x.xkplugins.site";
var PLUGIN_VERSION = "0.7.0";
var MIN_KINO_FLOOR = "0.9.91";
var PLUGIN_ID = "epic-tv";
function serverUrl() {
  return DEFAULT_SERVER;
}
function lang() {
  try {
    return (typeof kino !== "undefined" && kino.lang) === "en" ? "en" : "es";
  } catch (_) {
    return "es";
  }
}

// src/relay/store.js
function storage() {
  return typeof kino !== "undefined" && kino && kino.storage ? kino.storage : null;
}
function log2(m) {
  try {
    kino.log("store: " + m);
  } catch (_) {
  }
}
function getText(key) {
  const s = storage();
  if (!s) return null;
  try {
    const v = s.get(key);
    return typeof v === "string" ? v : null;
  } catch (_) {
    return null;
  }
}
function getJson(key) {
  const t2 = getText(key);
  if (t2 === null) return null;
  try {
    return JSON.parse(t2);
  } catch (_) {
    remove(key);
    return null;
  }
}
function setText(key, text, opts) {
  if (typeof text !== "string") throw new TypeError("store.setText(" + key + "): the value must be a string");
  const s = storage();
  if (!s) return false;
  try {
    if (opts && opts.ttlMs) s.set(key, text, { ttlMs: opts.ttlMs });
    else s.set(key, text);
    return true;
  } catch (e) {
    log2("set " + key + " failed: " + (e && (e.code || e.message) || e));
    return false;
  }
}
function setJson(key, obj, opts) {
  return setText(key, JSON.stringify(obj), opts);
}
function remove(key) {
  const s = storage();
  if (!s) return;
  try {
    s.remove(key);
  } catch (_) {
  }
}

// src/relay/kinoGate.js
var MIN_KEY = "oltv:relay:minKino";
var VER = /^(\d{1,4})\.(\d{1,4})\.(\d{1,4})/;
function parseVersion(v) {
  const m = typeof v === "string" ? VER.exec(v.trim()) : null;
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}
function cmp(a, b) {
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}
function kinoVersion() {
  try {
    return typeof kino.appVersion === "string" ? kino.appVersion : "";
  } catch (_) {
    return "";
  }
}
function minKino() {
  const floor = parseVersion(MIN_KINO_FLOOR);
  const told = parseVersion(getText(MIN_KEY) || "");
  return told && cmp(told, floor) > 0 ? told.join(".") : floor.join(".");
}
function learnMinKino(v) {
  const p = parseVersion(v || "");
  if (p) setText(MIN_KEY, p.join("."));
}
function updateKinoText() {
  let en = false;
  try {
    en = String(kino.lang || "es").startsWith("en");
  } catch (_) {
  }
  return updateKinoTextIn(en ? "en" : "es");
}
function updateKinoError() {
  const e = kino.error("unavailable", "Epic+ TV: Kino " + (kinoVersion() || "?") + " is older than " + minKino(), { userMessage: updateKinoText() });
  try {
    e.updateKino = true;
  } catch (_) {
  }
  return e;
}
function isUpdateKino(e) {
  return !!e && (e.updateKino === true || /is older than \d/.test(String(e.message || "")));
}
function updateKinoTextIn(lng) {
  const need = minKino();
  return lng === "en" ? `Epic+ TV needs Kino ${need} or newer. Open Settings \u25B8 App \u25B8 Settings for all profiles \u25B8 Updates and tap "Check for updates".` : `Para usar Epic+ TV necesitas Kino ${need} o m\xE1s reciente. Abre Ajustes \u25B8 App \u25B8 Ajustes de todos los perfiles \u25B8 Actualizaciones y toca \xABBuscar actualizaciones\xBB.`;
}

// src/relay/api.js
var _bearer = null;
var BEARER_KEY = "oltv:relay:bearer";
var RELOGIN_KEY = "oltv:relay:relogin";
var REAUTH_KEY = "oltv:relay:reauth";
var NOT_MEMBER_KEY = "oltv:relay:notmember";
function log3(m) {
  try {
    kino.log("" + m);
  } catch (_) {
  }
}
var t = (es, en) => lang() === "en" ? en : es;
function jsonBody(body) {
  return body === void 0 ? void 0 : { json: body };
}
async function rawBackend(method, path, body, bearer, timeoutMs = 2e4, attempt) {
  const headers = { "Content-Type": "application/json", "X-Plugin-Version": PLUGIN_VERSION };
  if (bearer) headers["Authorization"] = "Bearer " + bearer;
  if (attempt) headers["X-Kino-Attempt"] = attempt;
  const kv = kinoVersion();
  if (kv) headers["X-Kino-Version"] = kv;
  const res = await kino.fetch(serverUrl() + path, {
    method,
    headers,
    body: jsonBody(body),
    cookies: false,
    timeoutMs
  });
  if (res && res.status === 426) {
    learnMinKino(res.headers && res.headers["x-min-kino"]);
    log3("backend: 426 update_kino on " + path + " (Kino " + (kv || "?") + ", minimum " + (res.headers && res.headers["x-min-kino"] || "?") + ")");
    throw updateKinoError();
  }
  return res;
}
async function storedBearer() {
  if (_bearer) return _bearer;
  _bearer = getText(BEARER_KEY);
  return _bearer || null;
}
function dropBearer() {
  _bearer = null;
  remove(BEARER_KEY);
}
function notActivatedText(lng) {
  const es = "Abre Epic+ TV desde el men\xFA para activarlo y vuelve a intentarlo.";
  const enText = "Open Epic+ TV from the menu to activate it, then try again.";
  return lng === "en" ? enText : lng === "es" ? es : t(es, enText);
}
function notActivated() {
  return kino.error("auth_required", "Epic+ TV: not activated", { userMessage: notActivatedText() });
}
function tokenMissing() {
  const e = kino.error("auth_required", "Epic+ TV: identity answered without the token");
  try {
    e.noToken = true;
  } catch (_) {
  }
  return e;
}
function newAttempt() {
  const att = Math.floor(Math.random() * 16777216).toString(16).padStart(6, "0");
  return { att, t0: Date.now(), at: "ch", ms: {} };
}
function stage(a, next) {
  const now = Date.now();
  a.ms[a.at] = now - (a.mark || a.t0);
  a.mark = now;
  a.at = next;
}
function withAttempt(e, a) {
  try {
    if (e && typeof e === "object" && !e.actAtt) {
      a.ms[a.at] = Date.now() - (a.mark || a.t0);
      e.actAtt = a.att;
      e.actAt = a.at;
      e.actMs = { ...a.ms };
      e.actTot = Date.now() - a.t0;
    }
  } catch (_) {
  }
  return e;
}
function attemptFacts(e) {
  if (!e || typeof e.actAtt !== "string" || !/^[0-9a-f]{6}$/.test(e.actAtt)) return "";
  const ms = e.actMs || {};
  const num = (v) => Number.isFinite(v) && v >= 0;
  let out = " at=" + (["ch", "id", "se"].includes(e.actAt) ? e.actAt : "na") + " att=" + e.actAtt;
  for (const k of ["ch", "id", "se"]) if (num(ms[k])) out += " " + k + "=" + Math.round(ms[k]);
  if (num(e.actTot)) out += " tot=" + Math.round(e.actTot);
  return out;
}
async function mintSession(deadline) {
  const a = newAttempt();
  try {
    return await mintSteps(a, deadline);
  } catch (e) {
    withAttempt(e, a);
    log3("mint: FAILED" + attemptFacts(e) + " code=" + (e && e.code) + " cause=" + (e && e.actCause || "-"));
    throw e;
  }
}
var MINT_CHALLENGE_TIMEOUT_MS = 5e3;
var MINT_SESSION_TIMEOUT_MS = 6e3;
var MINT_MARGIN_MS = 1e3;
function mintHop(cap, deadline) {
  if (!deadline) return cap;
  const left = deadline - Date.now() - MINT_MARGIN_MS;
  if (left <= 0) throw withCause(kino.error("unavailable", "Epic+ TV: sign-in out of time"), "mint_late");
  return Math.min(cap, left);
}
async function mintSteps(a, deadline) {
  log3("mint: start att=" + a.att);
  const ch = await rawBackend("POST", "/session/challenge", void 0, null, mintHop(MINT_CHALLENGE_TIMEOUT_MS, deadline), a.att);
  log3("mint: challenge -> " + ch.status + " in " + (Date.now() - a.t0) + " ms");
  if (!ch.ok) {
    const reason = reasonOf(ch);
    log3("mint: challenge FAIL status=" + ch.status + reason);
    throw withCause(kino.error("unavailable", t("Epic+ TV: el servidor no respondi\xF3 (" + ch.status + ")", "Epic+ TV: the server did not answer (" + ch.status + ")")), "challenge_" + ch.status + reason);
  }
  const challenge = ch.json().challenge;
  stage(a, "id");
  let idn;
  try {
    idn = await kino.identity.telegram({ challenge });
  } catch (e) {
    log3("mint: identity FAIL code=" + (e && e.code) + " msg=" + (e && (e.message || e)));
    throw e;
  }
  log3("mint: identity OK author=" + (idn && idn.author) + " token=" + !!(idn && idn.token) + " sig=" + !!(idn && idn.signature) + " dk=" + !!(idn && idn.deviceKey) + " ch=" + !!(idn && idn.codeHash));
  if (!idn || typeof idn.token !== "string" || !idn.token) throw tokenMissing();
  stage(a, "se");
  log3("mint: identity took " + a.ms.id + " ms");
  const res = await rawBackend("POST", "/session", {
    token: idn.token,
    challenge,
    deviceKey: idn.deviceKey,
    signature: idn.signature,
    author: idn.author,
    codeHash: idn.codeHash,
    pluginId: PLUGIN_ID
  }, null, mintHop(MINT_SESSION_TIMEOUT_MS, deadline), a.att);
  log3("mint: /session -> " + res.status + " in " + (Date.now() - a.mark) + " ms");
  if (!res.ok) {
    const reason = reasonOf(res);
    log3("mint: /session FAIL status=" + res.status + reason);
    if (res.status === 403 && reason === ":not_member") {
      markNotMember();
      throw withCause(notMember(), "session_403:not_member");
    }
    const msg = res.status === 403 ? t("Epic+ TV: esta instalaci\xF3n no est\xE1 autorizada", "Epic+ TV: this install is not authorized") : t("Epic+ TV: no se pudo iniciar sesi\xF3n (" + res.status + ")", "Epic+ TV: could not sign in (" + res.status + ")");
    throw withCause(kino.error("unavailable", msg), "session_" + res.status + reason);
  }
  const session = res.json().session;
  if (!session) throw withCause(kino.error("unavailable", t("Epic+ TV: el servidor no devolvi\xF3 la sesi\xF3n", "Epic+ TV: the server returned no session")), "no_session");
  return session;
}
function withCause(e, cause) {
  try {
    e.actCause = cause;
  } catch (_) {
  }
  return e;
}
function reasonOf(res) {
  try {
    const j = res.json();
    const d = j && typeof j.detail === "string" ? j.detail.slice(0, 40) : "";
    return d ? ":" + d.replace(/[^A-Za-z0-9]+/g, "_") : "";
  } catch (_) {
    return "";
  }
}
async function currentBearer() {
  return storedBearer();
}
function markNotMember() {
  setText(NOT_MEMBER_KEY, "1");
}
function notMemberActive() {
  return getText(NOT_MEMBER_KEY) === "1";
}
function isNotMember(e) {
  return !!e && Number(e && e.status) === 403 && (e && e.detail) === "not_member";
}
function notMemberText(lng) {
  const es = "Debes estar en el grupo de Kino en Telegram. \xDAnete al grupo y vuelve a validar tu Telegram.";
  const enText = "You must be in the Kino group on Telegram. Join the group, then re-validate your Telegram.";
  return lng === "en" ? enText : lng === "es" ? es : t(es, enText);
}
function notMember() {
  const e = kino.error("unavailable", "Epic+ TV: not a Kino group member (403 not_member)", { userMessage: notMemberText() });
  try {
    e.status = 403;
    e.detail = "not_member";
  } catch (_) {
  }
  return e;
}
var _minting = null;
function mintInFlight() {
  return !!_minting;
}
async function ensureBearer({ deadline } = {}) {
  const b = await storedBearer();
  if (b) return b;
  if (_minting) return _minting;
  _minting = (async () => {
    try {
      const bearer = await mintSession(deadline);
      _bearer = bearer;
      setText(BEARER_KEY, String(bearer));
      remove(RELOGIN_KEY);
      remove(TRIAL_KEY);
      remove(REAUTH_KEY);
      remove(NOT_MEMBER_KEY);
      return bearer;
    } finally {
      _minting = null;
    }
  })();
  return _minting;
}
function sessionExpiredText(lng) {
  const es = "La sesi\xF3n venci\xF3. Abre la pantalla de Epic+ TV para reconectarte.";
  const enText = "The session expired. Open the Epic+ TV screen to reconnect.";
  return lng === "en" ? enText : lng === "es" ? es : t(es, enText);
}
function bearerRefused(b) {
  if (getText(BEARER_KEY) === b) {
    log3("session refused by the backend (401): forgotten; the screen signs in again on its next opening");
    dropBearer();
    setText(RELOGIN_KEY, "1");
  } else if (_bearer === b) _bearer = null;
}
var RL_KEY = "oltv:relay:rl";
var RL_MIN_MS = 6e4;
var RL_MAX_MS = 10 * 6e4;
var _rl = null;
function familyOf(path) {
  const m = /^\/*([^/?#]+)/.exec(String(path == null ? "" : path));
  return m ? m[1].toLowerCase() : "";
}
function rlMap() {
  if (!_rl) {
    _rl = {};
    const s = getJson(RL_KEY);
    if (s && typeof s === "object" && !Array.isArray(s)) for (const k of Object.keys(s)) {
      const v = Number(s[k]);
      if (v > 0) _rl[k] = v;
    }
  }
  return _rl;
}
function limitedUntil(fam, now = Date.now()) {
  const u = Number(rlMap()[fam]) || 0;
  return u > now && u - now <= RL_MAX_MS ? u : 0;
}
function retryAfterMs(res) {
  const h = res && res.headers || {};
  const v = Number(h["retry-after"] != null ? h["retry-after"] : h["Retry-After"]);
  return Number.isFinite(v) && v > 0 ? v * 1e3 : 0;
}
function noteLimited(fam, res) {
  const now = Date.now();
  const m = rlMap();
  m[fam] = Math.max(Number(m[fam]) || 0, now + Math.min(RL_MAX_MS, Math.max(RL_MIN_MS, retryAfterMs(res))));
  for (const k of Object.keys(m)) if (!(m[k] > now)) delete m[k];
  setJson(RL_KEY, m, { ttlMs: RL_MAX_MS });
  log3("backend 429 on /" + fam + ": that family waits " + Math.round((m[fam] - now) / 1e3) + " s");
}
function rateLimitedText(lng) {
  const es = "Demasiadas solicitudes. Prueba en un minuto.";
  const enText = "Too many requests. Try again in a minute.";
  return lng === "en" ? enText : lng === "es" ? es : t(es, enText);
}
function rateLimited(fam) {
  const e = kino.error("unavailable", "Epic+ TV: backend rate limited (429) on " + fam, { userMessage: rateLimitedText() });
  try {
    e.rateLimited = true;
  } catch (_) {
  }
  return e;
}
function regionBlockedText(lng) {
  const es = "Epic+ TV no est\xE1 disponible en tu regi\xF3n en este momento. Prueba m\xE1s tarde.";
  const enText = "Epic+ TV is not available in your region right now. Try again later.";
  return lng === "en" ? enText : lng === "es" ? es : t(es, enText);
}
function regionBlocked(fam) {
  const e = kino.error("unavailable", "Epic+ TV: backend 451 region_blocked " + fam, { userMessage: regionBlockedText() });
  try {
    e.status = 451;
    e.detail = "region_blocked";
  } catch (_) {
  }
  return e;
}
function isRateLimited(e) {
  return !!e && (e.rateLimited === true || /rate limited \(429\)/.test(String(e.message || "")));
}
async function authed(method, path, body, timeoutMs, fam, deadline) {
  const family = fam || familyOf(path);
  try {
    return await authedOnce(method, path, body, timeoutBefore(deadline, timeoutMs, family), fam);
  } catch (e) {
    if (!trialNeeded(e)) throw e;
  }
  await trialForRetry(family, deadline);
  try {
    return await authedOnce(method, path, body, timeoutBefore(deadline, timeoutMs, family), fam);
  } catch (e) {
    throw trialNeeded(e) ? trialError(family) : e;
  }
}
function authedStep(method, path, body, timeoutMs, fam, deadline) {
  return authedOnce(method, path, body, timeoutBefore(deadline, timeoutMs, fam || familyOf(path)), fam);
}
async function authedOnce(method, path, body, timeoutMs, fam) {
  const b = await storedBearer();
  if (!b) throw notActivated();
  if (notMemberActive()) throw notMember();
  const family = fam || familyOf(path);
  if (limitedUntil(family)) throw rateLimited(family);
  const res = await rawBackend(method, path, body, b, timeoutMs);
  if (res.status === 401) {
    bearerRefused(b);
    const e = kino.error("unavailable", "Epic+ TV: session refused (401) on " + path, { userMessage: sessionExpiredText() });
    try {
      e.status = 401;
    } catch (_) {
    }
    throw e;
  }
  if (res.status === 429) {
    noteLimited(family, res);
    throw rateLimited(family);
  }
  if (res.status === 451) throw regionBlocked(family);
  if (!res.ok) {
    let detail = "";
    try {
      const j = res.json();
      detail = j && typeof j.detail === "string" ? j.detail : "";
    } catch (_) {
    }
    if (res.status === 403 && detail === "not_member") {
      markNotMember();
      throw notMember();
    }
    const e = kino.error("unavailable", "Epic+ TV: backend " + res.status + (detail ? " " + detail : "") + " " + family);
    try {
      e.status = Number(res.status) || 0;
      e.detail = detail;
    } catch (_) {
    }
    throw e;
  }
  return res.json();
}
function backendStatus(e) {
  if (e && Number(e.status) > 0) return Number(e.status);
  const m = /backend (\d{3})\b/.exec(String(e && e.message || ""));
  return m ? Number(m[1]) : 0;
}
var EGRESS_STEP = "/egress/step";
var SEARCH_STEP = "/search/step";
var ROUTE_MISSING = "Not Found";
var MAX_EGRESS_STEPS = 6;
var MIN_LEFT_MS = 800;
var BACKEND_HOP_TIMEOUT_MS = 8e3;
var _noRoute = {};
var isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var detailOf = (e) => e && typeof e.detail === "string" ? e.detail : "";
var routeMissing = (e) => backendStatus(e) === 404 && detailOf(e) === ROUTE_MISSING || backendStatus(e) === 405;
var staleStep = (e) => backendStatus(e) === 400 && (detailOf(e) === "bad_step" || detailOf(e) === "step_mismatch");
var resultsOf = (r) => r && isObj(r.results) ? r.results : null;
function timeoutBefore(deadline, max2, family) {
  if (!deadline) return max2;
  const left = deadline - Date.now();
  if (left < MIN_LEFT_MS) throw kino.error("unavailable", "Epic+ TV: " + family + " flow out of time");
  return max2 ? Math.min(max2, left) : left;
}
function timeoutIn(o, max2) {
  return timeoutBefore(o.deadline, max2, o.family);
}
async function postStep(body, o) {
  const path = o.stepPath === EGRESS_STEP && _noRoute.egressStep ? SEARCH_STEP : o.stepPath;
  const post = o.post === authed ? authedStep : o.post;
  try {
    return await post("POST", path, body, timeoutIn(o, o.backendTimeoutMs), o.family, o.deadline);
  } catch (e) {
    if (path !== EGRESS_STEP || !routeMissing(e)) throw e;
    _noRoute.egressStep = true;
    log3("egress: the backend has no /egress/step: steps go to /search/step");
    return post("POST", SEARCH_STEP, body, timeoutIn(o, o.backendTimeoutMs), o.family, o.deadline);
  }
}
async function runEgress(first, o) {
  let r = first;
  let n = 0;
  while (r && (r.egress || Array.isArray(r.tickets))) {
    if (n++ >= (o.maxSteps || MAX_EGRESS_STEPS)) throw kino.error("unavailable", "Epic+ TV: too many egress steps (" + o.family + ")");
    const refused = o.refuses ? o.refuses(r) : "";
    if (refused) throw refusedStep(o.family, refused);
    r = r.egress ? await postStep({ step: r.step, response: await askPortal(r.egress, o) }, o) : await postStep({ step: r.step, answers: await answerTickets(r.tickets, r.parallel === true, o) }, o);
  }
  return r;
}
function refusedStep(family, what) {
  const e = kino.error("unavailable", "Epic+ TV: " + family + " never sends " + what);
  try {
    e.refused = what;
  } catch (_) {
  }
  return e;
}
async function askPortal(tk, o) {
  const resp = await kino.fetch(tk.url, {
    method: tk.method || "POST",
    headers: tk.headers || {},
    body: tk.body,
    // opaque ciphertext (string)
    cookies: false,
    timeoutMs: timeoutIn(o, o.portalTimeoutMs)
  });
  return resp.text();
}
async function answerTickets(tickets, parallel, o) {
  if (!tickets.length || tickets.some((tk) => !isObj(tk) || !tk.id || !tk.url)) {
    throw kino.error("unavailable", "Epic+ TV: malformed batch step (" + o.family + ")");
  }
  const texts = [];
  if (parallel) texts.push(...await Promise.all(tickets.map((tk) => askPortal(tk, o))));
  else for (const tk of tickets) texts.push(await askPortal(tk, o));
  const answers = {};
  tickets.forEach((tk, i) => {
    answers[tk.id] = { response: texts[i] };
  });
  return answers;
}
async function egressFlow(o) {
  if (o.getPath && _noRoute[o.family]) return null;
  for (let attempt = 0; attempt < 2; attempt++) {
    let r;
    try {
      r = await o.post("POST", o.start, void 0, timeoutIn(o, o.backendTimeoutMs), o.family, o.deadline);
    } catch (e) {
      if (o.getPath && routeMissing(e)) {
        _noRoute[o.family] = true;
        log3(o.family + ": the backend has no " + o.family + " egress: GET path");
        return null;
      }
      if (o.getPath && backendStatus(e) === 404 && !detailOf(e)) {
        log3(o.family + ": 404 with no detail on the egress start: GET path this once");
        return null;
      }
      throw e;
    }
    try {
      r = await runEgress(r, o);
    } catch (e) {
      if (attempt === 0 && staleStep(e)) {
        log3(o.family + ": step refused (" + detailOf(e) + "): starting over");
        continue;
      }
      if (o.post === authed && trialNeeded(e)) {
        if (attempt > 0) throw trialError(o.family);
        await trialForRetry(o.family, o.deadline);
        log3(o.family + ": the trial was renewed mid-flow: starting over");
        continue;
      }
      throw e;
    }
    const out = o.done(r);
    if (out != null) return out;
    throw kino.error("unavailable", "Epic+ TV: " + o.family + " answer without results");
  }
  throw kino.error("unavailable", "Epic+ TV: " + o.family + " step refused twice");
}
var SLB_MAX_AHEAD_MS = 6 * 60 * 6e4;
var TRIAL_KEY = "oltv:relay:trial";
var TRIAL_FLIGHT = "xuper:trial";
var TRIAL_BUDGET_MS = 1e4;
var TRIAL_CALL_BUDGET_MS = 16e3;
var TRIAL_PORTAL_TIMEOUT_MS = 6e3;
var TRIAL_OPEN_EVERY_MS = 6 * 60 * 6e4;
var TRIAL_MAX_AHEAD_MS = 30 * 24 * 60 * 6e4;
function trialFailedText(lng) {
  const es = "No se pudo preparar tu sesi\xF3n de Epic+ TV. Int\xE9ntalo de nuevo en un momento.";
  const enText = "Could not prepare your Epic+ TV session. Try again in a moment.";
  return lng === "en" ? enText : lng === "es" ? es : t(es, enText);
}
var trialNeeded = (e) => backendStatus(e) === 409 && detailOf(e) === "trial_needed";
function trialStamp() {
  const s = getJson(TRIAL_KEY);
  return isObj(s) ? s : {};
}
function epochMs(v) {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.floor(n < 1e12 ? n * 1e3 : n);
}
async function trialFlow(cap) {
  const deadline = Math.min(Date.now() + TRIAL_BUDGET_MS, callStartedAt() + TRIAL_CALL_BUDGET_MS, cap || Infinity);
  const res = await egressFlow({
    start: "/trial/egress",
    family: "trial",
    stepPath: EGRESS_STEP,
    portalTimeoutMs: TRIAL_PORTAL_TIMEOUT_MS,
    post: authedOnce,
    getPath: true,
    deadline,
    done: resultsOf
  });
  if (res == null) return false;
  if (res.ready !== true) throw kino.error("unavailable", "Epic+ TV: trial answer not ready");
  const expiresAt = epochMs(res.expiresAt);
  setJson(TRIAL_KEY, { ...trialStamp(), expiresAt });
  log3("trial: ready" + (expiresAt ? ", " + Math.round((expiresAt - Date.now()) / 6e4) + " min left" : ""));
  return true;
}
async function trialForRetry(fam, deadline) {
  log3("backend 409 trial_needed on /" + fam + ": preparing the trial session");
  if (!inFlight(TRIAL_FLIGHT)) setJson(TRIAL_KEY, { ...trialStamp(), expiresAt: 0 });
  let ok = false;
  try {
    ok = await once(TRIAL_FLIGHT, () => trialFlow(deadline));
  } catch (e) {
    if (isRateLimited(e) || backendStatus(e) === 401 || backendStatus(e) === 451) throw e;
    log3("trial: failed (" + (e && (e.code || e.message) || e) + ")");
  }
  if (!ok) throw trialError(fam);
}
function trialError(fam) {
  const e = kino.error("unavailable", "Epic+ TV: backend 409 trial_needed " + fam + " (trial not ready)", { userMessage: trialFailedText() });
  try {
    e.status = 409;
    e.detail = "trial_needed";
  } catch (_) {
  }
  return e;
}
var CONTRIB_TRIAL_START = "/trial/egress?contrib=1";
var CONTRIB_FAMILY = "contrib";
async function contribTrial(deadline) {
  if (!await storedBearer()) return { ok: false, status: "nobearer" };
  if (_noRoute[CONTRIB_FAMILY]) return { ok: false, status: "noroute" };
  try {
    const r = await egressFlow({
      start: CONTRIB_TRIAL_START,
      family: CONTRIB_FAMILY,
      stepPath: EGRESS_STEP,
      portalTimeoutMs: TRIAL_PORTAL_TIMEOUT_MS,
      backendTimeoutMs: BACKEND_HOP_TIMEOUT_MS,
      post: authedOnce,
      deadline,
      done: resultsOf
    });
    return { ok: true, contributed: r.contributed === true, reason: typeof r.reason === "string" ? r.reason : "" };
  } catch (e) {
    if (routeMissing(e)) {
      _noRoute[CONTRIB_FAMILY] = true;
      return { ok: false, status: "noroute" };
    }
    const st = backendStatus(e);
    if (st === 409 && detailOf(e) === "contrib_not_needed") return { ok: false, status: "blocked" };
    if (isRateLimited(e)) return { ok: false, status: 429 };
    return { ok: false, status: st || "error" };
  }
}

// src/relay/mint.js
var FAIL_KEY = "oltv:relay:mintFail";
var BACKOFF_MIN_MS = 3e4;
var BACKOFF_MAX_MS = 10 * 6e4;
var MIN_LEFT_MS2 = 4e3;
function blockOf(e) {
  if (isNotMember(e)) return "not_member";
  if (isUpdateKino(e)) return "update_kino";
  if (e && e.code === "not_available") return "not_available";
  return "unavailable";
}
async function mintOnOpen({ force = false, now = Date.now(), deadline } = {}) {
  if (mintInFlight()) await ensureBearer().catch(() => null);
  if (await currentBearer()) return { status: "ok" };
  const f = getJson(FAIL_KEY);
  if (!force && f && f.at > 0 && now - f.at >= 0 && now - f.at < Math.min(BACKOFF_MAX_MS, BACKOFF_MIN_MS * 2 ** Math.max(0, (f.n || 1) - 1))) {
    return { status: "skip", block: f.block };
  }
  if (deadline && deadline - Date.now() < MIN_LEFT_MS2) return { status: "skip", block: f && f.block || "unavailable" };
  const n = (f && f.n || 0) + 1;
  setJson(FAIL_KEY, { at: now, n, block: "unavailable" });
  try {
    await ensureBearer({ deadline });
    remove(FAIL_KEY);
    return { status: "ok" };
  } catch (e) {
    const block = blockOf(e);
    setJson(FAIL_KEY, { at: now, n, block });
    return { status: "failed", block };
  }
}

// src/relay/contrib.js
var CONTRIB_INTERVAL_MS = 3 * 36e5;
var TOTAL_MS = 25e3;
var HOME_CONTRIB_END_MS = 15e3;
var CONTRIB_WINDOW_MS = 8e3;
var CONTRIBUTE_SETTING = "contributeSeeds";
var str = (v) => typeof v === "string" ? v : v === null || v === void 0 ? "" : String(v);
var WORD = /^[A-Za-z0-9_-]{1,24}$/;
function trace(event, fields) {
  const parts = ["seed_contrib", event];
  for (const [k, v] of Object.entries(fields || {})) {
    if (v === void 0 || v === null) continue;
    const s = typeof v === "boolean" ? v ? "1" : "0" : str(v);
    parts.push(k + "=" + (WORD.test(s) ? s : "?"));
  }
  try {
    kino.log(parts.join(" "));
  } catch (_) {
  }
}
var enabled = () => {
  try {
    return kino.config.get(CONTRIBUTE_SETTING) !== false;
  } catch (_) {
    return true;
  }
};
var running = false;
var TRIAL_AT_KEY = "oltv:relay:contribTrialAt";
var TRIAL_OFF_KEY = "oltv:relay:contribTrialOff";
var TRIAL_BLOCKED_MS = 7 * 24 * 36e5;
var TRIAL_MIN_WINDOW_MS = 6e3;
var readStamp = (key) => {
  const v = Number(getText(key));
  return Number.isFinite(v) && v > 0 ? v : null;
};
var trialDue = (now) => {
  const last = readStamp(TRIAL_AT_KEY);
  if (last !== null && now - last >= 0 && now - last < CONTRIB_INTERVAL_MS) return false;
  const off = readStamp(TRIAL_OFF_KEY);
  return !(off !== null && now < off && off - now <= TRIAL_BLOCKED_MS);
};
async function maybeContributeTrial({ deadline = Infinity } = {}) {
  if (running) return false;
  running = true;
  try {
    if (!enabled()) {
      trace("trial_skip", { why: "off" });
      return false;
    }
    const now = Date.now();
    if (!trialDue(now)) {
      trace("trial_skip", { why: "rate" });
      return false;
    }
    const end = Math.min(now + TOTAL_MS, Number.isFinite(deadline) ? deadline : Infinity);
    if (end - now < TRIAL_MIN_WINDOW_MS) {
      trace("trial_skip", { why: "time" });
      return false;
    }
    setText(TRIAL_AT_KEY, String(now));
    const r = await contribTrial(end);
    if (!r.ok) {
      if (r.status === "blocked") setText(TRIAL_OFF_KEY, String(now + TRIAL_BLOCKED_MS));
      trace("trial_send", { ok: false, code: r.status });
      return false;
    }
    trace("trial_done", { ok: r.contributed ? 1 : 0, why: r.reason || void 0 });
    return r.contributed;
  } catch (_) {
    return false;
  } finally {
    running = false;
  }
}
async function afterHome(homeStartedAt) {
  const deadline = Math.min(Date.now() + CONTRIB_WINDOW_MS, homeStartedAt + HOME_CONTRIB_END_MS);
  return await maybeContributeTrial({ deadline }) || null;
}

// src/oleada/badges.js
var badges_default = { "1. fc union berlin": "https://r2.thesportsdb.com/images/media/team/badge/q0o5001599679795.png", "ac milan": "https://r2.thesportsdb.com/images/media/team/badge/wvspur1448806617.png", "afc bournemouth": "https://r2.thesportsdb.com/images/media/team/badge/gh5hc31761433174.png", "aj auxerre": "https://r2.thesportsdb.com/images/media/team/badge/lzdtbf1658753355.png", "as monaco": "https://r2.thesportsdb.com/images/media/team/badge/fl2ti01649168915.png", "as roma": "https://r2.thesportsdb.com/images/media/team/badge/jwro2s1760820674.png", "alajuelense": "https://r2.thesportsdb.com/images/media/team/badge/zi9ft21707630526.png", "alianza lima": "https://r2.thesportsdb.com/images/media/team/badge/y5wov41580040189.png", "angers": "https://r2.thesportsdb.com/images/media/team/badge/ix6q4w1678808069.png", "arsenal": "https://r2.thesportsdb.com/images/media/team/badge/uyhbfe1612467038.png", "fc cologne": "https://r2.thesportsdb.com/images/media/team/badge/2j1sc91566049407.png", "fc motagua": "https://r2.thesportsdb.com/images/media/team/badge/zi6mw31581857175.png", "fiorentina": "https://r2.thesportsdb.com/images/media/team/badge/hc8nhu1656098030.png", "france u17": "https://r2.thesportsdb.com/images/media/team/badge/fa4m5u1788198919.png", "frosinone": "https://r2.thesportsdb.com/images/media/team/badge/a7xa151603170120.png", "fulham": "https://r2.thesportsdb.com/images/media/team/badge/xwwvyt1448811086.png", "guadalajara": "https://r2.thesportsdb.com/images/media/team/badge/qt2hk81757606691.png", "hamburg sv": "https://r2.thesportsdb.com/images/media/team/badge/tvtppt1473453296.png", "independiente santa fe": "https://r2.thesportsdb.com/images/media/team/badge/16vs771629122765.png", "internazionale": "https://r2.thesportsdb.com/images/media/team/badge/ryhu6d1617113103.png", "palmeiras": "https://r2.thesportsdb.com/images/media/team/badge/vsqwqp1473538105.png", "paris fc": "https://r2.thesportsdb.com/images/media/team/badge/yuvtsy1447594254.png", "parma": "https://r2.thesportsdb.com/images/media/team/badge/6yiaxs1627406063.png", "rb leipzig": "https://r2.thesportsdb.com/images/media/team/badge/zjgapo1594244951.png", "real espa\xF1a": "https://r2.thesportsdb.com/images/media/team/badge/i28zh01589120247.png", "sc freiburg": "https://r2.thesportsdb.com/images/media/team/badge/urwtup1473453288.png", "saprissa": "https://r2.thesportsdb.com/images/media/team/badge/tvj33z1707630611.png", "sassuolo": "https://r2.thesportsdb.com/images/media/team/badge/xystvp1448806138.png", "schalke 04": "https://r2.thesportsdb.com/images/media/team/badge/hnci291621593978.png", "senegal u17": "https://r2.thesportsdb.com/images/media/team/badge/wg09dx1731000589.png", "aston villa": "https://r2.thesportsdb.com/images/media/team/badge/uwzw561787679026.png", "atl\xE9tico bucaramanga": "https://r2.thesportsdb.com/images/media/team/badge/rtjs411576157184.png", "bayer leverkusen": "https://r2.thesportsdb.com/images/media/team/badge/3x9k851726760113.png", "bayern munich": "https://r2.thesportsdb.com/images/media/team/badge/01ogkh1716960412.png", "bologna": "https://r2.thesportsdb.com/images/media/team/badge/2qi1u31655592366.png", "borussia dortmund": "https://r2.thesportsdb.com/images/media/team/badge/tqo8ge1716960353.png", "borussia m\xF6nchengladbach": "https://r2.thesportsdb.com/images/media/team/badge/sysurw1473453380.png", "brentford": "https://r2.thesportsdb.com/images/media/team/badge/grv1aw1546453779.png", "brest": "https://r2.thesportsdb.com/images/media/team/badge/z69be41598797026.png", "brighton & hove albion": "https://r2.thesportsdb.com/images/media/team/badge/zn0x7h1605371909.png", "como": "https://r2.thesportsdb.com/images/media/team/badge/02x81t1627405841.png", "coventry city": "https://r2.thesportsdb.com/images/media/team/badge/uxyqys1424033798.png", "cruz azul": "https://r2.thesportsdb.com/images/media/team/badge/wcd2yi1781543370.png", "crystal palace": "https://r2.thesportsdb.com/images/media/team/badge/ia6i3m1656014992.png", "eintracht frankfurt": "https://r2.thesportsdb.com/images/media/team/badge/rurwpy1473453269.png", "everton": "https://r2.thesportsdb.com/images/media/team/badge/eqayrf1523184794.png", "fc augsburg": "https://r2.thesportsdb.com/images/media/team/badge/xqyyvq1473453233.png", "ipswich town": "https://r2.thesportsdb.com/images/media/team/badge/mdj1ey1634670785.png", "italy u17": "https://r2.thesportsdb.com/images/media/team/badge/o7tny81731992143.png", "jamaica": "https://r2.thesportsdb.com/images/media/team/badge/v6mk4r1594321722.png", "lens": "https://r2.thesportsdb.com/images/media/team/badge/3pxoum1598797195.png", "lille": "https://r2.thesportsdb.com/images/media/team/badge/txcsg21741597962.png", "liverpool": "https://r2.thesportsdb.com/images/media/team/badge/kfaher1737969724.png", "lorient": "https://r2.thesportsdb.com/images/media/team/badge/sxsttw1473504748.png", "lyon": "https://r2.thesportsdb.com/images/media/team/badge/blk9771656932845.png", "mainz": "https://r2.thesportsdb.com/images/media/team/badge/fhm9v51552134916.png", "mamelodi sundowns": "https://r2.thesportsdb.com/images/media/team/badge/u3md311784744590.png", "manchester city": "https://r2.thesportsdb.com/images/media/team/badge/vwpvry1467462651.png", "manchester united": "https://r2.thesportsdb.com/images/media/team/badge/xzqdr11517660252.png", "marseille": "https://r2.thesportsdb.com/images/media/team/badge/c6bazh1779212287.png", "napoli": "https://r2.thesportsdb.com/images/media/team/badge/l8qyxv1742982541.png", "sporting san jos\xE9": "https://r2.thesportsdb.com/images/media/team/badge/7wzxlo1606770023.png", "stade rennais": "https://r2.thesportsdb.com/images/media/team/badge/ypturx1473504818.png", "strasbourg": "https://r2.thesportsdb.com/images/media/team/badge/b8k77w1766625501.png", "sunderland": "https://r2.thesportsdb.com/images/media/team/badge/tprtus1448813498.png", "tsg hoffenheim": "https://r2.thesportsdb.com/images/media/team/badge/9hwvb21621593919.png", "torino": "https://r2.thesportsdb.com/images/media/team/badge/xxprty1448806802.png", "toulouse": "https://r2.thesportsdb.com/images/media/team/badge/17eqox1688449282.png", "troyes": "https://r2.thesportsdb.com/images/media/team/badge/sl5kzg1766617559.png", "udinese": "https://r2.thesportsdb.com/images/media/team/badge/vwvstr1448806811.png", "united states": "https://r2.thesportsdb.com/images/media/team/badge/86mluc1731001482.png" };

// src/oleada/teamLogos.js
var KEY2 = "oltv:badges";
function store2() {
  const s = globalThis.kino && globalThis.kino.storage;
  return s && typeof s.get === "function" && typeof s.set === "function" ? s : null;
}
function loadCache() {
  try {
    const o = JSON.parse(store2()?.get(KEY2) || "{}");
    return o && typeof o === "object" ? o : {};
  } catch (_) {
    return {};
  }
}
function badgesFor(names) {
  const out = {};
  try {
    const cached = loadCache();
    for (const n of new Set((names || []).filter((x) => typeof x === "string" && x.trim()))) {
      const norm = n.trim().toLowerCase();
      out[n] = typeof badges_default[norm] === "string" && badges_default[norm] ? badges_default[norm] : typeof cached[norm] === "string" ? cached[norm] : "";
    }
  } catch (_) {
  }
  return out;
}

// src/oleada/live.js
var SPORTS = [["78832", "Deportes"], ["79085", "NFL PASS"], ["78903", "NBA PASS"], ["79093", "MLB PASS"], ["79084", "Eventos PPV"]];
var PAGE_SIZE = 50;
var MAX_PAGES = 6;
var TTL = 6e5;
var ID_RE = /^[A-Za-z0-9._~-]{1,128}$/;
var str2 = (x) => x == null ? "" : String(x);
var https = (u) => typeof u === "string" && u.startsWith("http://") ? "https://" + u.slice(7) : u || "";
var fold = (s) => str2(s).normalize("NFD").replace(/\p{Mn}/gu, "").toLowerCase();
function posterFrom(list) {
  const arr2 = Array.isArray(list) ? list : [];
  const hit = arr2.find((p) => p && p.fileType === "2") || arr2.find((p) => p && p.fileType === "icon") || arr2[0];
  return https(hit && hit.fileUrl);
}
function channelPage(columnId, page = 1) {
  return withAuth(async (sess) => {
    let data;
    try {
      data = (await call(sess, "v7/getLiveData", { columnId: Number(columnId), pageNum: page, pageSize: PAGE_SIZE })).data || {};
    } catch (e) {
      if (e instanceof PortalError && String(e.returnCode) === "portal100023") return { items: [], more: false };
      throw e;
    }
    const list = Array.isArray(data.channelList) ? data.channelList : [];
    const items = list.map((c) => ({ id: str2(c && c.channelCode), title: str2(c && c.name), logo: posterFrom(c && c.posterList) })).filter((c) => ID_RE.test(c.id) && c.title);
    return { items, more: list.length >= PAGE_SIZE };
  });
}
var LEAGUES = { nba: "Baloncesto", wnba: "Baloncesto", "mens-college-basketball": "Baloncesto", nfl: "F\xFAtbol americano", "college-football": "F\xFAtbol americano", mlb: "B\xE9isbol", nhl: "Hockey" };
var sportOf = (url) => LEAGUES[(/espn\.com\/([a-z-]+)\//.exec(str2(url)) || [])[1]] || "F\xFAtbol";
var index = null;
async function searchChannels(query) {
  const q = fold(query).trim();
  if (q.length < 2) return [];
  if (!index || Date.now() - index.at > TTL) {
    let failed2 = null;
    const perColumn = await Promise.all(SPORTS.map(async ([id]) => {
      const out = [];
      try {
        for (let p = 1; p <= MAX_PAGES; p++) {
          const r = await channelPage(id, p);
          out.push(...r.items);
          if (!r.more) break;
        }
      } catch (e) {
        failed2 = e;
      }
      return out;
    }));
    const items = [...new Map(perColumn.flat().map((c) => [c.id, c])).values()];
    if (failed2 && !items.length) throw failed2;
    index = { at: failed2 ? 0 : Date.now(), items };
  }
  return index.items.filter((c) => fold(c.title).includes(q)).slice(0, 60);
}
function readGame(g, badges = {}) {
  const a = g && g.team_a || {}, b = g && g.team_b || {};
  const l = str2(a.teamName) || str2(g && g.gameName), v = str2(b.teamName);
  const id = str2(g && g.gameId);
  if (!id || !l) return null;
  const t2 = Date.parse(str2(g.gameTime).replace(" ", "T") + "Z") || void 0;
  const live = g.gameState === "in", over = g.gameState === "post";
  const score = (live || over) && /^\s*(\d+)\s*-\s*(\d+)/.exec(str2(g.score));
  const ch = (Array.isArray(g.channelInfoList) ? g.channelInfoList : []).map((c) => [str2(c && c.channelCode), str2(c && c.channelName) || str2(c && c.channelCode), ""]).filter((c) => ID_RE.test(c[0]));
  return {
    id,
    dep: sportOf(g.gameUrl),
    liga: str2(g.matchName) || void 0,
    t: t2,
    l,
    v: v || void 0,
    ll: https(badges[l] || a.teamLogo) || void 0,
    vl: https(badges[v] || b.teamLogo) || void 0,
    live: live || void 0,
    over: over || void 0,
    ...score ? { sl: score[1], sv: score[2] } : {},
    ch
  };
}
var phase = (e) => e.live ? 0 : e.over ? 2 : 1;
function games() {
  return withAuth(async (sess) => {
    const list = (await callGet(sess, "epg/v4/getNearestMatch?appId=" + needConsts().apk + "&pageSize=30&appLanguage=en")).data?.teamList;
    const raw = Array.isArray(list) ? list : [];
    let badges = {};
    try {
      badges = badgesFor(raw.flatMap((g) => [g?.team_a?.teamName, g?.team_b?.teamName]));
    } catch (_) {
    }
    return raw.map((g) => readGame(g, badges)).filter(Boolean).sort((x, y) => phase(x) - phase(y) || (x.t || Infinity) - (y.t || Infinity) || 0);
  });
}
var liveNow = async () => liveOf(await games());
var liveOf = (events) => [...new Map(events.filter((e) => e.live && e.ch.length).map((e) => [e.ch[0][0], { id: e.ch[0][0], title: (e.v ? `${e.l} vs ${e.v}` : e.l) + (e.sl !== void 0 ? ` (${e.sl}-${e.sv})` : ""), logo: e.ll || e.vl || "" }]).reverse()).values()].reverse();
function parseQuery(str4) {
  let s = String(str4 == null ? "" : str4);
  const q = s.indexOf("?");
  if (q >= 0) s = s.slice(q + 1);
  const out = {};
  for (const part of s.split("&")) {
    if (!part) continue;
    const i = part.indexOf("=");
    const k = i < 0 ? part : part.slice(0, i);
    const v = i < 0 ? "" : part.slice(i + 1);
    out[safeDecode(k)] = safeDecode(v);
  }
  return out;
}
async function resolve(ref, { fetchImpl } = {}) {
  const { channelCode } = decodeRef(ref);
  if (!channelCode) throw new Error("ref de canal en vivo inv\xE1lida");
  return withAuth(async (sess) => {
    const play = (await call(
      sess,
      "v4/startPlayLive",
      { channelCode, columnId: 0, type: "1" },
      { fetchImpl }
    )).data || {};
    const addrs = Array.isArray(play.liveAddressList) ? play.liveAddressList : [];
    const src = addrs.find((e) => e && e.playCode && e.license);
    if (!src) throw new Error("startPlayLive sin se\xF1al (playCode + license)");
    const slb = (await call(
      sess,
      "v14/getSlbInfo",
      {
        hasPay: "0",
        userIdentity: "1",
        type: "merge",
        appVer: needConsts().apkVer,
        lang: "es",
        encMediaSupported: 1,
        liveCodeList: [channelCode],
        appParams: "",
        reserve1: "02:00:00:00:00:00",
        pipFlag: "0"
      },
      { fetchImpl }
    )).data || {};
    for (const cdn of Array.isArray(slb.cdn_list) ? slb.cdn_list : []) {
      if (!cdn || cdn.tag !== "live" || !Array.isArray(cdn.url_list)) continue;
      const host = String(cdn.main_addr || "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").split("/")[0];
      if (!host) continue;
      for (const entry of cdn.url_list) {
        const authBase = entry && entry.url || "";
        const auth = parseQuery(authBase);
        if (!auth.token || auth.sign_type !== "cfl" && !(auth.link || "").includes("/cf")) continue;
        return {
          url: "http://" + host + "/live/" + src.playCode + ".m3u8",
          mime: "application/vnd.apple.mpegurl",
          signing: "request",
          signContext: JSON.stringify({ token: auth.token, authBase, o3: needConsts().o3 }),
          headers: {
            "Content-License": src.license,
            App: "com.android.msandroid",
            "App-Version": "49902",
            "User-Agent": "Ranger/4.9.4-17294ac0",
            "X-Buffer": "0"
          }
        };
      }
    }
    throw new Error("getSlbInfo sin CDN live firmable (cfl)");
  }, { fetchImpl });
}
function safeDecode(s) {
  try {
    return decodeURIComponent(String(s).replace(/\+/g, " "));
  } catch (_) {
    return String(s);
  }
}

// src/oleada/football.js
var arr = (x) => Array.isArray(x) ? x : [];
var str3 = (x) => x == null ? "" : String(x);
var team = (t2) => ({ name: str3(t2 && t2.teamName), alias: str3(t2 && t2.teamAlias), logo: https(str3(t2 && t2.teamLogo)) });
var get = (sess, path, fetchImpl) => callGet(sess, path, { fetchImpl }).then((r) => r && r.data || {});
function parseMatch(list, channelCode) {
  const all = arr(list).filter((x) => x && arr(x.channelInfoList).some((c) => c && c.channelCode === channelCode));
  const g = all.find((x) => x.gameState === "in") || all.find((x) => x.gameState === "pre") || all[0];
  if (!g) return null;
  return {
    gameId: str3(g.gameId),
    teamA: team(g.team_a),
    teamB: team(g.team_b),
    league: str3(g.matchName),
    score: str3(g.score),
    state: str3(g.gameState),
    logo: https(str3(g.matchLogo))
  };
}
function matchByChannelCode(channelCode, { fetchImpl } = {}) {
  return withAuth(async (sess) => {
    const d = await get(sess, "epg/v4/getNearestMatch?appId=" + needConsts().apk + "&pageSize=30&appLanguage=en", fetchImpl);
    return parseMatch(d.teamList, channelCode);
  }, { fetchImpl });
}
var KINDS = { 1: "goal", 2: "yellow", 3: "red", 4: "sub" };
var minOf = (t2) => {
  const m = /(\d+)(?:'?\s*\+\s*(\d+))?/.exec(str3(t2));
  return m ? Number(m[1]) + (m[2] ? Number(m[2]) / 100 : 0) : 0;
};
function parseTimeline(data) {
  const out = [];
  for (const side2 of ["a", "b"]) {
    for (const e of arr(data && data["team_" + side2] && data["team_" + side2].teamEvent)) {
      const name = str3(e && e.eventName).trim();
      if (!name) continue;
      const n = name.toLowerCase();
      const kind = KINDS[str3(e.eventType)] || (/yellow/.test(n) ? "yellow" : /red card/.test(n) ? "red" : /substitution/.test(n) ? "sub" : /goal/.test(n) ? "goal" : "other");
      const text = name.replace(/\s+Own Goal\b.*$/i, " (autogol)").replace(/\s+Penalty - Scored$/i, " (penal)").replace(/\s+(Goal( - .*)?|Yellow Card|Red Card|Substituti\w*)$/i, "");
      out.push({ min: minOf(e.eventTime), time: str3(e.eventTime), team: side2, kind, text });
    }
  }
  return out.sort((x, y) => x.min - y.min);
}
var player = (p) => ({ name: str3(p && p.name), number: str3(p && p.number) });
var side = (t2) => ({
  squad: str3(t2 && t2.squad),
  goalkeeper: t2 && t2.goalkeeper && t2.goalkeeper.name ? player(t2.goalkeeper) : null,
  players: arr(t2 && t2.playerList).flatMap((row) => arr(row)).filter((p) => p && p.name).map(player)
});
var parseLineUps = (data) => ({ a: side(data && data.team_a), b: side(data && data.team_b) });
var timeline = (gameId, { fetchImpl } = {}) => withAuth(async (sess) => parseTimeline(await get(sess, "epg/v2/getTeamEvent?gameId=" + encodeURIComponent(gameId), fetchImpl)), { fetchImpl });
var lineUps = (gameId, { fetchImpl } = {}) => withAuth(async (sess) => parseLineUps(await get(sess, "epg/v2/getLineUps?gameId=" + encodeURIComponent(gameId), fetchImpl)), { fetchImpl });

// src/panel.js
var TABS2 = [
  { id: "crono", label: "Cronolog\xEDa", labelEn: "Timeline" },
  { id: "form", label: "Alineaciones", labelEn: "Line-ups" }
];
var ICON = { goal: "\u26BD", yellow: "\u{1F7E8}", red: "\u{1F7E5}", sub: "\u{1F501}", other: "\u2022" };
var STATE = { in: ["EN VIVO", "LIVE", "error"], pre: ["POR COMENZAR", "UPCOMING", "muted"], post: ["FINALIZADO", "FULL TIME", "muted"] };
var tname = (t2) => t2.name || t2.alias || "?";
var T = (text, textEn, extra) => ({ type: "Text", text, ...textEn != null ? { textEn } : {}, ...extra });
var logoNode = (u, alt) => String(u).startsWith("https://") ? { type: "Image", url: u, aspect: "1:1", fit: "contain", h: 48, alt, altEn: alt } : { type: "Column", w: 48, h: 48, children: [] };
function headerNode(m, bg = {}) {
  const [es, en, col] = STATE[m.state] || ["", "", "muted"];
  const score = (m.score || "vs").replace(/\s*-\s*/, "  -  ");
  const teamCol = (team2) => ({ type: "Column", weight: 5, align: "center", gap: 8, children: [
    logoNode(bg[team2.name] || team2.logo, team2.name),
    T(tname(team2), null, { bold: true, maxLines: 2, textAlign: "center" })
  ] });
  return { type: "Column", background: "surfaceVariant", radius: "large", padding: 16, gap: 12, children: [
    { type: "Row", justify: "spaceBetween", align: "center", gap: 8, children: [
      T(m.league || "Partido", m.league || "Match", { style: "h4", bold: true, maxLines: 1, weight: 1 }),
      ...es ? [{ type: "Badge", text: es, textEn: en, color: col }] : []
    ] },
    { type: "Row", align: "center", children: [
      teamCol(m.teamA),
      { type: "Column", weight: 4, align: "center", children: [T(score, null, { style: "h4", bold: true, color: "primary" })] },
      teamCol(m.teamB)
    ] }
  ] };
}
function timelineNodes(m, tl) {
  const sideName = (e) => e.team === "a" ? m.teamA.alias || m.teamA.name : m.teamB.alias || m.teamB.name;
  return tl.map((e) => ({ type: "Row", gap: 8, align: "center", children: [
    T(ICON[e.kind] || "\u2022", null, {}),
    T(e.time, null, { bold: true, color: "muted", width: 48 }),
    T(e.text, null, { weight: 1, maxLines: 2 }),
    T(sideName(e), null, { color: "muted", maxLines: 1 })
  ] }));
}
function lineupNodes(m, lu) {
  const teamCol = (k) => {
    const team2 = lu[k], info = k === "a" ? m.teamA : m.teamB;
    const list = [...team2.goalkeeper ? [team2.goalkeeper] : [], ...team2.players.filter((p) => !(team2.goalkeeper && p.name === team2.goalkeeper.name))];
    if (!list.length) return null;
    return { type: "Column", weight: 1, gap: 8, align: "start", children: [
      T(tname(info) + (team2.squad ? "  " + team2.squad : ""), null, { style: "h4", bold: true, maxLines: 1 }),
      ...list.map((p) => ({ type: "Row", gap: 8, children: [
        T((p.number || "").padStart(2), null, { color: "primary", bold: true, width: 32 }),
        T(p.name, null, { weight: 1, maxLines: 1 })
      ] }))
    ] };
  };
  const cols = ["a", "b"].map(teamCol).filter(Boolean);
  return cols.length ? [{ type: "Row", gap: 16, align: "start", children: cols }] : [];
}
async function livePanel(channelCode, title, tabWanted, features) {
  const base = { title, titleEn: title };
  let m = null;
  try {
    m = channelCode ? await matchByChannelCode(channelCode) : null;
  } catch (_) {
  }
  if (!m) return { ...base, elements: [] };
  if (!(features || []).includes("screen")) {
    return { ...base, elements: [{ type: "status", text: `${tname(m.teamA)}  ${m.score || "vs"}  ${tname(m.teamB)}` }] };
  }
  let bg = {};
  try {
    bg = badgesFor([m.teamA.name, m.teamB.name]);
  } catch (_) {
  }
  const tab = TABS2.some((t2) => t2.id === tabWanted) ? tabWanted : "crono";
  let body = [];
  try {
    if (tab === "form") body = lineupNodes(m, await lineUps(m.gameId));
    else body = timelineNodes(m, await timeline(m.gameId));
  } catch (_) {
  }
  if (!body.length) body = [T("Sin datos por ahora", "No data yet", { color: "muted" })];
  return {
    ...base,
    format: "screen",
    accent: "#3A5BFF",
    tabs: TABS2,
    tab,
    ...m.state === "in" ? { refreshMs: 15e3 } : {},
    root: { type: "Column", gap: 16, align: "stretch", children: [headerNode(m, bg), ...body] }
  };
}

// src/oleada/sign-o3.js
var S = [
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  7,
  12,
  17,
  22,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  5,
  9,
  14,
  20,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  4,
  11,
  16,
  23,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21,
  6,
  10,
  15,
  21
];
var hexBytes = (h) => Uint8Array.from(h.match(/../g), (x) => parseInt(x, 16));
function sign_o3(token, ms, o3) {
  const K2 = o3.k, SALT = hexBytes(o3.salt);
  const G = [];
  for (let i = 0; i < 64; i++) {
    G.push(i < 16 ? o3.round1[i] : i < 32 ? (5 * i + 1) % 16 : i < 48 ? (3 * i + 5) % 16 : 7 * i % 16);
  }
  const str4 = "token=" + token + "&sign2_method=sign_o3&instance=0&start_moment=" + ms;
  const length = str4.length + SALT.length;
  const padded = new Uint8Array(Math.ceil((length + 9) / 64) * 64);
  for (let i = 0; i < str4.length; i++) padded[i] = str4.charCodeAt(i) & 255;
  padded.set(SALT, str4.length);
  padded[length] = 128;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 8, length * 8 >>> 0, true);
  dv.setUint32(padded.length - 4, Math.floor(length / 536870912), true);
  const st = new Uint32Array([1732584193, 4023233417, 2562383102, 271733878]);
  for (let off = 0; off < padded.length; off += 64) {
    let a = st[0], b = st[1], c = st[2], d = st[3];
    for (let i = 0; i < 64; i++) {
      let f;
      if (i < 16) f = b & c | ~b & d;
      else if (i < 32) f = d & b | ~d & c;
      else if (i < 48) f = b ^ c ^ d;
      else f = c ^ (b | ~d);
      const w = dv.getUint32(off + 4 * G[i], true);
      const sum = f + a + K2[i] + w >>> 0;
      const sh = S[i];
      const r = sum << sh | sum >>> 32 - sh;
      a = d;
      d = c;
      c = b;
      b = b + r >>> 0;
    }
    st[0] += a;
    st[1] += b;
    st[2] += c;
    st[3] += d;
  }
  const out = new DataView(new ArrayBuffer(16));
  for (let i = 0; i < 4; i++) out.setUint32(4 * i, st[i], true);
  const u = new Uint8Array(out.buffer);
  let hex = "";
  for (let i = 0; i < 16; i++) hex += u[i].toString(16).padStart(2, "0");
  return hex;
}
function sign({ context }) {
  const { token, authBase, o3 } = JSON.parse(context);
  if (!o3) throw new Error("sign_o3: faltan las tablas (o3) en el contexto");
  const ms = Date.now();
  return {
    headers: {
      "Content-Auth": authBase + "&sign2_method=sign_o3&instance=0&start_moment=" + ms + "&sign2=" + sign_o3(token, ms, o3)
    }
  };
}

// src/plugin.js
var log4 = (...a) => {
  try {
    kino.log(...a);
  } catch {
  }
};
var slim = (c) => [c.id, c.title, c.logo];
var channelItem = (c, categoryId) => ({ id: c.id, title: c.title, ref: liveRef(c.id), ...c.logo ? { logo: c.logo } : {}, ...categoryId ? { categoryId } : {} });
var needOpen = () => kino.error("auth_required", "Abre Epic+ TV una vez para activarlo");
var NOW = { id: "epg-now", title: "\u26BD En vivo ahora", titleEn: "\u26BD Live now" };
var nowOrNone = () => liveNow().catch((e) => {
  log4("epg fall\xF3", e && e.message);
  return [];
});
async function home() {
  beginCall();
  if (!hasConsts()) return [];
  const startedAt2 = Date.now();
  const live = await nowOrNone();
  afterHome(startedAt2).catch(() => {
  });
  return live.length ? [{ ...NOW, items: live.slice(0, 15).map((c) => ({ id: c.id, ref: liveRef(c.id), title: c.title, kind: "live", ...c.logo ? { poster: c.logo } : {} })) }] : [];
}
async function panel(ctx = {}) {
  return livePanel(decodeRef(ctx.ref).channelCode, ctx.title || "Epic+ TV", ctx.tab, ctx.features);
}
async function resolve2(ref) {
  if (!hasConsts()) throw needOpen();
  if (!String(ref).startsWith("live:")) throw kino.error("not_found", "ref no reconocido");
  try {
    return await resolve(ref);
  } catch (e) {
    log4("resolve fall\xF3", e && e.message);
    throw kino.error("unavailable", String(e && e.message || e));
  }
}
async function liveCategories() {
  if (!hasConsts()) return [];
  const live = await nowOrNone();
  return [...live.length ? [{ ...NOW, genre: "deportes" }] : [], ...SPORTS.map(([id, title]) => ({ id, title, genre: "deportes" }))];
}
async function liveChannels(arg) {
  if (!hasConsts()) return { items: [], next: null };
  const cat = arg && arg.categoryId || SPORTS[0][0];
  if (cat === NOW.id) return { items: (await liveNow()).map((c) => channelItem(c, cat)), next: null };
  const page = Math.max(1, Number(arg && arg.cursor) || 1);
  const r = await channelPage(cat, page);
  return { items: r.items.map((c) => channelItem(c, cat)), next: r.more ? String(page + 1) : null };
}
async function liveSearch(arg) {
  if (!hasConsts()) return [];
  const q = typeof arg === "string" ? arg : arg && arg.query || "";
  return (await searchChannels(q)).map((c) => channelItem(c));
}
async function eventsPatch(state) {
  try {
    return { events: await games(), evFailed: null };
  } catch (e) {
    log4("epg fall\xF3", e && e.message);
    return { events: state.events || [], evFailed: true };
  }
}
async function channelsPatch(want = {}) {
  try {
    const typed = (want.q || "").trim(), q = typed.length >= 2 ? typed : "";
    const cat = SPORTS.some((c) => c[0] === want.cat) ? want.cat : SPORTS[0][0];
    const page = Math.max(0, Number(want.page) || 0);
    const [first, shown] = await Promise.all([
      channelPage(SPORTS[0][0], 1),
      q ? searchChannels(q).then((items) => ({ items, more: false })) : channelPage(cat, page + 1)
    ]);
    return {
      chFailed: null,
      cats: SPORTS,
      sport: first.items.slice(0, 12).map(slim),
      sportCat: SPORTS[0],
      ch: { cat, q, page, more: shown.more, items: shown.items.map(slim) }
    };
  } catch (e) {
    log4("canales fallaron", e && e.message);
    return { chFailed: true };
  }
}
var OPEN_MINT_MS = 8e3;
var RELOAD_LATE_MS = 9e3;
var seedsOn = () => {
  try {
    return kino.config.get("contributeSeeds") !== false;
  } catch {
    return true;
  }
};
var rawConsts = () => {
  try {
    return JSON.stringify(kino.storage.get("oltv:consts"));
  } catch {
    return null;
  }
};
async function activate2(state, retry = false) {
  const t0 = Date.now();
  const minting = seedsOn() ? mintOnOpen({ force: retry, deadline: t0 + OPEN_MINT_MS }).catch(() => null) : null;
  const finish = async (out2) => {
    await minting;
    return out2;
  };
  const before = rawConsts(), skipVault = !retry && constsFresh();
  if (!skipVault) {
    const r = await refreshConsts();
    if (!r.ok) return finish({ blocked: r.code });
    if (rawConsts() !== before) resetSession();
  }
  let out = await eventsPatch(state);
  if (out.evFailed && skipVault && Date.now() - t0 <= RELOAD_LATE_MS) {
    await refreshConsts();
    if (rawConsts() !== before) {
      resetSession();
      out = await eventsPatch(state);
    }
  }
  return finish({ blocked: null, ...out });
}
function infoSheet(id, state) {
  const e = (state.events || []).find((x) => x.id === id);
  if (!e) return null;
  const where = e.ch.length ? e.ch.map((c, i) => ({ type: "ListTile", key: "shC" + i, title: c[1], leading: { type: "Icon", name: "play", color: "primary" }, onTap: playChannel(c) })) : [{ type: "Text", key: "shNone", color: "muted", ...tw("Todav\xEDa no hay un canal confirmado para este partido.", "No confirmed channel for this match yet.") }];
  return { sheet: { title: teams(e), titleEn: teams(e), body: [
    { type: "Row", key: "shW", gap: 8, crossAxisAlignment: "center", children: [
      ...e.live ? [liveBadge("shL", e)] : [{ type: "Text", key: "shT", style: "h3", bold: true, ...when(e, "clock") }, ...e.t ? [small("shR", when(e, "relative"))] : []],
      ...e.liga ? [small("shG", { text: e.liga }, { flex: 1 })] : []
    ] },
    label("shH", "D\xF3nde verlo", "Where to watch"),
    ...where
  ] } };
}
async function screen(c) {
  return mainView(c && typeof c === "object" ? c : {});
}
async function screenEvent(ev) {
  beginCall();
  const e = ev && typeof ev === "object" ? ev : {};
  const state = e.state || {};
  const raw = e.value != null ? e.value : e.arg;
  const val = Array.isArray(raw) ? raw[0] : raw;
  const ch = state.ch || {};
  switch (e.name) {
    case "open":
      return { state: await activate2(state) };
    case "retry": {
      const a = await activate2(state, true);
      return { state: a.blocked ? a : { ...a, ...await channelsPatch(ch) } };
    }
    case "tick":
      if (state.blocked || !hasConsts()) return {};
      return { state: state.events && !state.cats && !state.chFailed ? await channelsPatch() : await eventsPatch(state) };
    case "tab":
      return { state: { tab: val } };
    case "openCat":
      return { state: { ...await channelsPatch({ cat: val }), tab: "canales" } };
    case "sport":
      return { state: { sportPick: val || "all", agPage: 0 } };
    case "agPage":
      return { state: { agPage: Number(val) || 0 } };
    case "cat":
      return { state: await channelsPatch({ cat: val || ch.cat }) };
    case "page":
      return { state: await channelsPatch({ ...ch, page: val }) };
    case "search":
      return { state: await channelsPatch({ cat: ch.cat, q: String(val ?? e.inputs?.q ?? "") }) };
    case "info":
      return infoSheet(val, state) || {};
    default:
      return {};
  }
}
export {
  home,
  liveCategories,
  liveChannels,
  liveSearch,
  panel,
  resolve2 as resolve,
  screen,
  screenEvent,
  sign
};
/*! Bundled license information:

@noble/curves/utils.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/abstract/modular.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/abstract/curve.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/abstract/edwards.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/abstract/montgomery.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/ed25519.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/ciphers/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)
*/
