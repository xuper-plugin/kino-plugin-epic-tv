import { loadAgenda as realLoad, heroEvent, sections } from "./data/agenda.js";
import { categories as loadCountries, channelsOf } from "./data/channels.js";
import { options, resolvePlay as realPlay, toStream } from "./resolve.js";
import { t } from "./i18n.js";
import { shell, tabBar } from "./ui/shell.js";
import { heroView, heroSkeleton } from "./ui/hero.js";
import { filterChips, section } from "./ui/rows.js";
import { canalesView } from "./ui/channels.js";
import { HOME_TICK, HOME_RETRY, TAB, FILTER, CH_PICK } from "./nav.js";

export { HOME_TICK, HOME_RETRY } from "./nav.js"; // re-exported for plugin.js / tests

const LOAD_MS = 1000; // Kino's shortest timer
const REFRESH_MS = 300000; // refresh the agenda while the live tab stays open (matches the agenda cache TTL)

const skeletons = () => [heroSkeleton(), ...[1, 2].map((n) => ({ type: "Column", key: "skel" + n, gap: 8, children: [
  { type: "Skeleton", key: "skelT" + n, shape: "line", width: 120 },
  { type: "Row", key: "skelR" + n, gap: 12, children: [1, 2, 3].map((i) => ({ type: "Skeleton", key: `sk${n}c${i}`, shape: "card", flex: 1 })) }] }))];

const errorBanner = (key, text, retry) => ({ type: "MaterialBanner", key, role: "error", text, action: { label: t("retry"), onTap: retry } });
const stripRefs = (a) => ({ ...a, events: a.events.map(({ ref, ...e }) => e) });

/** PURE VIEW from `ctx.state` (Kino forbids data access in screen()); the *Step handlers load. */
export function home(ctx) {
  const state = (ctx && ctx.state) || {};
  const tab = state.tab === "canales" ? "canales" : "live";
  const nav = tabBar(tab, TAB);

  if (tab === "canales") {
    if (state.chFailed) return shell([errorBanner("chFail", t("channelsFailed"), { event: TAB, arg: "canales" })], {}, nav);
    return shell(canalesView(state.countries || [], state.country, state.channels || []), {}, nav);
  }

  const a = state.agenda;
  if (!a) {
    if (state.homeFailed) return shell([errorBanner("loadFailed", t("loadFailed"), HOME_RETRY)], {}, nav);
    return shell(skeletons(), { every: { ms: LOAD_MS, event: HOME_TICK } }, nav);
  }
  const hero = heroEvent(a);
  // Always one chip picked, its section alone: the user's pick, else the first section with matches (Ahora, Próximos, Agenda).
  const all = sections(a);
  const pick = state.filter || (all.find((s) => s.items.length) || all[0]).kind;
  const secs = all.filter((s) => s.kind === pick && s.items.length);
  const body = [...(hero ? [heroView(hero)] : []), filterChips(pick),
    ...(secs.length ? secs.map(section) : [{ type: "Text", key: "noEvents", text: t("noEvents"), color: "muted" }])];
  return shell(body, { every: { ms: REFRESH_MS, event: HOME_TICK } }, nav);
}

/** The live tab's tick/retry handler: loads the agenda (without raw `ref`s) into the state. */
export async function homeStep(ev, deps = {}) {
  if (ev && ev.name === HOME_RETRY) return { state: { tab: "live", homeLoad: true, homeFailed: false, agenda: null } };
  try {
    const a = await (deps.loadAgenda || realLoad)(Date.now());
    return { state: { tab: "live", homeLoad: false, homeFailed: false, agenda: stripRefs(a) } };
  } catch (e) {
    try { kino.log("agenda failed: " + ((e && e.message) || e)); } catch { /* no log */ }
    return { state: { tab: "live", homeLoad: false, homeFailed: true } };
  }
}

/** Tab switch, live-tab chip filter, and country selection. Each returns the full state for its view. */
export async function navStep(ev, deps = {}) {
  const name = ev && ev.name;
  const raw = ev && (ev.value != null ? ev.value : ev.arg);
  const arg = Array.isArray(raw) ? raw[0] : raw; // Chips may report its pick as a one-item list
  const countriesOf = deps.loadCountries || loadCountries;
  const channelsIn = deps.channelsOf || channelsOf;

  if (name === FILTER) {
    const a = await (deps.loadAgenda || realLoad)(Date.now()).catch(() => null);
    // Tapping the picked chip unpicks it in Kino: keep the section that was showing.
    return { state: { tab: "live", filter: arg || (ev.state && ev.state.filter) || null, ...(a ? { agenda: stripRefs(a) } : { homeFailed: true }) } };
  }

  if (name === TAB && arg === "live") {
    const a = await (deps.loadAgenda || realLoad)(Date.now()).catch(() => null);
    return { state: { tab: "live", filter: null, ...(a ? { agenda: stripRefs(a) } : { homeFailed: true }) } };
  }

  // TAB -> canales (default country = first, which channels.js puts as pais_ip) or CH_PICK a country.
  try {
    const countries = await countriesOf();
    const cc = name === CH_PICK ? arg : (countries[0] && countries[0].id) || "";
    const channels = cc ? await channelsIn(cc) : [];
    return { state: { tab: "canales", country: cc,
      countries: countries.map((c) => ({ id: c.id, name: c.name, count: c.count })),
      channels: channels.map((c) => ({ id: c.id, title: c.title, ...(c.logo ? { logo: c.logo } : {}) })) } };
  } catch (e) {
    try { kino.log("channels failed: " + ((e && e.message) || e)); } catch { /* no log */ }
    return { state: { tab: "canales", chFailed: true } };
  }
}

/** Kino's resolve(ref) for an event id: the live sources, first plays, the rest are switchable backups. */
export async function resolveEvent(id, deps = {}) {
  const a = await (deps.loadAgenda || realLoad)(Date.now());
  const e = a.events.find((x) => String(x.id) === String(id));
  if (!e) throw new Error("event not found: " + id);
  return toStream(await (deps.resolvePlay || realPlay)(options(e.ref), undefined, undefined, String(id)));
}

/** Tap on an event that hasn't started: a toast with its hour, no player. The card sends NOTYET with arg = hour. */
export function notYetToast(ev) {
  const hour = ev && ev.arg;
  return { toast: { text: hour ? `${t("startsAt")} ${hour}` : t("notYet"), role: "info" } };
}
