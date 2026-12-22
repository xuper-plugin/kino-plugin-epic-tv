import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import * as plugin from "../plugin.js";

const ch = (channelCode, channelName) => ({ channelCode, channelName, webPlayable: true, playUrl: `https://cdn.test/${channelCode}.m3u8` });
const channels = { data: { liveColumnList: [{ columnName: "Deportes", liveAddressList: [{ ...ch("a", "ESPN HD"), logoUrl: "https://img.example.com/a.png" }, ch("b", "ESPN 3 HD"), ch("c", "DSports"), ch("d", "DSports Plus"), ch("e", "NBA PASS 03"), ch("f", "★")] }] } };
const ev = (id, ...enlaces) => ({ id, deporte: "Fútbol", liga: "Liga", inicio: new Date(Date.now() + 3600000).toISOString(), local: "A", visitante: "B", matchId: id, enlaces });
const eventos = [ev("e1", { canal: "ESPN 3" }), ev("e2", { nombre: "DSports +" }), ev("e3", { nombre: "NBA Pass 3" }), ev("e4", { nombre: "Canal X" }), ev("e/5", { web: "https://t/1.php?stream=dsportsplus" })];

const scores = { e1: { estado: "live", local: 1, visitante: 0, minuto: "4'" } };
let cookie, expired;
const json = (body, status = 200) => ({ status, json: () => body });
Object.assign(kino, {
  config: { get: () => cookie },
  error: (code, message) => Object.assign(new Error(message), { kinoCode: code }),
  log() {},
  browser: { captureAll: true, capture: async () => { expired = false; return { cookies: { bx_web: "new" } }; } },
  async fetch(url) {
    if (url.endsWith("eventos.json")) return json({ eventos });
    if (url.endsWith("marcadores.json")) return json({ marcadores: scores });
    return expired || !cookie ? json({}, 401) : json(channels);
  },
});
const reset = (c = "bx_web=x") => { cookie = c; expired = false; kino.storage.__clear(); };

test("an event plays its own channel, never a similarly named one", async () => {
  reset();
  for (const [id, code] of [["e1", "b"], ["e2", "d"], ["e3", "e"], ["e/5", "d"]])
    assert.equal((await plugin.resolve("evt:" + encodeURIComponent(id))).url, `https://cdn.test/${code}.m3u8`);
  await assert.rejects(plugin.resolve("evt:e4"), { kinoCode: "unavailable" });
});

test("an expired cookie is renewed when playing an event", async () => {
  reset(); expired = true;
  assert.equal((await plugin.resolve("evt:e1")).url, "https://cdn.test/b.m3u8");
});

const run = async (state, name, value) => ({ ...state, ...((await plugin.screenEvent({ name, value, arg: value, state })) || {}).state });
const clean = async (state, what) => {
  for (const lang of ["es", "en"]) {
    const { tree, dropped } = checkScreenTree(await plugin.screen({ state }), lang, undefined, { apiVersion: 35 });
    assert.ok(tree, what);
    assert.deepEqual(dropped, [], what);
  }
};

test("every view is drawn whole: nothing Kino would drop", async () => {
  reset();
  await clean({}, "loading");
  let s = await run({}, "open");
  await clean(s, "events only");
  s = await run(s, "tick");
  assert.equal(s.sport[0][1], "ESPN HD");
  assert.equal(s.events[0].id, "e1"); // live first
  for (const tab of ["inicio", "agenda", "canales"]) { s = await run(s, "tab", tab); await clean(s, tab); }
  await clean({ ...s, chFailed: true }, "channels failed");
  await clean({ ...s, tab: "agenda", events: [], evFailed: true }, "events failed");
  s = await run(s, "search", "espn");
  assert.deepEqual(s.ch.items.map((c) => c[1]), ["ESPN HD", "ESPN 3 HD"]);
  await clean(s, "search");
  await clean(await run(s, "search", "zzz"), "no results");
});

test("without a cookie: events show, channels ask to verify", async () => {
  reset("");
  const s = await run({}, "open");
  assert.equal(s.events.length, 5);
  assert.equal(s.needsAuth, true);
  for (const tab of ["inicio", "agenda", "canales"]) await clean({ ...s, tab }, tab);
});

