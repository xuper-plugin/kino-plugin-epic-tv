import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { categories, channelsOf, searchChannels, __resetCache } from "../src/data/channels.js";

const raw = readFileSync(new URL("./fixtures/canales.json", import.meta.url), "utf8");
const fx = JSON.parse(raw);

beforeEach(() => {
  __resetCache();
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
  assert.deepEqual(cats.map((c) => c.id).sort(), Object.keys(fx.conteo_pais).sort());
  assert.deepEqual(cats.slice(1).map((c) => c.count), cats.slice(1).map((c) => c.count).sort((a, b) => b - a));
});

test("channelsOf: puestos membership, sorted by per-country order, host-prefixed logos, ref", async () => {
  const items = await channelsOf("CO");
  const expected = fx.canales.filter((c) => c.puestos && "CO" in c.puestos).sort((a, b) => a.puestos.CO - b.puestos.CO);
  assert.equal(expected.length, 18);
  assert.deepEqual(items.map((i) => i.id), expected.map((c) => c.id));
  for (const [i, it] of items.entries()) {
    assert.equal(it.title, expected[i].name);
    assert.equal(it.ref.url, expected[i].url);
    if (expected[i].logo) assert.equal(it.logo, "https://playlatam.site" + expected[i].logo);
  }
});

test("category count equals channelsOf length (CO/AR/MX match conteo_pais)", async () => {
  const cats = await categories();
  for (const cc of ["CO", "AR", "MX"]) {
    const n = (await channelsOf(cc)).length;
    assert.equal(cats.find((c) => c.id === cc).count, n);
    assert.equal(n, fx.conteo_pais[cc]);
  }
  for (const c of cats) assert.equal((await channelsOf(c.id)).length, c.count);
});

test("names come from the code map (US) and its list is non-empty", async () => {
  const us = (await categories()).find((c) => c.id === "US");
  assert.equal(us.name, "Estados Unidos");
  assert.ok((await channelsOf("US")).length > 0);
});

test("searchChannels: case-insensitive name match, excludes others; /canales fetched once", async () => {
  const hits = await searchChannels("WIN sports");
  assert.ok(hits.length > 0);
  for (const h of hits) assert.match(h.title.toLowerCase(), /win sports/);
  assert.equal((await searchChannels("zzzz-no-such")).length, 0);
  assert.equal(kino.__calls.length, 1);
});
