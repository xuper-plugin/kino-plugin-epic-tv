import { t, T } from "../i18n.js";
import { chRef } from "../live.js";
import { CH_PICK } from "../nav.js";

// The country picker, like the original's "Colombia ▾": Kino's dropdown; picking fires CH_PICK with the code.
const countryPicker = (countries, sel) => ({ type: "DropdownButton", key: "ccPick", label: T.es.country, labelEn: T.en.country,
  onChange: CH_PICK, ...(sel ? { value: sel } : {}),
  options: countries.map((c) => ({ value: c.id, label: c.count ? `${c.name} (${c.count})` : c.name })) });

// A channel like the original's grid: the logo on a lighter box, the name under it; tapping plays it via resolve("ch:<id>").
const channelCard = (c) => ({ type: "Column", key: "ch-" + c.id, flex: 1, gap: 8,
  onTap: { go: { play: { ref: chRef(c.id), kind: "live", id: String(c.id), title: c.title } } }, children: [
    { type: "Row", key: "chBox-" + c.id, h: 96, padding: 12, radius: "large", background: "surfaceVariant", mainAxisAlignment: "center", crossAxisAlignment: "center", children: [
      c.logo ? { type: "Image", key: "chLogo-" + c.id, url: c.logo, fit: "contain", h: 64, alt: "", altEn: "" } : { type: "Icon", key: "chIcon-" + c.id, name: "tv", size: 40 }] },
    { type: "Text", key: "chName-" + c.id, style: "body", bold: true, maxLines: 2, text: c.title }] });

// Two-per-row grid; a lone trailing card keeps its half-width with an empty spacer.
const grid2 = (nodes) => {
  const rows = [];
  for (let i = 0; i < nodes.length; i += 2) {
    const pair = nodes.slice(i, i + 2);
    if (pair.length === 1) pair.push({ type: "Column", key: "chPad-" + i, flex: 1, children: [] });
    rows.push({ type: "Row", key: "chRow-" + i, gap: 16, crossAxisAlignment: "start", children: pair });
  }
  return rows;
};

/** The Canales tab: the country picker + that country's channels as a logo grid. */
export const canalesView = (countries, selected, channels) => [
  ...(countries && countries.length ? [countryPicker(countries, selected)] : []),
  ...(channels && channels.length ? grid2(channels.map(channelCard)) : [{ type: "Text", key: "noCh", text: t("noChannels"), color: "muted" }]),
];