test("a match sheet lists its own channel; a finished match leaves the agenda", async () => {
  reset();
  const s = await run(await run({}, "open"), "tick");
  const { sheet } = await plugin.screenEvent({ name: "info", arg: "e2", state: s });
  assert.ok(JSON.stringify(sheet).includes("DSports Plus"));
  const { dropped } = checkScreenTree({ type: "Column", children: sheet.body }, "es", undefined, { apiVersion: 35 });
  assert.deepEqual(dropped, []);
  const saved = eventos[4].inicio;
  eventos[4].inicio = new Date(Date.now() - 4 * 3600000).toISOString();
  assert.equal((await run({}, "open")).events.length, 4);
  eventos[4].inicio = saved;
  scores.e2 = { estado: "finished", local: 91, visitante: 66 };
  const last = (await run({}, "open")).events.at(-1);
  assert.deepEqual([last.id, last.over, last.sl], ["e2", true, "91"]);
  await clean({ ...(await run({}, "open")), tab: "agenda" }, "results");
  delete scores.e2;
});

test("1000 channels and a full agenda stay inside Kino's limits", async () => {
  reset();
  const col = channels.data.liveColumnList[0], few = col.liveAddressList;
  col.liveAddressList = Array.from({ length: 1000 }, (_, i) => ({ ...ch("c" + i, "Canal con nombre largo " + i), logoUrl: "https://img.example.com/" + "x".repeat(80) + i + ".png" }));
  const base = eventos.slice();
  while (eventos.length < 60) eventos.push({ ...ev("x" + eventos.length, ...Array.from({ length: 14 }, (_, i) => ({ canal: "NBA PASS " + i }))), localLogo: "https://img.example.com/a.png" });
  let s = await run(await run({}, "open"), "verificado");
  assert.ok(JSON.stringify(s).length < 65536);
  s = await run(s, "page", "3");
  assert.equal(s.ch.items[0][0], "c180");
  for (const tab of ["inicio", "agenda", "canales"]) await clean({ ...s, tab }, tab + " full");
  col.liveAddressList = few; eventos.length = 0; eventos.push(...base);
});

test("the feeds may change shape: nothing breaks and nothing unknown is hidden", async () => {
  reset();
  const base = eventos.slice(), col = channels.data.liveColumnList;
  const soon = new Date(Date.now() + 7200000).toISOString();
  eventos.length = 0;
  eventos.push(null, "x", {}, { id: 7, deporte: "Pádel", local: "Gran final", inicio: soon }, { local: "A", visitante: "B" }, { id: "n", deporte: null, liga: null, local: "C", visitante: "D", inicio: "mañana", localLogo: 5, enlaces: { a: 1 } },
    { id: "u", deporte: "FÚTBOL AMERICANO", liga: "NFL", local: "E", visitante: "F", inicio: soon, prioridad: "alta", enlaces: [null, { web: "https://t/1.php?a=1&stream=dsportsplus" }] });
  channels.data.liveColumnList = [null, { columnName: "Sports ⚽", liveAddressList: col[0].liveAddressList }, { columnName: "⭐", liveAddressList: [ch("z", null)] }, { liveAddressList: [ch("y", "Y")] }, { columnName: "Vacía" }];
  let s = await run(await run({}, "open"), "verificado");
  assert.deepEqual(s.events.map((e) => e.l), ["Gran final", "E", "A", "C"]);
  assert.equal(s.sportCat[1], "Sports ⚽");
  assert.equal(s.cats.length, 3);
  assert.equal((await plugin.resolve("evt:u")).url, "https://cdn.test/d.m3u8");
  for (const tab of ["inicio", "agenda", "canales"]) await clean({ ...s, tab }, tab + " odd data");
  await clean({ ...s, tab: "agenda", sportPick: "Pádel" }, "new sport");
  s = await run(s, "openCat", s.cats[1][0]);
  assert.equal(s.ch.items[0][0], "z");
  await clean(s, "odd category");
  eventos.length = 0; eventos.push(...base); channels.data.liveColumnList = col;
});
