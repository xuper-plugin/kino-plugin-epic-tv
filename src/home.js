import { loadAgenda as realLoad, heroEvent, rows } from "./data/agenda.js";
import { options, resolvePlay as realPlay } from "./resolve.js";
import { t } from "./i18n.js";
import { shell } from "./ui/shell.js";
import { heroView, heroSkeleton } from "./ui/hero.js";
import { rail, channelsEntry } from "./ui/rows.js";

export const HOME_TICK = "homeTick"; // the timer event that loads the agenda
export const HOME_RETRY = "homeRetry";
const LOAD_MS = 1000; // Kino's shortest timer
const REFRESH_MS = 300000; // refresh the agenda while the screen stays open (matches the agenda cache TTL)

const skeletons = () => [heroSkeleton(), ...[1, 2].map((n) => ({ type: "Column", key: "skel" + n, gap: 8, children: [
  { type: "Skeleton", key: "skelT" + n, shape: "line", width: 120 },
  { type: "Row", key: "skelR" + n, gap: 12, children: [1, 2, 3].map((i) => ({ type: "Skeleton", key: `sk${n}c${i}`, shape: "card", flex: 1 })) }] }))];

/** PURE VIEW from `ctx.state` (Kino forbids data access in screen()); homeStep loads. */
export function home(ctx) {
  const state = (ctx && ctx.state) || {};
  const a = state.agenda;
  if (!a) {
    if (state.homeFailed) return shell([{ type: "MaterialBanner", key: "loadFailed", role: "error", text: t("loadFailed"),
      action: { label: t("retry"), onTap: HOME_RETRY } }, channelsEntry()]);
    return shell(skeletons(), { every: { ms: LOAD_MS, event: HOME_TICK } });
  }
  const hero = heroEvent(a);
  const rs = rows(a).filter((r) => r.items.length);
  const body = [...(hero ? [heroView(hero)] : []), ...(rs.length ? rs.map(rail) : [{ type: "Text", key: "noEvents", text: t("noEvents"), color: "muted" }]), channelsEntry()];
  return shell(body, { every: { ms: REFRESH_MS, event: HOME_TICK } });
}

/** The tick/retry handler: loads the agenda (without the raw `ref`s, which stay out of state) into the state. */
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

/** Kino's resolve(ref) for an event id: the live sources, first plays, the rest are switchable backups. */
export async function resolveEvent(id, deps = {}) {
  const a = await (deps.loadAgenda || realLoad)(Date.now());
  const e = a.events.find((x) => String(x.id) === String(id));
  if (!e) throw new Error("event not found: " + id);
  const list = await (deps.resolvePlay || realPlay)(options(e.ref));
  if (!list.length) throw new Error("No playable source");
  const pick = (s) => ({ url: s.url, headers: s.headers, label: s.label });
  const [first, ...rest] = list;
  return { ...pick(first), alternatives: rest.map(pick) };
}
