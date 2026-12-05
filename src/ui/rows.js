import { BRAND } from "../brand.js";
import { crest } from "./art.js";
import { t } from "../i18n.js";

/** Tap = Kino's play of the event: it calls our resolve(ref) for the live stream list. */
export const playGo = (e) => ({ go: { play: { ref: String(e.id), kind: "live", id: String(e.id), title: e.titulo } } });

/** One event card: hour (or LIVE badge), the crests and the title. */
export function eventCard(e, rowKey) {
  return { type: "Column", key: `card-${rowKey}-${e.id}`, w: 160, gap: 8, padding: 8, radius: "medium", background: "surface", onTap: playGo(e), children: [
    { type: "Text", key: `cardHour-${rowKey}-${e.id}`, style: "label", bold: true, color: e.live ? BRAND.color : "muted", text: e.live ? t("live") : e.hour },
    { type: "Row", key: `cardCrests-${rowKey}-${e.id}`, gap: 8, mainAxisAlignment: "center",
      children: e.crests.slice(0, 2).map((u, i) => crest(`cardCrest-${rowKey}-${e.id}-${i}`, u, 48)) },
    { type: "Text", key: `cardTitle-${rowKey}-${e.id}`, style: "caption", maxLines: 2, text: e.titulo }] };
}

/** A titled sideways rail of event cards; the rows' fixed titles go through t(), sport titles pass through. */
export function rail(row) {
  const rk = row.kind === "sport" ? row.key : row.kind;
  const title = row.kind === "sport" ? row.title : t(row.kind);
  return { type: "Column", key: "row-" + rk, gap: 8, children: [
    { type: "Text", key: "rowTitle-" + rk, style: "h4", bold: true, text: title },
    { type: "SingleChildScrollView", key: "rowScroll-" + rk, direction: "horizontal", gap: 12, children: row.items.map((e) => eventCard(e, rk)) }] };
}

/** The entry that leads into Kino's Categorías: this plugin's channels by country. */
export const channelsEntry = () => ({ type: "Row", key: "channelsEntry", gap: 12, padding: 16, radius: "medium", background: "surface", crossAxisAlignment: "center",
  onTap: { go: { categories: true } }, children: [
    { type: "Icon", key: "channelsIcon", name: "list" },
    { type: "Text", key: "channelsTitle", style: "h5", bold: true, text: t("channelsByCountry") }] });
