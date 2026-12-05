import { crest } from "./art.js";
import { t } from "../i18n.js";
import { playGo, pill } from "./rows.js";

export const HERO_H = 240;

/** The featured match where the original app has its player: status + kick-off, the crests, the match, the league.
 * Laid out as a column (no overlap at any width); tapping plays it. */
export function heroView(e) {
  const pics = [...new Set(e.crests)].slice(0, 2); // F1-style events repeat one logo as logo_grande + liga
  const status = e.live ? pill("heroTag", "primary", { text: t("live") }) : pill("heroTag", "surfaceVariant", { text: e.hour });
  return { type: "Column", key: "hero", gap: 16, padding: 16, radius: "large", crossAxisAlignment: "stretch", onTap: playGo(e),
    background: e.live ? "primaryContainer" : "surface", ...(e.live ? { border: { color: "primary" } } : {}),
    children: [
      { type: "Row", key: "heroTop", gap: 8, crossAxisAlignment: "center", children: [status,
        ...(e.startMs ? [{ type: "Text", key: "heroWhen", style: "label", color: "muted", time: e.startMs, timeFormat: "relative" }] : [])] },
      ...(pics.length ? [{ type: "Row", key: "heroCrests", mainAxisAlignment: "center", crossAxisAlignment: "center", gap: 32,
        children: pics.map((u, i) => crest("heroPic" + i, u, 80)) }] : []),
      { type: "Column", key: "heroText", gap: 4, children: [
        { type: "Text", key: "heroLiga", style: "label", color: "muted", maxLines: 1, text: (e.liga || "").toUpperCase() },
        { type: "Text", key: "heroTitle", style: "h4", bold: true, maxLines: 2, text: e.short || e.titulo }] }] };
}

export const heroSkeleton = () => ({ type: "Skeleton", key: "heroSkel", shape: "card", h: HERO_H });
