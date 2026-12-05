import { crest } from "./art.js";
import { t } from "../i18n.js";
import { chRef } from "../live.js";
import { CH_PICK } from "../nav.js";

// A country chip; tapping it (arg = country code) loads that country's channels.
const countryChip = (c, sel) => ({ type: "Row", key: "cc-" + c.id, padding: { x: 14, y: 8 }, radius: "large", background: sel === c.id ? "primary" : "surface",
  onTap: { event: CH_PICK, arg: c.id }, children: [
    { type: "Text", key: "ccT-" + c.id, style: "label", bold: true, ...(sel === c.id ? { color: "onPrimary" } : {}), text: c.name }] });

// A channel as a logo card (echoes the original app's channel grid); tapping plays it via resolve("ch:<id>").
const channelCard = (c) => ({ type: "Column", key: "ch-" + c.id, flex: 1, gap: 8, padding: 12, radius: "medium", background: "surface",
  onTap: { go: { play: { ref: chRef(c.id), kind: "live", id: String(c.id), title: c.title } } }, children: [
    c.logo ? crest("chLogo-" + c.id, c.logo, 56) : { type: "Icon", key: "chIcon-" + c.id, name: "live_tv", size: 40 },
    { type: "Text", key: "chName-" + c.id, style: "caption", maxLines: 2, align: "center", text: c.title }] });

// Two-per-row grid; a lone trailing card keeps its half-width with an empty spacer.
const grid2 = (nodes) => {
  const rows = [];
  for (let i = 0; i < nodes.length; i += 2) {
    const pair = nodes.slice(i, i + 2);
    if (pair.length === 1) pair.push({ type: "Column", key: "chPad-" + i, flex: 1, children: [] });
    rows.push({ type: "Row", key: "chRow-" + i, gap: 12, crossAxisAlignment: "stretch", children: pair });
  }
  return rows;
};

/** The Canales tab: a row of country chips + the selected country's channels as a logo grid. */
export const canalesView = (countries, selected, channels) => [
  { type: "SingleChildScrollView", key: "ccRow", direction: "horizontal", gap: 8, children: (countries || []).map((c) => countryChip(c, selected)) },
  ...(channels && channels.length ? grid2(channels.map(channelCard)) : [{ type: "Text", key: "noCh", text: t("noChannels"), color: "muted" }]),
];
