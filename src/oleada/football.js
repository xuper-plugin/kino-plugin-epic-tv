// Fútbol en vivo para el panel del reproductor: partido por canal, cronología, alineaciones (portal epg/*, GET).
import { withAuth } from "./auth.js";
import { https } from "./live.js";
import { callGet } from "./portal.js";
import { needConsts } from "./consts.js";

const arr = (x) => (Array.isArray(x) ? x : []);
const str = (x) => (x == null ? "" : String(x));
const team = (t) => ({ name: str(t && t.teamName), alias: str(t && t.teamAlias), logo: https(str(t && t.teamLogo)) });
const get = (sess, path, fetchImpl) => callGet(sess, path, { fetchImpl }).then((r) => (r && r.data) || {});

export function parseMatch(list, channelCode) {
  // Un canal pasa varios partidos al día: primero el que está en juego, luego el próximo.
  const all = arr(list).filter((x) => x && arr(x.channelInfoList).some((c) => c && c.channelCode === channelCode));
  const g = all.find((x) => x.gameState === "in") || all.find((x) => x.gameState === "pre") || all[0];
  if (!g) return null;
  return {
    gameId: str(g.gameId), teamA: team(g.team_a), teamB: team(g.team_b), league: str(g.matchName),
    score: str(g.score), state: str(g.gameState), logo: https(str(g.matchLogo)),
  };
}

export function matchByChannelCode(channelCode, { fetchImpl } = {}) {
  return withAuth(async (sess) => {
    const d = await get(sess, "epg/v4/getNearestMatch?appId=" + needConsts().apk + "&pageSize=30&appLanguage=en", fetchImpl);
    return parseMatch(d.teamList, channelCode);
  }, { fetchImpl });
}

const KINDS = { 1: "goal", 2: "yellow", 3: "red", 4: "sub" };
const minOf = (t) => { const m = /(\d+)(?:'?\s*\+\s*(\d+))?/.exec(str(t)); return m ? Number(m[1]) + (m[2] ? Number(m[2]) / 100 : 0) : 0; };

export function parseTimeline(data) {
  const out = [];
  for (const side of ["a", "b"]) {
    for (const e of arr(data && data["team_" + side] && data["team_" + side].teamEvent)) {
      const name = str(e && e.eventName).trim();
      if (!name) continue;
      const n = name.toLowerCase();
      const kind = KINDS[str(e.eventType)] || (/yellow/.test(n) ? "yellow" : /red card/.test(n) ? "red" : /substitution/.test(n) ? "sub" : /goal/.test(n) ? "goal" : "other");
      // "X Goal - Header", "X Penalty - Scored", "X Own Goal", "X Substituti" (el portal corta los nombres largos)
      const text = name.replace(/\s+Own Goal\b.*$/i, " (autogol)").replace(/\s+Penalty - Scored$/i, " (penal)")
        .replace(/\s+(Goal( - .*)?|Yellow Card|Red Card|Substituti\w*)$/i, "");
      out.push({ min: minOf(e.eventTime), time: str(e.eventTime), team: side, kind, text });
    }
  }
  return out.sort((x, y) => x.min - y.min);
}

const player = (p) => ({ name: str(p && p.name), number: str(p && p.number) });
const side = (t) => ({
  squad: str(t && t.squad),
  goalkeeper: t && t.goalkeeper && t.goalkeeper.name ? player(t.goalkeeper) : null,
  players: arr(t && t.playerList).flatMap((row) => arr(row)).filter((p) => p && p.name).map(player),
});
export const parseLineUps = (data) => ({ a: side(data && data.team_a), b: side(data && data.team_b) });

export const timeline = (gameId, { fetchImpl } = {}) =>
  withAuth(async (sess) => parseTimeline(await get(sess, "epg/v2/getTeamEvent?gameId=" + encodeURIComponent(gameId), fetchImpl)), { fetchImpl });
export const lineUps = (gameId, { fetchImpl } = {}) =>
  withAuth(async (sess) => parseLineUps(await get(sess, "epg/v2/getLineUps?gameId=" + encodeURIComponent(gameId), fetchImpl)), { fetchImpl });
