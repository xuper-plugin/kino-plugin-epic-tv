import { loadAgenda as realLoad, heroEvent, rows } from "./data/agenda.js";
import { categories as loadCountries, channelsOf } from "./data/channels.js";
import { options, resolvePlay as realPlay, toStream } from "./resolve.js";
import { t } from "./i18n.js";
import { shell } from "./ui/shell.js";
import { heroView, heroSkeleton } from "./ui/hero.js";
import { rail, channelsEntry } from "./ui/rows.js";
import { countriesView, countryView } from "./ui/channels.js";
import { HOME_TICK, HOME_RETRY, CH_OPEN, CH_PICK, CH_COUNTRIES, CH_HOME } from "./nav.js";

export { HOME_TICK, HOME_RETRY } from "./nav.js"; // re-exported for plugin.js / tests

const LOAD_MS = 1000; // Kino's shortest timer
const REFRESH_MS = 300000; // refresh the agenda while the screen stays open (matches the agenda cache TTL)

const skeletons = () => [heroSkeleton(), ...[1, 2].map((n) => ({ type: "Column", key: "skel" + n, gap: 8, children: [
  { type: "Skeleton", key: "skelT" + n, shape: "line", width: 120 },
  { type: "Row", key: "skelR" + n, gap: 12, children: [1, 2, 3].map((i) => ({ type: "Skeleton", key: `sk${n}c${i}`, shape: "card", flex: 1 })) }] }))];

const errorBanner = (key, text, retry) => ({ type: "MaterialBanner", key, role: "error", text, action: { label: t("retry"), onTap: retry } });

/** PURE VIEW from `ctx.state` (Kino forbids data access in screen()); the *Step handlers load. */
export function home(ctx) {
  const state = (ctx && ctx.state) || {};
  // In-plugin "Canales por país" section (no timer: the nav events load it).
  if (state.view === "countries") {
    return shell(state.chFailed ? [errorBanner("chFail", t("channelsFailed"), CH_OPEN)] : countriesView(state.countries || []), {}, { event: CH_HOME });
  }
  if (state.view === "country") {
    const c = state.country || { id: "", name: "" };
    return shell(state.chFailed ? [errorBanner("chFail", t("channelsFailed"), { event: CH_PICK, arg: c.id })] : countryView(c, state.channels || []), {}, { event: CH_COUNTRIES });
  }
  // Agenda (default view).
  const a = state.agenda;
  if (!a) {
    if (state.homeFailed) return shell([errorBanner("loadFailed", t("loadFailed"), HOME_RETRY), channelsEntry()]);
    return shell(skeletons(), { every: { ms: LOAD_MS, event: HOME_TICK } });
  }
  const hero = heroEvent(a);
  const rs = rows(a).filter((r) => r.items.length);
  const body = [...(hero ? [heroView(hero)] : []), ...(rs.length ? rs.map(rail) : [{ type: "Text", key: "noEvents", text: t("noEvents"), color: "muted" }]), channelsEntry()];
  return shell(body, { every: { ms: REFRESH_MS, event: HOME_TICK } });
}

/** The agenda tick/retry handler: loads the agenda (without the raw `ref`s) into the state. */
export async function homeStep(ev, deps = {}) {
  if (ev && ev.name === HOME_RETRY) return { state: { homeLoad: true, homeFailed: false, agenda: null } };
  try {
    const a = await (deps.loadAgenda || realLoad)(Date.now());
    return { state: { homeLoad: false, homeFailed: false, agenda: { ...a, events: a.events.map(({ ref, ...e }) => e) } } };
  } catch (e) {
    try { kino.log("agenda failed: " + ((e && e.message) || e)); } catch { /* no log */ }
    return { state: { homeLoad: false, homeFailed: true } };
  }
}

/** The in-plugin channels navigation (CH_OPEN/CH_PICK/CH_COUNTRIES/CH_HOME). Each returns the full state for its view. */
export async function chStep(ev, deps = {}) {
  const countriesOf = deps.loadCountries || loadCountries;
  const channelsIn = deps.channelsOf || channelsOf;
  const name = ev && ev.name;
  if (name === CH_HOME) {
    try {
      const a = await (deps.loadAgenda || realLoad)(Date.now());
      return { state: { view: null, homeFailed: false, agenda: { ...a, events: a.events.map(({ ref, ...e }) => e) } } };
    } catch {
      return { state: { view: null, agenda: null, homeFailed: false } }; // the agenda view's timer reloads it
    }
  }
  if (name === CH_PICK) {
    const cc = ev.arg;
    try {
      const channels = await channelsIn(cc); // fetches canales once (then cached)
      const found = (await countriesOf()).find((c) => String(c.id) === String(cc));
      return { state: { view: "country", country: { id: cc, name: (found && found.name) || String(cc) },
        channels: channels.map((c) => ({ id: c.id, title: c.title, ...(c.logo ? { logo: c.logo } : {}) })) } };
    } catch (e) {
      try { kino.log("channels failed: " + ((e && e.message) || e)); } catch { /* no log */ }
      return { state: { view: "country", country: { id: cc, name: String(cc) }, chFailed: true } };
    }
  }
  // CH_OPEN or CH_COUNTRIES: the list of countries.
  try {
    return { state: { view: "countries", countries: (await countriesOf()).map((c) => ({ id: c.id, name: c.name, count: c.count })) } };
  } catch (e) {
    try { kino.log("channels failed: " + ((e && e.message) || e)); } catch { /* no log */ }
    return { state: { view: "countries", chFailed: true } };
  }
}

/** Kino's resolve(ref) for an event id: the live sources, first plays, the rest are switchable backups. */
export async function resolveEvent(id, deps = {}) {
  const a = await (deps.loadAgenda || realLoad)(Date.now());
  const e = a.events.find((x) => String(x.id) === String(id));
  if (!e) throw new Error("event not found: " + id);
  return toStream(await (deps.resolvePlay || realPlay)(options(e.ref)));
}
