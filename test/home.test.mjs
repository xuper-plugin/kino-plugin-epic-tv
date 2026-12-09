import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { home, homeStep, navStep, resolveEvent, notYetToast, HOME_TICK, HOME_RETRY } from "../src/home.js";
import { TAB, FILTER, CH_PICK, NOTYET } from "../src/nav.js";
import { tapFor } from "../src/ui/rows.js";

const ev = (id, o = {}) => ({ id, hour: "20:00", titulo: "A vs B", description: "d", crests: ["https://x/a.png", "https://x/b.png"],
  destacado: false, live: false, upcoming: false, later: false, liga: "Premier", ligaLogo: "https://x/l.png", startMs: 1796479200000,
  deporte: { clave: "futbol", nombre: "Fútbol" }, ref: { channels: [{ url: "https://e/1" }] }, ...o });
const agenda = { date: "2026-12-04", zona_hora: "x", events: [
  ev("1", { live: true, destacado: true }), ev("2", { upcoming: true }), ev("3", { later: true })] };
const loadAgenda = async () => agenda;

const kids = (n) => [].concat(n.children || [], n.body || [], n.items || [], n.bottomNavigationBar || [], n.appBar || [], n.leading || [], n.title || []).filter(Boolean);
const flat = (n, out = []) => { out.push(n); if (n && typeof n === "object") for (const c of kids(n)) flat(c, out); return out; };
const texts = (t) => flat(t).filter((n) => n.type === "Text").map((n) => n.text);
const keys = (t) => flat(t).map((n) => n.key);

beforeEach(() => { kino.lang = "es-CO"; });

test("homeStep loads the agenda into state (live tab, refs stripped)", async () => {
  const r = await homeStep({ state: {} }, { loadAgenda });
  assert.equal(r.state.tab, "live");
  assert.equal(r.state.homeFailed, false);
  assert.equal(r.state.agenda.events.length, 3);
  assert.equal(r.state.agenda.events[0].ref, undefined);
});

test("homeStep failure sets homeFailed", async () => {
  const r = await homeStep({ state: {} }, { loadAgenda: async () => { throw new Error("x"); } });
  assert.equal(r.state.tab, "live");
  assert.equal(r.state.homeFailed, true);
});

test("every view shows the bottom tab bar", () => {
  const nav = flat(home({ state: {} })).find((n) => n.type === "NavigationBar");
  assert.ok(nav && nav.onChanged === TAB);
  assert.deepEqual(nav.items.map((i) => i.key), ["live", "canales"]);
});

test("without data: skeletons and the load timer", () => {
  const t = home({ state: {} });
  assert.equal(t.every.event, HOME_TICK);
  assert.ok(flat(t).some((n) => n.type === "Skeleton"));
});

test("failed: retry banner", () => {
  const t = home({ state: { homeFailed: true } });
  const b = flat(t).find((n) => n.key === "loadFailed");
  assert.equal(b.action.label, "Reintentar");
  assert.equal(b.action.onTap, HOME_RETRY);
});

test("live view: hero, chips, the three sections, playable cards (ES)", async () => {
  const { state } = await homeStep({ state: {} }, { loadAgenda });
  const t = home({ state });
  assert.ok(keys(t).includes("hero"));
  const ts = texts(t);
  assert.ok(ts.includes("AHORA")); // nothing picked yet: Ahora (it has matches) is picked and shown alone
  assert.ok(!ts.includes("PRÓXIMOS") && !ts.includes("AGENDA"));
  assert.ok(ts.includes("A vs B"));
  const chips = flat(t).find((n) => n.type === "Chips");
  assert.deepEqual(chips.options.map((o) => [o.value, o.label, o.labelEn]), [["ahora", "Ahora", "Now"], ["proximos", "Próximos", "Upcoming"], ["agenda", "Agenda", "Schedule"]]);
  assert.equal(chips.value, "ahora");
  assert.equal(flat(t).find((n) => n.key === "badge-1-t").text, "EN VIVO");
  const card = flat(t).find((n) => n.key === "ev-1");
  assert.deepEqual(card.onTap.go.play, { ref: "1", kind: "live", id: "1", title: "A vs B" });
});

test("Próximos picked: its badge is the kick-off Kino counts down", async () => {
  const { state } = await homeStep({ state: {} }, { loadAgenda });
  const t = home({ state: { ...state, filter: "proximos" } });
  assert.equal(flat(t).find((n) => n.type === "Chips").value, "proximos");
  const soon = flat(t).find((n) => n.key === "badge-2-t"); // Kino writes and refreshes "en 26 min" from the kick-off
  assert.deepEqual([soon.time, soon.timeFormat], [1796479200000, "relative"]);
});

test("with nothing live, Próximos is picked by default", async () => {
  const quiet = { ...agenda, events: agenda.events.filter((e) => !e.live) };
  const { state } = await homeStep({ state: {} }, { loadAgenda: async () => quiet });
  const t = home({ state });
  assert.equal(flat(t).find((n) => n.type === "Chips").value, "proximos");
  assert.ok(texts(t).includes("PRÓXIMOS"));
});

test("a chip filter shows only its section", async () => {
  const { state } = await homeStep({ state: {} }, { loadAgenda });
  const ts = texts(home({ state: { ...state, filter: "proximos" } }));
  assert.ok(ts.includes("PRÓXIMOS"));
  assert.ok(!ts.includes("AHORA"));
  assert.ok(!ts.includes("AGENDA"));
});

