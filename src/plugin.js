// @ts-check
/// <reference path="../kino.d.ts" />
// Epic+ TV. The Cine home is the plugin's screen (src/home.js); channels are the native live capability (src/live.js).
import { resolveChannel, isChannelRef } from "./live.js";
import { home as homeView, homeStep, resolveEvent, HOME_TICK, HOME_RETRY } from "./home.js";

// Kino's own home rows: the agenda lives on the screen, so none here.
export async function home() { await null; return []; }
export { liveCategories, liveChannels, liveSearch, categories, browse } from "./live.js";
// No `guide`: Epic has no EPG and we do not invent one.
/** Kino calls this with the `ref` of a tapped event card (go.play): the live streams, first plays, the rest are backups. */
export async function resolve(/** @type {string} */ ref) { return isChannelRef(ref) ? resolveChannel(ref) : resolveEvent(ref); }
export async function screen(/** @type {any} */ ctx) { await null; return homeView(ctx); }
export async function screenEvent(/** @type {any} */ ev) {
  const name = ev && (ev.name != null ? ev.name : ev.event);
  return name === HOME_TICK || name === HOME_RETRY ? homeStep({ ...ev, name }) : {};
}
