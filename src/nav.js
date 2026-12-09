// Screen event names. In their own module so the UI (rows.js, ui/channels.js) and the handlers
// (home.js, plugin.js) share them without importing each other.
export const HOME_TICK = "homeTick"; // the timer event that loads the agenda
export const HOME_RETRY = "homeRetry";
export const TAB = "tab"; // bottom navigation bar onChanged (value = "live" | "canales")
export const FILTER = "filter"; // a live-tab chip tapped (arg = "ahora" | "proximos" | "agenda")
export const CH_PICK = "chPick"; // a country chip tapped (arg = country code): show its channels
export const NOTYET = "notYet"; // an event that hasn't started, tapped (arg = hour): toast instead of opening the player
