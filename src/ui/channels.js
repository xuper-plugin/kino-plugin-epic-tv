import { crest } from "./art.js";
import { t } from "../i18n.js";
import { chRef } from "../live.js";
import { CH_PICK } from "../nav.js";

const header = (key, title) => ({ type: "Text", key, style: "h4", bold: true, text: title });

// A tappable country row: name + channel count. arg carries the country code to CH_PICK.
const countryTile = (c) => ({ type: "Row", key: "country-" + c.id, gap: 12, padding: 14, radius: "medium", background: "surface", crossAxisAlignment: "center",
  onTap: { event: CH_PICK, arg: c.id }, children: [
    { type: "Text", key: "countryName-" + c.id, style: "h5", flex: 1, text: c.name },
    { type: "Text", key: "countryCount-" + c.id, style: "label", color: "muted", text: String(c.count) }] });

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

/** The in-plugin "Canales por país" section: the list of countries. */
export const countriesView = (countries) => [header("chCountriesTitle", t("channelsByCountry")),
  ...(countries.length ? countries.map(countryTile) : [{ type: "Text", key: "noCountries", text: t("noChannels"), color: "muted" }])];

/** One country's channels as a logo grid, each playable. */
export const countryView = (country, channels) => [header("chCountryTitle", country.name),
  ...(channels.length ? grid2(channels.map(channelCard)) : [{ type: "Text", key: "noCh", text: t("noChannels"), color: "muted" }])];
