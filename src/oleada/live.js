// Canales deportivos y partidos en vivo del portal de Oleada (port de kino-plugin-oleadatv/src/live.js, solo deportes).
import { withAuth } from "./auth.js";
import { call, callGet, PortalError } from "./portal.js";
import { needConsts } from "./consts.js";
import { decodeRef } from "./refs.js";
import { badgesFor } from "./teamLogos.js";

// Columnas del portal que son de deportes (v3/getColumnContents 78000).
export const SPORTS = [["78832", "Deportes"], ["79085", "NFL PASS"], ["78903", "NBA PASS"], ["79093", "MLB PASS"], ["79084", "Eventos PPV"]];
export const PAGE_SIZE = 50;
const MAX_PAGES = 6, TTL = 600000;
const ID_RE = /^[A-Za-z0-9._~-]{1,128}$/;
const str = (x) => (x == null ? "" : String(x));
export const https = (u) => (typeof u === "string" && u.startsWith("http://") ? "https://" + u.slice(7) : u || "");
const fold = (s) => str(s).normalize("NFD").replace(/\p{Mn}/gu, "").toLowerCase();

function posterFrom(list) {
  const arr = Array.isArray(list) ? list : [];
  const hit = arr.find((p) => p && p.fileType === "2") || arr.find((p) => p && p.fileType === "icon") || arr[0];
  return https(hit && hit.fileUrl);
}

/** Una página de una columna: { items: [{id,title,logo}], more }. Columna inexistente (portal100023) = vacía. */
export function channelPage(columnId, page = 1) {
  return withAuth(async (sess) => {
    let data;
    try {
      data = (await call(sess, "v7/getLiveData", { columnId: Number(columnId), pageNum: page, pageSize: PAGE_SIZE })).data || {};
    } catch (e) {
      if (e instanceof PortalError && String(e.returnCode) === "portal100023") return { items: [], more: false };
      throw e;
    }
    const list = Array.isArray(data.channelList) ? data.channelList : [];
    const items = list.map((c) => ({ id: str(c && c.channelCode), title: str(c && c.name), logo: posterFrom(c && c.posterList) }))
      .filter((c) => ID_RE.test(c.id) && c.title);
    return { items, more: list.length >= PAGE_SIZE };
  });
}

