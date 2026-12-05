import { BRAND } from "../brand.js";
import { crest } from "./art.js";
import { t } from "../i18n.js";
import { playGo } from "./rows.js";

export const HERO_H = 240;

/** The featured event: crests over a brand-tinted backdrop, the title and a LIVE tag; tapping plays it. */
export function heroView(e) {
  const [home, away] = e.crests;
  return { type: "Stack", key: "hero", h: HERO_H, radius: "medium", background: "surface", onTap: playGo(e), children: [
    { type: "Row", key: "heroCrests", mainAxisAlignment: "center", crossAxisAlignment: "center", gap: 24, positioned: { top: 24, left: 0, right: 0 },
      children: [home && crest("heroHome", home, 96), away && crest("heroAway", away, 96)].filter(Boolean) },
    { type: "Column", key: "heroText", gap: 8, positioned: { left: 16, right: 16, bottom: 16 }, children: [
      { type: "Row", key: "heroTag", alignSelf: "start", padding: { x: 8, y: 4 }, radius: "small", background: "primary", children: [
        { type: "Text", key: "heroTagText", style: "label", bold: true, text: e.live ? t("live") : e.hour }] },
      { type: "Text", key: "heroTitle", style: "h1", bold: true, maxLines: 2, text: e.titulo },
      { type: "Text", key: "heroSub", style: "caption", color: "muted", maxLines: 1, text: `${e.hour} · ${e.deporte ? e.deporte.nombre : BRAND.name}` }] }] };
}

export const heroSkeleton = () => ({ type: "Skeleton", key: "heroSkel", shape: "card", h: HERO_H });
