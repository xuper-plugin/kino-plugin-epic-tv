import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { liveCategories, liveChannels, liveSearch, categories, browse, resolveChannel, chRef } from "../src/live.js";
import * as plugin from "../src/plugin.js";
import { home } from "../src/home.js";
import { cif1, K } from "./helpers.mjs";

const raw = readFileSync(new URL("./fixtures/canales.json", import.meta.url), "utf8");
const fx = JSON.parse(raw);

beforeEach(() => {
  kino.storage.__clear(); kino.__queue.length = 0; kino.__calls.length = 0;
  kino.storage.set("cred", "a.b.1." + "0".repeat(64));
  kino.storage.set("aparato", "deadbeef");
  kino.__queue.push({ body: raw });
});

test("liveCategories: countries as KinoLiveCategory, pais_ip first", async () => {
  const cats = await liveCategories();
  assert.equal(cats.length, Object.keys(fx.conteo_pais).length);
  assert.deepEqual(cats[0], { id: fx.pais_ip, title: "Colombia", country: fx.pais_ip });
});

test("liveChannels CO: KinoLiveChannel with host-prefixed logo and a playable ref", async () => {
  const items = await liveChannels({ categoryId: "CO", cursor: null });
  assert.equal(items.length, fx.conteo_pais.CO);
  const first = items[0];
  assert.ok(first.id && first.title);
  assert.equal(first.categoryId, "CO");
  assert.equal(first.ref, chRef(first.id));
  assert.ok(items.some((c) => c.logo && c.logo.startsWith("https://playlatam.site")));
});

test("liveSearch filters by name", async () => {
  const hits = await liveSearch({ query: "win sports" });
  assert.ok(hits.length > 0);
  for (const h of hits) assert.match(h.title.toLowerCase(), /win sports/);
});

test("channel -> resolve -> KinoStream with alternatives", async () => {
  const [c] = await liveChannels({ categoryId: "CO", cursor: null });
  const list = [{ url: "u1", label: "Opción 1", headers: { Referer: "r" } }, { url: "u2", label: "Opción 2" }];
  const s = await resolveChannel(c.id, { resolvePlay: async (opts) => { assert.ok(opts.length >= 1); return list; } });
  assert.equal(s.url, "u1");
  assert.equal(s.alternatives.length, 1);
  assert.equal(s.alternatives[0].url, "u2");
  await assert.rejects(resolveChannel("nope", { resolvePlay: async () => list }), /not found/);
  await assert.rejects(resolveChannel(c.id, { resolvePlay: async () => [] }), /No playable/);
});

test("categories tiles + browse drill into a country's live items", async () => {
  const tiles = await categories(null);
  assert.equal(tiles[0].ref, fx.pais_ip);
  assert.ok(tiles[0].title.length <= 40 && tiles.length <= 24);
  const page = await browse("CO", null);
  assert.equal(page.items.length, fx.conteo_pais.CO);
  assert.equal(page.items[0].kind, "live");
  assert.equal(page.items[0].ref, chRef(page.items[0].id));
});

test("plugin exports the capability and the home entry opens the in-plugin channels section", () => {
  for (const k of ["liveCategories", "liveChannels", "liveSearch", "categories", "browse", "resolve"]) assert.equal(typeof plugin[k], "function");
  assert.equal(plugin.guide, undefined);
  const t = JSON.stringify(home({ state: { homeFailed: true } }));
  assert.ok(t.includes("\"NavigationBar\"") && t.includes("\"canales\"") && t.includes("\"onChanged\":\"tab\""));
  assert.ok(JSON.parse(readFileSync(new URL("../kino-plugin.json", import.meta.url), "utf8")).capabilities.includes("browse"));
});

test("plugin.resolve dispatches 'ch:<id>' to the channel path and a bare id to the event path", async () => {
  const [c] = await liveChannels({ categoryId: "CO", cursor: null });
  kino.__queue.length = 0; kino.__calls.length = 0;
  kino.__queue.push({ body: raw }); // channel list
  // /resolve is CIF1-encrypted (octet-stream), not plain JSON — queue encrypted bodies.
  for (let i = 0; i < 10; i++) kino.__queue.push({ body: Buffer.from(cif1({ stream: "s" + i + ".m3u8", ref: "http://r/" }, K)) });
  const s = await plugin.resolve(chRef(c.id));
  assert.ok(s.url.endsWith(".m3u8"));
  assert.ok(Array.isArray(s.alternatives));
  assert.ok(kino.__calls.some((x) => x.url.includes("/resolve?url=")));
  kino.__queue.length = 0;
  await assert.rejects(plugin.resolve("123456"), (e) => !/channel not found|No playable/.test(e.message));
});