// El EPG no dice el deporte; la URL de ESPN del partido sí (".../nba/game/_/gameId/...").
const LEAGUES = { nba: "Baloncesto", wnba: "Baloncesto", "mens-college-basketball": "Baloncesto", nfl: "Fútbol americano", "college-football": "Fútbol americano", mlb: "Béisbol", nhl: "Hockey" };
const sportOf = (url) => LEAGUES[(/espn\.com\/([a-z-]+)\//.exec(str(url)) || [])[1]] || "Fútbol";

// shortcut: el índice de búsqueda lee hasta MAX_PAGES páginas por columna y vive en memoria; subirlo si faltan canales.
let index = null;
export function _resetIndex() { index = null; }
export async function searchChannels(query) {
  const q = fold(query).trim();
  if (q.length < 2) return [];
  if (!index || Date.now() - index.at > TTL) {
    let failed = null;
    const perColumn = await Promise.all(SPORTS.map(async ([id]) => {
      const out = [];
      try {
      for (let p = 1; p <= MAX_PAGES; p++) {
        const r = await channelPage(id, p);
        out.push(...r.items);
        if (!r.more) break;
      }
      } catch (e) { failed = e; } // una columna caída no tumba la búsqueda
      return out;
    }));
    const items = [...new Map(perColumn.flat().map((c) => [c.id, c])).values()];
    if (failed && !items.length) throw failed;
    index = { at: failed ? 0 : Date.now(), items }; // incompleto: sirve ahora y se rehace en la próxima búsqueda
  }
  return index.items.filter((c) => fold(c.title).includes(q)).slice(0, 60);
}

/** Un partido del EPG en la forma que dibuja la pantalla (ui.js). null si no sirve. */
export function readGame(g, badges = {}) {
  const a = (g && g.team_a) || {}, b = (g && g.team_b) || {};
  const l = str(a.teamName) || str(g && g.gameName), v = str(b.teamName);
  const id = str(g && g.gameId);
  if (!id || !l) return null;
  // shortcut: gameTime llega sin zona; los horarios vistos coinciden con UTC. Ajustar si se ven corridos.
  const t = Date.parse(str(g.gameTime).replace(" ", "T") + "Z") || undefined;
  const live = g.gameState === "in", over = g.gameState === "post";
  const score = (live || over) && /^\s*(\d+)\s*-\s*(\d+)/.exec(str(g.score));
  const ch = (Array.isArray(g.channelInfoList) ? g.channelInfoList : [])
    .map((c) => [str(c && c.channelCode), str(c && c.channelName) || str(c && c.channelCode), ""])
    .filter((c) => ID_RE.test(c[0]));
  return {
    id, dep: sportOf(g.gameUrl), liga: str(g.matchName) || undefined, t, l, v: v || undefined,
    ll: https(badges[l] || a.teamLogo) || undefined, vl: https(badges[v] || b.teamLogo) || undefined,
    live: live || undefined, over: over || undefined,
    ...(score ? { sl: score[1], sv: score[2] } : {}), ch,
  };
}

const phase = (e) => (e.live ? 0 : e.over ? 2 : 1);
export function games() {
  return withAuth(async (sess) => {
    const list = (await callGet(sess, "epg/v4/getNearestMatch?appId=" + needConsts().apk + "&pageSize=30&appLanguage=en")).data?.teamList;
    const raw = Array.isArray(list) ? list : [];
    let badges = {};
    try { badges = badgesFor(raw.flatMap((g) => [g?.team_a?.teamName, g?.team_b?.teamName])); } catch (_) { /* sin escudos propios */ }
    return raw.map((g) => readGame(g, badges)).filter(Boolean)
      .sort((x, y) => phase(x) - phase(y) || (x.t || Infinity) - (y.t || Infinity) || 0);
  });
}

/** Partidos en juego con canal, uno por canal: [{ id, title, logo }]. Sin partidos en juego, vacío (no se anuncia un próximo como en vivo). */
export const liveNow = async () => liveOf(await games());
export const liveOf = (events) => [...new Map(events.filter((e) => e.live && e.ch.length)
  .map((e) => [e.ch[0][0], { id: e.ch[0][0], title: (e.v ? `${e.l} vs ${e.v}` : e.l) + (e.sl !== undefined ? ` (${e.sl}-${e.sv})` : ""), logo: e.ll || e.vl || "" }]).reverse()).values()].reverse();

function parseQuery(str) {
  let s = String(str == null ? "" : str);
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

export async function resolve(ref, { fetchImpl } = {}) {
  const { channelCode } = decodeRef(ref);
  if (!channelCode) throw new Error("ref de canal en vivo inválida");
  return withAuth(async (sess) => {
    const play = (await call(sess, "v4/startPlayLive",
      { channelCode, columnId: 0, type: "1" }, { fetchImpl })).data || {};
    const addrs = Array.isArray(play.liveAddressList) ? play.liveAddressList : [];
    const src = addrs.find((e) => e && e.playCode && e.license);
    if (!src) throw new Error("startPlayLive sin señal (playCode + license)");
    const slb = (await call(sess, "v14/getSlbInfo",
      { hasPay: "0", userIdentity: "1", type: "merge", appVer: needConsts().apkVer, lang: "es", encMediaSupported: 1,
        liveCodeList: [channelCode], appParams: "", reserve1: "02:00:00:00:00:00", pipFlag: "0" }, { fetchImpl })).data || {};
    for (const cdn of Array.isArray(slb.cdn_list) ? slb.cdn_list : []) {
      if (!cdn || cdn.tag !== "live" || !Array.isArray(cdn.url_list)) continue;
      const host = String(cdn.main_addr || "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").split("/")[0];
      if (!host) continue;
      for (const entry of cdn.url_list) {
        const authBase = (entry && entry.url) || "";
        const auth = parseQuery(authBase);
        if (!auth.token || (auth.sign_type !== "cfl" && !(auth.link || "").includes("/cf"))) continue;
        // shortcut: fuerza http (el CDN live observado sirve http); si apareciera un CDN https-only, preservar el esquema de main_addr.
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
            "X-Buffer": "0",
          },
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
