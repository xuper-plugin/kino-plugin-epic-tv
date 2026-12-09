import { crest } from "./art.js";
import { T, t } from "../i18n.js";
import { FILTER, NOTYET } from "../nav.js";

// Every size/spacing below is on Kino's scales (spacing 0,4,8,12,16,24,32,48; sizes 16,24,32,40,48,64,...):
// an off-scale value is silently dropped on device.

/** Tap = Kino's play of the event: it calls our resolve(ref) for the live stream list. */
export const playGo = (e) => ({ go: { play: { ref: String(e.id), kind: "live", id: String(e.id), title: e.titulo } } });

/** A live event plays on tap; one that hasn't started shows a toast instead of opening the player (owner rule). */
export const tapFor = (e) => (e.live ? playGo(e) : { event: NOTYET, arg: e.hour || "" });

// A small status pill. `background` makes Kino draw the text in the role's readable on-colour, so no text colour.
// `time` (epoch ms) makes Kino write and refresh "en 13 min" itself, in the app's language.
export const pill = (key, background, content) => ({ type: "Row", key, padding: { x: 8, y: 4 }, radius: "small", background, children: [
  { type: "Text", key: key + "-t", style: "label", bold: true, ...content }] });

const badgeOf = (e) => (e.live ? pill("badge-" + e.id, "primary", { text: t("live") })
  : e.upcoming ? pill("badge-" + e.id, "warning", e.startMs ? { time: e.startMs, timeFormat: "relative" } : { text: e.hour })
    : null);

/** One agenda card, like the original: time (+ flame if featured), league logo, LEAGUE over the match, status pill. */
export function eventCard(e) {
  const badge = badgeOf(e);
  return { type: "Row", key: "ev-" + e.id, gap: 12, padding: 16, radius: "large", crossAxisAlignment: "center", onTap: tapFor(e),
    background: e.live ? "primaryContainer" : "surface", ...(e.live ? { border: { color: "primary" } } : {}),
    children: [
      { type: "Column", key: "evTime-" + e.id, w: 48, crossAxisAlignment: "center", gap: 4, children: [
        { type: "Text", key: "evHour-" + e.id, style: "body", bold: true, text: e.hour },
        ...(e.destacado ? [{ type: "Icon", key: "evFire-" + e.id, name: "bolt", size: 16, color: "warning" }] : [])] },
      ...(e.ligaLogo ? [crest("evLogo-" + e.id, e.ligaLogo, 40)] : []),
      { type: "Column", key: "evText-" + e.id, flex: 1, gap: 4, children: [
        { type: "Text", key: "evLiga-" + e.id, style: "label", color: "muted", maxLines: 1, text: (e.liga || "").toUpperCase() },
        { type: "Text", key: "evTitle-" + e.id, style: "body", bold: true, maxLines: 2, text: e.short || e.titulo }] },
      ...(badge ? [badge] : [])] };
}

const CHIPS = ["ahora", "proximos", "agenda"];

/** Kino's own filter chips (Ahora / Próximos / Agenda): it draws the selected look; tapping fires FILTER with the value. */
export const filterChips = (sel) => ({ type: "Chips", key: "chips", onChange: FILTER, ...(sel ? { value: sel } : {}),
  options: CHIPS.map((k) => ({ value: k, label: T.es[k], labelEn: T.en[k] })) });

const SEC_ICON = { proximos: "schedule", agenda: "calendar" };

/** A section (AHORA / PRÓXIMOS / AGENDA): small muted heading with its icon (a red dot for live), then the cards. */
export const section = (sec) => ({ type: "Column", key: "sec-" + sec.kind, gap: 12, children: [
  { type: "Row", key: "secHead-" + sec.kind, gap: 8, crossAxisAlignment: "center", children: [
    sec.kind === "ahora"
      ? { type: "Text", key: "secDot-ahora", style: "label", color: "primary", text: "●" }
      : { type: "Icon", key: "secIcon-" + sec.kind, name: SEC_ICON[sec.kind], size: 16, color: "muted" },
    { type: "Text", key: "secTitle-" + sec.kind, style: "label", bold: true, color: "muted", text: t(sec.kind).toUpperCase() }] },
  ...sec.items.map(eventCard)] });
