// @ts-check
/// <reference path="../kino.d.ts" />
// Epic+ TV. The Cine home is the plugin's screen (src/home.js); channels are the native live capability (src/live.js).
import { resolveChannel, isChannelRef } from "./live.js";
import { home as homeView, homeStep, navStep, resolveEvent, notYetToast } from "./home.js";
import { tgOpen, tgPlainHome, tgDecorate, tgHandle } from "./telegram.js";
import { HOME_TICK, HOME_RETRY, TAB, FILTER, CH_PICK, NOTYET } from "./nav.js";

// Kino's own home rows: the agenda lives on the screen, so none here.
export async function home() { await null; return []; }
export { liveCategories, liveChannels, liveSearch, categories, browse } from "./live.js";
// No `guide`: Epic has no EPG and we do not invent one.
/** Kino calls this with the `ref` of a tapped event card (go.play): the live streams, first plays, the rest are backups. */
export async function resolve(/** @type {string} */ ref) { return isChannelRef(ref) ? resolveChannel(ref) : resolveEvent(ref); }
// Telegram (owner's remote switch, src/telegram.js): the floating button and the welcome (drawn in place of the home) (both tabs), from state.tg
export async function screen(/** @type {any} */ ctx) { await null; return tgDecorate(homeView(ctx), ctx); }
export async function screenEvent(/** @type {any} */ ev) {
  const name = ev && (ev.name != null ? ev.name : ev.event);
  const e = { ...ev, name };
  if (name === "open") return tgOpen({}, ev, { id: "epic-tv", allowWelcome: tgPlainHome(ev) });
  if (name === "tgJoin") return tgHandle(ev);
  if (name === HOME_TICK || name === HOME_RETRY) return homeStep(e);
  if (name === TAB || name === FILTER || name === CH_PICK) return navStep(e);
  if (name === NOTYET) return notYetToast(e);
  return {};
}
