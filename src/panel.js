// Panel del reproductor: marcador, cronología y alineaciones del partido que pasa el canal (de kino-plugin-oleadatv/src/panel.js).
import { badgesFor } from "./oleada/teamLogos.js";
import { matchByChannelCode, timeline, lineUps } from "./oleada/football.js";

// ---- Fútbol en vivo (kind:"live"): panel en modo pantalla, marcador + Cronología / Alineaciones ----
const TABS = [
  { id: "crono", label: "Cronología", labelEn: "Timeline" },
  { id: "form", label: "Alineaciones", labelEn: "Line-ups" },
];
const ICON = { goal: "⚽", yellow: "🟨", red: "🟥", sub: "🔁", other: "•" };
// [es, en, rol de color del Badge]
const STATE = { in: ["EN VIVO", "LIVE", "error"], pre: ["POR COMENZAR", "UPCOMING", "muted"], post: ["FINALIZADO", "FULL TIME", "muted"] };
const tname = (t) => t.name || t.alias || "?";
const T = (text, textEn, extra) => ({ type: "Text", text, ...(textEn != null ? { textEn } : {}), ...extra });
const logoNode = (u, alt) =>
  String(u).startsWith("https://")
    ? { type: "Image", url: u, aspect: "1:1", fit: "contain", h: 48, alt, altEn: alt }
    : { type: "Column", w: 48, h: 48, children: [] }; // reserva el hueco aunque el host del logo esté caído

function headerNode(m, bg = {}) {
  const [es, en, col] = STATE[m.state] || ["", "", "muted"];
  const score = (m.score || "vs").replace(/\s*-\s*/, "  -  ");
  const teamCol = (team) => ({ type: "Column", weight: 5, align: "center", gap: 8, children: [
    logoNode(bg[team.name] || team.logo, team.name),
    T(tname(team), null, { bold: true, maxLines: 2, textAlign: "center" }),
  ] });
  return { type: "Column", background: "surfaceVariant", radius: "large", padding: 16, gap: 12, children: [
    { type: "Row", justify: "spaceBetween", align: "center", gap: 8, children: [
      T(m.league || "Partido", m.league || "Match", { style: "h4", bold: true, maxLines: 1, weight: 1 }),
      ...(es ? [{ type: "Badge", text: es, textEn: en, color: col }] : []),
    ] },
    { type: "Row", align: "center", children: [
      teamCol(m.teamA),
      { type: "Column", weight: 4, align: "center", children: [T(score, null, { style: "h4", bold: true, color: "primary" })] },
      teamCol(m.teamB),
    ] },
  ] };
}

function timelineNodes(m, tl) {
  const sideName = (e) => (e.team === "a" ? m.teamA.alias || m.teamA.name : m.teamB.alias || m.teamB.name);
  return tl.map((e) => ({ type: "Row", gap: 8, align: "center", children: [
    T(ICON[e.kind] || "•", null, {}),
    T(e.time, null, { bold: true, color: "muted", width: 48 }),
    T(e.text, null, { weight: 1, maxLines: 2 }),
    T(sideName(e), null, { color: "muted", maxLines: 1 }),
  ] }));
}

function lineupNodes(m, lu) {
  const teamCol = (k) => {
    const team = lu[k], info = k === "a" ? m.teamA : m.teamB;
    const list = [...(team.goalkeeper ? [team.goalkeeper] : []), ...team.players.filter((p) => !(team.goalkeeper && p.name === team.goalkeeper.name))];
    if (!list.length) return null;
    return { type: "Column", weight: 1, gap: 8, align: "start", children: [
      T(tname(info) + (team.squad ? "  " + team.squad : ""), null, { style: "h4", bold: true, maxLines: 1 }),
      ...list.map((p) => ({ type: "Row", gap: 8, children: [
        T((p.number || "").padStart(2), null, { color: "primary", bold: true, width: 32 }),
        T(p.name, null, { weight: 1, maxLines: 1 }),
      ] })),
    ] };
  };
  const cols = ["a", "b"].map(teamCol).filter(Boolean);
  return cols.length ? [{ type: "Row", gap: 16, align: "start", children: cols }] : [];
}

export async function livePanel(channelCode, title, tabWanted, features) {
  const base = { title, titleEn: title };
  let m = null;
  try { m = channelCode ? await matchByChannelCode(channelCode) : null; } catch (_) {}
  if (!m) return { ...base, elements: [] };
  if (!(features || []).includes("screen")) {
    // shortcut: apiVersion 30 siempre trae "screen"; fallback clásico mínimo por si acaso.
    return { ...base, elements: [{ type: "status", text: `${tname(m.teamA)}  ${m.score || "vs"}  ${tname(m.teamB)}` }] };
  }
  let bg = {};
  try { bg = badgesFor([m.teamA.name, m.teamB.name]); } catch (_) {} // mapa+caché, sin red
  const tab = TABS.some((t) => t.id === tabWanted) ? tabWanted : "crono";
  let body = [];
  try {
    if (tab === "form") body = lineupNodes(m, await lineUps(m.gameId));
    else body = timelineNodes(m, await timeline(m.gameId));
  } catch (_) {}
  if (!body.length) body = [T("Sin datos por ahora", "No data yet", { color: "muted" })];
  return {
    ...base, format: "screen", accent: "#3A5BFF", tabs: TABS, tab,
    ...(m.state === "in" ? { refreshMs: 15000 } : {}),
    root: { type: "Column", gap: 16, align: "stretch", children: [headerNode(m, bg), ...body] },
  };
}
