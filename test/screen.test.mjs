// El lector de pantallas del kit: cada línea que devuelve es algo que el aparato descarta.
import test from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import { mainView } from "../src/ui.js";
import { readGame } from "../src/oleada/live.js";

const g = (gameId, o) => readGame({ gameId, gameState: "pre", gameTime: "2026-12-26 12:30", matchName: "Premier League", score: "0-0",
  team_a: { teamName: "Aston Villa", teamLogo: "https://x/a.png" }, team_b: { teamName: "Leeds" }, channelInfoList: [], ...o });
const espn = [{ channelCode: "e1", channelName: "ESPN" }, { channelCode: "e2", channelName: "ESPN 2" }];
const events = [g("1", { gameState: "in", score: "2-1", channelInfoList: espn }), g("2", { gameState: "in" }), g("3"), g("4", { gameState: "post", score: "1-1" }), g("5", { gameTime: "" })];
const items = [["e1", "ESPN", "https://x/e.png"], ["e2", "ESPN 2", ""]];
const cats = [["78832", "Deportes"], ["79085", "NFL PASS"]];
const full = { events, cats, sport: items, sportCat: cats[0], ch: { cat: "78832", q: "", page: 1, more: true, items } };
const views = { cargando: {}, bloqueo: { blocked: "not_member" }, "bloqueo red": { blocked: "not_available" }, inicio: full, agenda: { ...full, tab: "agenda" }, canales: { ...full, tab: "canales" },
  "sin partidos": { ...full, events: [] }, "partidos fallan": { ...full, events: [], evFailed: true }, "canales fallan": { events, chFailed: true, tab: "canales" },
  "sin resultados": { ...full, tab: "canales", ch: { ...full.ch, q: "zz", page: 0, more: false, items: [] } } };

for (const [name, state] of Object.entries(views)) for (const lang of ["es", "en"]) {
  test(`pantalla "${name}" (${lang}): nada que Kino descarte`, () => {
    const { tree, dropped } = checkScreenTree(mainView({ state }), lang, undefined, { apiVersion: 35 });
    assert.ok(tree);
    assert.deepEqual(dropped, []);
    if (state.blocked) assert.match(JSON.stringify(tree), /"retry"/);
  });
}
