// Screen event names. In their own module so the UI (rows.js, ui/channels.js) and the handlers
// (home.js, plugin.js) share them without importing each other.
export const HOME_TICK = "homeTick"; // the timer event that loads the agenda
export const HOME_RETRY = "homeRetry";
export const CH_OPEN = "chOpen"; // "Canales por país" tapped: open the in-plugin countries view
export const CH_PICK = "chPick"; // a country tile tapped (arg = country code): show its channels
export const CH_COUNTRIES = "chCountries"; // back from a country to the countries list
export const CH_HOME = "chHome"; // back from the countries list to the agenda
