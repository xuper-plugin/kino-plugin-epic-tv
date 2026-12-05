import { BRAND } from "../brand.js";

/** The Cine frame: a merged app bar with the Epic wordmark (text, brand color) over a scrolling body. `root` adds timers. */
export function shell(body, root = {}) {
  return { type: "Scaffold", ...root,
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, divider: false,
      leading: { type: "IconButton", key: "close", icon: "arrow_back", labelText: "Atrás", labelTextEn: "Back", onPressed: { go: { close: true } } },
      title: { type: "Text", key: "wordmark", text: BRAND.name, style: "h5", bold: true, color: BRAND.color } },
    body: { type: "SingleChildScrollView", key: "home-scroll", flex: 1, children: [
      { type: "Column", key: "homeBody", gap: 24, padding: { top: 0, bottom: 24, start: 16, end: 16 }, crossAxisAlignment: "stretch", children: body }] } };
}
