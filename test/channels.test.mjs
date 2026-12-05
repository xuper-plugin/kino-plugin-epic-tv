import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { categories, channelsOf, searchChannels } from "../src/data/channels.js";

const raw = readFileSync(new URL("./fixtures/canales.json", import.meta.url), "utf8");
const fx = JSON.parse(raw);

beforeEach(() => {
  kino.storage.__clear(); kino.__queue.length = 0; kino.__calls.length = 0;
  kino.storage.set("cred", "a.b.1." + "0".repeat(64));
  kino.storage.set("aparato", "deadbeef");
  kino.__queue.push({ body: raw });
});

test("categories: one per conteo_pais country, counts match, pais_ip first", async () => {
  const cats = await categories();
  assert.equal(cats.length, Object.keys(fx.conteo_pais).length);
  assert.equal(cats[0].id, fx.pais_ip);
  assert.equal(cats[0].name, "Colombia");
  for (const c of cats) assert.equal(c.count, fx.conteo_pais[c.id]);
  assert.deepEqual(cats.slice(1).map((c) => c.count), cats.slice(1).map((c) => c.count).sort((a, b) => b - a));
});

test("channelsOf: only that country, sorted by orden, host-prefixed logos, ref", async () => {
  const items = await channelsOf("CO");
  const expected = fx.canales.filter((c) => c.pais === "CO").sort((a, b) => a.orden - b.orden);
  assert.ok(expected.length > 0);
  assert.deepEqual(items.map((i) => i.id), expected.map((c) => c.id));
  for (const [i, it] of items.entries()) {
    assert.equal(it.title, expected[i].name);
    assert.equal(it.ref.url, expected[i].url);
    if (expected[i].logo) assert.equal(it.logo, "https://playlatam.site" + expected[i].logo);
  }
});

test("searchChannels: case-insensitive name match, excludes others; /canales fetched once", async () => {
  const hits = await searchChannels("WIN sports");
  assert.ok(hits.length > 0);
  for (const h of hits) assert.match(h.title.toLowerCase(), /win sports/);
  assert.equal((await searchChannels("zzzz-no-such")).length, 0);
  assert.equal(kino.__calls.length, 1);
});
