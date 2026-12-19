// The Telegram welcome and floating button (src/telegram.js, golden copy in _standard/src/std) behind the owner's switch.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree, checkScreenAnswer } from "../sdk/screen.mjs";
import { screen, screenEvent } from "../src/plugin.js";
import manifest from "../kino-plugin.json" with { type: "json" };

const TG = "https://t.me/Kinoapptv";
const ON = { enabled: true, welcome: true, button: true, welcomeVersion: 1, url: TG,
  imageTv: "https://raw.githubusercontent.com/xuper-plugin/kino-assets/main/telegram/welcome-tv.jpg",
  imagePhone: "https://raw.githubusercontent.com/xuper-plugin/kino-assets/main/telegram/welcome-phone.jpg", exclude: [] };
const main = { name: "main", params: {} };
const nodes = (t, out = []) => {
  if (Array.isArray(t)) { for (const x of t) nodes(x, out); return out; }
  if (!t || typeof t !== "object") return out;
  if (typeof t.type === "string") out.push(t);
  for (const v of Object.values(t)) if (v && typeof v === "object") nodes(v, out);
  return out;
};
const serve = (telegram) => { kino.fetch = async (url) => {
  if (!telegram) return { ok: false, status: 503, text: () => "no" };
  return { ok: true, status: 200, text: () => JSON.stringify({ telegram }) }; }; };
const open = (device = "phone", route = main) => screenEvent({ name: "open", state: {}, route, device });
const draw = (state, device = "phone") => screen({ state, device, route: main });
const clean = (t, device) => checkScreenTree(JSON.parse(JSON.stringify(t)), "es", undefined, { apiVersion: manifest.apiVersion }).dropped;

beforeEach(() => { kino.storage.__clear(); kino.lang = "es-CO"; });

const TITLE = "Vas a salir al grupo de Telegram oficial de Kino";
const seen = () => JSON.parse(kino.storage.get("tgSeen") || "null");

test("switch on: the home IS the welcome until Continuar, then the home with the FAB", async () => {
  serve(ON);
  const a = await open();
  assert.equal(a.ui, undefined, "no pop-up");
  assert.equal(a.state.tg.welcome, true);
  assert.equal(seen(), null, "not marked at open");
  const w = await draw(a.state);
  assert.equal(w.body.key, "tgWelcome");
  assert.ok(!w.floatingActionButton);
  assert.deepEqual(clean(w), []);
  const j = await screenEvent({ name: "tgJoin", arg: "close", state: a.state });
  assert.equal(j.state.tg.welcome, false);
  assert.equal(seen().v, 1);
  const home = await draw(j.state);
  assert.equal(home.floatingActionButton.key, "tgFab");
  assert.deepEqual(home.floatingActionButton.onPressed, { go: { url: { href: TG, title: TITLE } } });
  assert.deepEqual(clean(home), []);
  assert.equal((await open()).state.tg.welcome, false, "never again");
});

test("join opens the group with Kino's sheet text and marks seen", async () => {
  serve(ON);
  const a = await open();
  const j = await screenEvent({ name: "tgJoin", arg: "join", state: a.state });
  assert.deepEqual(j.go, { url: { href: TG, title: TITLE } });
  assert.equal(j.state.tg.welcome, false);
  assert.equal(seen().v, 1);
  assert.deepEqual(checkScreenAnswer(JSON.parse(JSON.stringify(j)), "es", {}).dropped, []);
});

test("TV: 16:9 picture, Continuar focused, nothing dropped", async () => {
  serve(ON);
  const a = await open("tv");
  const w = await draw(a.state, "tv");
  assert.equal(w.body.key, "tgWelcome");
  assert.equal(nodes(w).find((n) => n.key === "tgWelcomeImage").aspect, "16:9");
  assert.equal(nodes(w).find((n) => n.key === "tgClose").autofocus, true);
  assert.deepEqual(clean(w), []);
});

test("switch off, config unreadable, or a title from outside: no welcome", async () => {
  for (const telegram of [{ ...ON, enabled: false }, null]) {
    kino.storage.__clear(); serve(telegram);
    const a = await open();
    assert.ok(!a.state.tg);
    assert.ok(!nodes(await draw(a.state)).some((n) => n.type === "FloatingActionButton" || n.key === "tgWelcome"));
  }
  kino.storage.__clear(); serve(ON);
  assert.equal((await open("phone", { name: "main", params: {}, args: { id: "1" } })).state.tg.welcome, false);
});

test("before the open answer the first frame has nothing", async () => {
  assert.ok(!nodes(await draw({})).some((n) => n.type === "FloatingActionButton" || n.key === "tgWelcome"));
});
