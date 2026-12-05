import { crest } from "./art.js";
import { t, isEs } from "../i18n.js";
import { FILTER } from "../nav.js";

/** Tap = Kino's play of the event: it calls our resolve(ref) for the live stream list. */
export const playGo = (e) => ({ go: { play: { ref: String(e.id), kind: "live", id: String(e.id), title: e.titulo } } });

const pill = (key, text, bg, fg) => ({ type: "Row", key, padding: { x: 8, y: 4 }, radius: "small", background: bg, children: [
  { type: "Text", key: key + "-t", style: "label", bold: true, ...(fg ? { color: fg } : {}), text } ] });

/** One agenda card (matches the original: time + flame, league logo, league · title, status badge). */
export function eventCard(e) {
  const badge = e.live
    ? pill("badge-" + e.id, t("live") + (e.liveMin != null ? " " + e.liveMin + "'" : ""), "primary", "onPrimary")
    : e.startsInMin != null
      ? pill("badge-" + e.id, (isEs() ? "EN " : "IN ") + e.startsInMin + " MIN", "warning")
      : null;
  return { type: "Row", key: "ev-" + e.id, gap: 12, padding: 12, radius: "medium", background: e.live ? "primaryContainer" : "surface", crossAxisAlignment: "center", onTap: playGo(e), children: [
    { type: "Column", key: "evTime-" + e.id, w: 54, crossAxisAlignment: "center", gap: 2, children: [
      { type: "Text", key: "evHour-" + e.id, style: "h5", bold: true, ...(e.live ? { color: "primary" } : {}), text: e.hour },
      ...(e.destacado ? [{ type: "Icon", key: "evFire-" + e.id, name: "whatshot", size: 16, color: "warning" }] : [])] },
    ...(e.ligaLogo ? [crest("evLogo-" + e.id, e.ligaLogo, 40)] : []),
    { type: "Column", key: "evText-" + e.id, flex: 1, gap: 2, children: [
      { type: "Text", key: "evLiga-" + e.id, style: "label", color: "muted", maxLines: 1, text: (e.liga || "").toUpperCase() + (e.destacado ? " · " + t("featured") : "") },
      { type: "Text", key: "evTitle-" + e.id, style: "body", bold: true, maxLines: 2, text: e.titulo }] },
    ...(badge ? [badge] : [])] };
}

const CHIPS = ["ahora", "proximos", "agenda"];

/** The quick-filter chips (Ahora / Próximos / Agenda). `sel` is the active key, or null for all. */
export const filterChips = (sel) => ({ type: "SingleChildScrollView", key: "chips", direction: "horizontal", gap: 8,
  children: CHIPS.map((k) => ({ type: "Row", key: "chip-" + k, padding: { x: 16, y: 8 }, radius: "large", background: sel === k ? "primary" : "surface",
    onTap: { event: FILTER, arg: sel === k ? "" : k }, children: [
      { type: "Text", key: "chipT-" + k, style: "label", bold: true, ...(sel === k ? { color: "onPrimary" } : {}), text: t(k) }] })) });

/** A titled section (AHORA / PRÓXIMOS / AGENDA) with its cards stacked. Empty sections are dropped by the caller. */
export const section = (sec) => ({ type: "Column", key: "sec-" + sec.kind, gap: 8, children: [
  { type: "Text", key: "secTitle-" + sec.kind, style: "h4", bold: true, text: t(sec.kind).toUpperCase() },
  ...sec.items.map(eventCard)] });
