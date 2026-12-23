import test from "node:test";
import assert from "node:assert/strict";

const P = await import("../plugin.js");
const { readGame } = await import("../src/oleada/live.js");

const store = new Map();
globalThis.kino = {
  lang: "es", log: () => {},
  storage: { get: (k) => store.get(k) ?? null, set: (k, v) => void store.set(k, v), remove: (k) => void store.delete(k) },
  error: (code, d) => Object.assign(new Error(code + ": " + d), { code }),
};

const game = { gameId: "1", gameName: "A vs B", gameState: "in", gameTime: "2026-12-26 12:30", matchName: "Liga", score: "2-1",
  team_a: { teamName: "A", teamLogo: "http://x/a.png" }, team_b: { teamName: "B" }, channelInfoList: [{ channelCode: "espn1", channelName: "ESPN" }] };

test("readGame: marcador, hora UTC, canales y escudos https", () => {
  const e = readGame(game);
  assert.deepEqual([e.live, e.sl, e.sv, e.t, e.ll], [true, "2", "1", Date.UTC(2026, 11, 26, 12, 30), "https://x/a.png"]);
  assert.deepEqual(e.ch, [["espn1", "ESPN", ""]]);
  assert.equal(readGame({ ...game, gameState: "pre", channelInfoList: [] }).sl, undefined);
  assert.equal(readGame({}), null);
});

test("sin constantes: no hay categorías y resolve pide abrir el plugin", async () => {
  assert.deepEqual(await P.liveCategories(), []);
  await assert.rejects(P.resolve("live:espn1"), { code: "auth_required" });
});

test("pantalla: carga, partido en vivo se reproduce, bloqueo del vault", async () => {
  const s = JSON.stringify(await P.screen({ state: {} }));
  assert.match(s, /Skeleton/);
  const home = JSON.stringify(await P.screen({ state: { events: [readGame(game)], cats: [], chFailed: false } }));
  assert.match(home, /"ref":"live:espn1"/);
  assert.match(JSON.stringify(await P.screen({ state: { blocked: "not_member" } })), /Telegram/);
  const info = await P.screenEvent({ name: "info", arg: "1", state: { events: [readGame(game)] } });
  assert.equal(info.sheet.title, "A vs B");
});

test("pantalla: agenda y canales dibujan", async () => {
  const events = [readGame(game), readGame({ ...game, gameId: "2", gameState: "pre", channelInfoList: [] })];
  const ch = { cat: "78832", q: "", page: 0, more: true, items: [["espn1", "ESPN", ""]] };
  const base = { events, cats: [["78832", "Deportes"]], sport: ch.items, sportCat: ["78832", "Deportes"], ch };
  for (const tab of ["inicio", "agenda", "canales"]) assert.doesNotMatch(JSON.stringify(await P.screen({ state: { ...base, tab } })), /Skeleton/);
  assert.match(JSON.stringify(await P.screen({ state: { ...base, tab: "canales" } })), /pgNext/);
});

test("deporte según la URL de ESPN", () => {
  assert.equal(readGame({ ...game, gameUrl: "https://www.espn.com/nba/game/_/gameId/1" }).dep, "Baloncesto");
  assert.equal(readGame({ ...game, gameUrl: "https://www.espn.com/soccer/match/_/gameId/1" }).dep, "Fútbol");
});

test("tick antes de activar no dibuja un error", async () => {
  assert.deepEqual(await P.screenEvent({ name: "tick", state: {} }), {});
});