test("fixed titles are EN when the app language is en", async () => {
  kino.lang = "en-US";
  const { state } = await homeStep({ state: {} }, { loadAgenda });
  const ts = texts(home({ state }));
  assert.ok(ts.includes("NOW"));
  assert.ok(!ts.includes("AHORA"));
  assert.ok(texts(home({ state: { ...state, filter: "agenda" } })).includes("SCHEDULE"));
});

const countries = [{ id: "CO", name: "Colombia", count: 2 }, { id: "AR", name: "Argentina", count: 5 }];
const loadCountries = async () => countries;
const channelsOf = async (cc) => (cc === "CO" ? [{ id: "c1", title: "Win Sports", logo: "/l.png" }, { id: "c2", title: "RCN" }] : []);

test("TAB to canales loads countries + the default country's channels", async () => {
  const r = await navStep({ name: TAB, value: "canales" }, { loadCountries, channelsOf });
  assert.equal(r.state.tab, "canales");
  assert.equal(r.state.country, "CO");
  assert.deepEqual(r.state.countries, countries);
  assert.deepEqual(r.state.channels.map((c) => c.id), ["c1", "c2"]);
  const t = home({ state: r.state });
  const pick = flat(t).find((n) => n.type === "DropdownButton");
  assert.equal(pick.value, "CO");
  assert.equal(pick.onChange, CH_PICK);
  assert.deepEqual(pick.options.map((o) => o.value), ["CO", "AR"]);
  const card = flat(t).find((n) => n.key === "ch-c1");
  assert.deepEqual(card.onTap.go.play, { ref: "ch:c1", kind: "live", id: "c1", title: "Win Sports" });
});

test("CH_PICK a country loads that country's channels", async () => {
  const r = await navStep({ name: CH_PICK, arg: "CO" }, { loadCountries, channelsOf });
  assert.equal(r.state.tab, "canales");
  assert.equal(r.state.country, "CO");
  assert.deepEqual(r.state.channels.map((c) => c.id), ["c1", "c2"]);
});

test("TAB back to live reloads the agenda and clears the filter", async () => {
  const r = await navStep({ name: TAB, value: "live" }, { loadAgenda });
  assert.equal(r.state.tab, "live");
  assert.equal(r.state.filter, null);
  assert.equal(r.state.agenda.events.length, 3);
});

test("FILTER takes the Chips pick as a string or a one-item list; unpicking keeps the section showing", async () => {
  assert.equal((await navStep({ name: FILTER, value: ["agenda"] }, { loadAgenda })).state.filter, "agenda");
  assert.equal((await navStep({ name: FILTER, value: "ahora" }, { loadAgenda })).state.filter, "ahora");
  assert.equal((await navStep({ name: FILTER, value: [] }, { loadAgenda })).state.filter, null);
  // tapping the picked chip again (Kino unpicks it) keeps that section
  assert.equal((await navStep({ name: FILTER, value: [], state: { filter: "agenda" } }, { loadAgenda })).state.filter, "agenda");
});

test("FILTER sets the filter and keeps the agenda", async () => {
  const r = await navStep({ name: FILTER, arg: "proximos" }, { loadAgenda });
  assert.equal(r.state.filter, "proximos");
  assert.equal(r.state.agenda.events.length, 3);
});

test("canales load failure surfaces a banner", async () => {
  const r = await navStep({ name: TAB, value: "canales" }, { loadCountries: async () => { throw new Error("x"); }, channelsOf });
  assert.equal(r.state.chFailed, true);
  const b = flat(home({ state: r.state })).find((n) => n.key === "chFail");
  assert.ok(b && b.action);
});

test("resolveEvent returns a KinoStream: first source on top, the rest as alternatives", async () => {
  const list = [1, 2, 3].map((n) => ({ url: "u" + n, label: "Opción " + n, headers: { Referer: "r" + n } }));
  const s = await resolveEvent("1", { loadAgenda, resolvePlay: async () => list });
  assert.equal(s.url, "u1");
  assert.deepEqual(s.headers, { Referer: "r1" });
  assert.deepEqual(s.alternatives.map((a) => a.url), ["u2", "u3"]);
  assert.equal(s.streams, undefined);
});

test("tapFor: a live event plays; one that hasn't started fires NOTYET with its hour (no player)", () => {
  assert.deepEqual(tapFor(ev("1", { live: true, hour: "20:00" })).go.play.ref, "1"); // live -> go.play
  const t = tapFor(ev("2", { live: false, hour: "21:30" }));
  assert.equal(t.go, undefined);                 // not live -> no go.play, the player never opens
  assert.deepEqual(t, { event: NOTYET, arg: "21:30" });
});

test("notYetToast: an info toast with the kick-off hour, localized", () => {
  kino.lang = "es-CO";
  assert.deepEqual(notYetToast({ arg: "21:30" }).toast, { text: "Empieza a las 21:30", role: "info" });
  kino.lang = "en-US";
  assert.deepEqual(notYetToast({ arg: "21:30" }).toast, { text: "Starts at 21:30", role: "info" });
  assert.equal(notYetToast({ arg: "" }).toast.text, "This match hasn't started yet."); // no hour -> generic line
});
