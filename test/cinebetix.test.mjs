import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import * as plugin from "../plugin.js";

const ch = (channelCode, channelName) => ({ channelCode, channelName, webPlayable: true, playUrl: `https://cdn.test/${channelCode}.m3u8` });
const channels = { data: { liveColumnList: [{ columnName: "Deportes", liveAddressList: [{ ...ch("a", "ESPN HD"), logoUrl: "https://img.example.com/a.png" }, ch("b", "ESPN 3 HD"), ch("c", "DSports"), ch("d", "DSports Plus"), ch("e", "NBA PASS 03"), ch("f", "★")] }] } };
const ev = (id, ...enlaces) => ({ id, deporte: "Fútbol", liga: "Liga", inicio: "2026-12-22T19:00:00-05:00", local: "A", visitante: "B", matchId: id, enlaces });
const eventos = [ev("e1", { canal: "ESPN 3" }), ev("e2", { nombre: "DSports +" }), ev("e3", { nombre: "NBA Pass 3" }), ev("e4", { nombre: "Canal X" }), ev("e/5", { web: "https://t/1.php?stream=dsportsplus" })];

let cookie, expired;
const json = (body, status = 200) => ({ status, json: () => body });
Object.assign(kino, {
  config: { get: () => cookie },
  error: (code, message) => Object.assign(new Error(message), { kinoCode: code }),
  log() {},
  browser: { captureAll: true, capture: async () => { expired = false; return { cookies: { bx_web: "new" } }; } },
  async fetch(url) {
    if (url.endsWith("eventos.json")) return json({ eventos });
    if (url.endsWith("marcadores.json")) return json({ marcadores: { e1: { estado: "live", local: 1, visitante: 0 } } });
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

for (const [name, c] of [["verified", "bx_web=x"], ["without cookie", ""]]) {
  test(`screen ${name}: events show and Kino drops nothing`, async () => {
    reset(c);
    const { state } = await plugin.screenEvent({ name: "open", state: {} });
    assert.equal(state.events.length, 5);
    assert.equal(state.needsAuth, !c);
    for (const st of [{}, state, { events: state.events, error: true }]) {
      const { tree, dropped } = checkScreenTree(await plugin.screen({ state: st }), "es", undefined, { apiVersion: 35 });
      assert.ok(tree);
      assert.deepEqual(dropped, []);
    }
  });
}
