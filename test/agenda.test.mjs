import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadAgenda, heroEvent, rows, hostUrl, __resetCache } from "../src/data/agenda.js";

const fixture = JSON.parse(readFileSync(new URL("./fixtures/menu.json", import.meta.url), "utf8"));
const NOW = 1796447136 * 1000; // fixture capture time; ms
const S = NOW / 1000;

// The real capture has no visible event (all ended/oculto/sin_link), so derive a menu: keep the
// captured events (all must be dropped) and add visible variants with t_* around NOW.
const mk = (i, hour, t) => ({
  ...fixture.events[i], id: "vis" + hour + i, hour, oculto: false, ended: false, senal: "ok", destacado: false,
  t_proximo: S + t[0], t_ahora: S + t[1], t_jugado: S + t[2],
});
const LIVE = [-3000, -1200, 7800], SOON = [-100, 1700, 10700], LATER = [3000, 4800, 13800], PAST = [-12000, -10200, -1200];
const visible = [
  mk(0, "20:00", LIVE), mk(30, "19:00", LIVE), mk(1, "21:30", SOON), mk(31, "21:00", SOON),
  mk(2, "23:00", LATER), mk(3, "10:00", PAST),
];
visible[0].destacado = true;
const raw = [...fixture.events, ...visible];
const menuJson = { ...fixture, events: raw };

// Real apiGet path with a queued plain-JSON /menu response; kino.__calls counts fetches.
function queueMenu(n = 1) {
  for (let i = 0; i < n; i++) kino.__queue.push({ body: JSON.stringify(menuJson) });
}
beforeEach(() => {
  __resetCache();
  kino.storage.__clear(); kino.__queue.length = 0; kino.__calls.length = 0;
  kino.storage.set("cred", "a.b.1." + "0".repeat(64));
  kino.storage.set("aparato", "deadbeef");
});

test("hidden/ended/sin_link events are excluded from every row", async () => {
  queueMenu();
  const a = await loadAgenda(NOW);
  const bad = new Set(raw.filter((e) => e.oculto || e.ended || e.senal === "sin_link").map((e) => e.id));
  assert.ok(bad.size > 0);
  const all = rows(a).flatMap((r) => r.items);
  assert.ok(all.length > 0);
  for (const it of all) assert.ok(!bad.has(it.id), it.id);
});

test("liveNow holds only live; upcoming only upcoming, sorted by hour", async () => {
  queueMenu();
  const rs = rows(await loadAgenda(NOW));
  const byId = new Map(raw.map((e) => [e.id, e]));
  const live = rs.find((r) => r.kind === "liveNow");
  const up = rs.find((r) => r.kind === "upcoming");
  assert.equal(rs[0], live); assert.equal(rs[1], up);
  for (const it of live.items) assert.ok(byId.get(it.id).t_ahora <= S && S < byId.get(it.id).t_jugado);
  for (const it of up.items) { const e = byId.get(it.id); assert.ok(e.t_proximo <= S && S < e.t_ahora); }
  assert.deepEqual(live.items.map((i) => i.id).sort(), visible.slice(0, 2).map((e) => e.id).sort());
  assert.deepEqual(up.items.map((i) => i.hour), ["21:00", "21:30"]);
  const hours = up.items.map((i) => i.hour);
  assert.deepEqual(hours, [...hours].sort());
});

test("sport rows are titled by deporte.nombre", async () => {
  queueMenu();
  const rs = rows(await loadAgenda(NOW)).filter((r) => r.kind === "sport");
  assert.ok(rs.length > 0);
  const names = new Map(raw.map((e) => [e.deporte.clave, e.deporte.nombre]));
  for (const r of rs) assert.equal(r.title, names.get(r.key));
});

test("relative dibujo is host-prefixed, absolute escudo untouched", async () => {
  assert.equal(hostUrl("/logos/x.png"), "https://playlatam.site/logos/x.png");
  assert.equal(hostUrl("https://a.b/c.png"), "https://a.b/c.png");
  queueMenu();
  const a = await loadAgenda(NOW);
  const withShield = visible.find((e) => e.escudo_local);
  const crests = rows(a).flatMap((r) => r.items).find((i) => i.id === withShield.id).crests;
  assert.ok(crests.includes(withShield.escudo_local));
  const all = rows(a).flatMap((r) => r.items).flatMap((i) => i.crests);
  assert.ok(all.every((u) => /^https?:\/\//.test(u)));
  assert.ok(all.some((u) => u.startsWith("https://playlatam.site/")));
});

test("heroEvent is a visible destacado event, live preferred", async () => {
  queueMenu();
  const h = heroEvent(await loadAgenda(NOW));
  assert.ok(h && h.destacado && !h.ended && !h.oculto);
  assert.equal(h.id, visible[0].id); assert.ok(h.live);
});

test("cache: no refetch within 5 min, refetch after", async () => {
  queueMenu(2);
  await loadAgenda(NOW);
  assert.equal(kino.__calls.length, 1);
  await loadAgenda(NOW + 299999);
  assert.equal(kino.__calls.length, 1);
  await loadAgenda(NOW + 300000);
  assert.equal(kino.__calls.length, 2);
});
