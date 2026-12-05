import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { home, homeStep, chStep, HOME_TICK, HOME_RETRY } from "../src/home.js";
import { resolveEvent } from "../src/home.js";
import { CH_OPEN, CH_PICK, CH_HOME } from "../src/nav.js";

const ev = (id, o = {}) => ({ id, hour: "20:00", titulo: "A vs B", description: "d", crests: ["https://x/a.png", "https://x/b.png"],
  destacado: false, live: false, upcoming: false, deporte: { clave: "futbol", nombre: "Fútbol" }, ref: { channels: [{ url: "https://e/1" }] }, ...o });
const agenda = { date: "2026-12-04", zona_hora: "x", events: [
  ev("1", { live: true, destacado: true }), ev("2", { upcoming: true, deporte: { clave: "nba", nombre: "Baloncesto NBA" } }), ev("3")] };
const loadAgenda = async () => agenda;

const flat = (n, out = []) => { out.push(n); for (const c of [].concat(n && (n.children || n.body || [])).filter(Boolean)) flat(c, out); return out; };
const texts = (t) => flat(t).filter((n) => n.type === "Text").map((n) => n.text);
const keys = (t) => flat(t).map((n) => n.key);

beforeEach(() => { kino.lang = "es-CO"; });

test("homeStep loads the agenda into state", async () => {
  const r = await homeStep({ state: {} }, { loadAgenda });
  assert.equal(r.state.homeLoad, false);
  assert.equal(r.state.agenda.events.length, 3);
  assert.equal(r.state.agenda.events[0].ref, undefined);
});

test("homeStep failure sets homeFailed", async () => {
  const r = await homeStep({ state: {} }, { loadAgenda: async () => { throw new Error("x"); } });
  assert.deepEqual(r.state, { homeLoad: false, homeFailed: true });
});

test("without data: skeletons and the load timer", () => {
  const t = home({ state: {} });
  assert.equal(t.every.event, HOME_TICK);
  assert.ok(flat(t).some((n) => n.type === "Skeleton"));
});

test("failed: retry banner", () => {
  const t = home({ state: { homeFailed: true } });
  const b = flat(t).find((n) => n.key === "loadFailed"); assert.equal(b.action.label, "Reintentar");
  assert.equal(b.action.onTap, HOME_RETRY);
});

test("view: hero, liveNow, upcoming, sport row, channels entry (ES)", async () => {
  const { state } = await homeStep({ state: {} }, { loadAgenda });
  const t = home({ state });
  assert.ok(keys(t).includes("hero"));
  const ts = texts(t);
  for (const s of ["En vivo ahora", "Próximos", "Fútbol", "Baloncesto NBA", "Canales por país"]) assert.ok(ts.includes(s), s);
  assert.ok(ts.includes("A vs B"));
  const ch = flat(t).find((n) => n.key === "channelsEntry");
  assert.deepEqual(ch.onTap, { event: CH_OPEN });
  const card = flat(t).find((n) => n.key === "card-liveNow-1");
  assert.deepEqual(card.onTap.go.play, { ref: "1", kind: "live", id: "1", title: "A vs B" });
});

test("fixed titles are EN when the app language is en; sport titles pass through", async () => {
  kino.lang = "en-US";
  const { state } = await homeStep({ state: {} }, { loadAgenda });
  const ts = texts(home({ state }));
  for (const s of ["Live now", "Upcoming", "Channels by country", "Fútbol"]) assert.ok(ts.includes(s), s);
  assert.ok(!ts.includes("En vivo ahora"));
});

const countries = [{ id: "CO", name: "Colombia", count: 2 }, { id: "AR", name: "Argentina", count: 5 }];
const loadCountries = async () => countries;
const channelsOf = async (cc) => (cc === "CO" ? [{ id: "c1", title: "Win Sports", logo: "/l.png" }, { id: "c2", title: "RCN" }] : []);

test("chStep CH_OPEN loads the in-plugin countries view", async () => {
  const r = await chStep({ name: CH_OPEN }, { loadCountries, channelsOf });
  assert.equal(r.state.view, "countries");
  assert.deepEqual(r.state.countries, countries);
});

test("chStep CH_PICK loads a country's channels with a ch: play ref", async () => {
  const r = await chStep({ name: CH_PICK, arg: "CO" }, { loadCountries, channelsOf });
  assert.equal(r.state.view, "country");
  assert.deepEqual(r.state.country, { id: "CO", name: "Colombia" });
  assert.deepEqual(r.state.channels.map((c) => c.id), ["c1", "c2"]);
  const tile = flat(home({ state: r.state })).find((n) => n.key === "ch-c1");
  assert.deepEqual(tile.onTap.go.play, { ref: "ch:c1", kind: "live", id: "c1", title: "Win Sports" });
});

test("chStep CH_HOME returns to the agenda", async () => {
  const r = await chStep({ name: CH_HOME }, { loadAgenda });
  assert.equal(r.state.view, null);
  assert.equal(r.state.agenda.events.length, 3);
});

test("chStep surfaces a load failure as a banner", async () => {
  const r = await chStep({ name: CH_OPEN }, { loadCountries: async () => { throw new Error("x"); }, channelsOf });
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
