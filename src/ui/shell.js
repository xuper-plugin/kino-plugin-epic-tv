import { BRAND } from "../brand.js";
import { WORDMARK, WORDMARK_ASPECT } from "./wordmark.js";
import { T } from "../i18n.js";

/** The Cine frame: a merged app bar with the Epic wordmark over a scrolling body, plus an optional bottom tab bar.
 * `root` adds timers; `nav` is the NavigationBar node (or null). */
export function shell(body, root = {}, nav = null) {
  return { type: "Scaffold", ...root,
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, divider: false,
      leading: { type: "IconButton", key: "close", icon: "arrow_back", labelText: T.es.back, labelTextEn: T.en.back, onPressed: { go: { close: true } } },
      title: { type: "Image", key: "wordmark", url: WORDMARK, aspect: WORDMARK_ASPECT, fit: "contain", h: 32, alt: BRAND.name, altEn: BRAND.name } },
    ...(nav ? { bottomNavigationBar: nav } : {}),
    body: { type: "SingleChildScrollView", key: "home-scroll", flex: 1, children: [
      { type: "Column", key: "homeBody", gap: 24, padding: { top: 0, bottom: 24, start: 16, end: 16 }, crossAxisAlignment: "stretch", children: body }] } };
}

/** The bottom tab bar (En vivo / Canales). `value` is the active tab key; onChanged fires the TAB event. */
export const tabBar = (value, tabEvent) => ({ type: "NavigationBar", key: "tabs", value, onChanged: tabEvent, items: [
  { key: "live", icon: "tv", label: T.es.liveTab, labelEn: T.en.liveTab },
  { key: "canales", icon: "list", label: T.es.canalesTab, labelEn: T.en.canalesTab }] });
