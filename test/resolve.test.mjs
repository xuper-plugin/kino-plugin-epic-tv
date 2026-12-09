import { test } from "node:test";
import assert from "node:assert/strict";
import { options, resolvePlay, toStream, clearkeyOf, UA_WEB } from "../src/resolve.js";

test("options: event = channels then cocinas, de-duplicated", () => {
  const ev = {
    channels: [{ name: "A", url: "e1" }, { name: "B", url: "e2" }],
    cocinas: [{ fuente: "f", canales: [{ name: "C", url: "e2", marca: "m" }, { name: "D", url: "e3", marca: "m" }] }],
  };
  const o = options(ev);
  assert.deepEqual(o.map((x) => [x.n, x.label, x.embed]), [[1, "Opción 1", "e1"], [2, "Opción 2", "e2"], [3, "Opción 3", "e3"]]);
  assert.equal(o[2].meta.marca, "m");
});

test("options: channel = url then respaldos; empty -> []", () => {
  const o = options({ url: "c1", respaldos: [{ fuente: "x", url: "c2" }, { url: "c1" }, {}] });
  assert.deepEqual(o.map((x) => x.embed), ["c1", "c2"]);
  assert.equal(o[1].meta.fuente, "x");
  assert.deepEqual(options(null), []);
});

const three = ["e1", "e2", "e3"].map((embed, i) => ({ n: i + 1, label: "Opción " + (i + 1), embed }));

test("resolvePlay skips failures, returns the first that resolves with headers", async () => {
  const seen = [];
  const fake = async (e) => {
    seen.push(e);
    if (e === "e1") throw new Error("boom");
    return { stream: e + ".m3u8", ref: "http://r/" + e };
  };
  const s = await resolvePlay(three, fake);
  assert.deepEqual(s, [
    { url: "e2.m3u8", label: "Opción 2", headers: { Referer: "http://r/e2", "User-Agent": UA_WEB } },
  ]);
  assert.deepEqual(seen, ["e1", "e2"]); // stops once it has a stream; never tries e3
});

test("resolvePlay aborts on 429 instead of hammering the rest", async () => {
  const seen = [];
  const fake = async (e) => { seen.push(e); throw new Error("Epic /resolve: HTTP 429"); };
  await assert.rejects(resolvePlay(three, fake), /429/);
  assert.deepEqual(seen, ["e1"]); // one 429 stops the loop
});

test("resolvePlay stops on a 5xx: Epic is down on every host, other sources would fail too", async () => {
  const seen = [];
  const fake = async (e) => { seen.push(e); throw new Error("Epic /resolve?url=x: HTTP 502"); };
  await assert.rejects(resolvePlay(three, fake), /502/);
  assert.deepEqual(seen, ["e1"]);
});

test("resolvePlay throws when none resolve", async () => {
  await assert.rejects(resolvePlay(three, async () => ({})), /No/);
});

test("resolvePlay omits Referer when the source has no ref, keeps User-Agent", async () => {
  const [s] = await resolvePlay(three, async (e) => ({ stream: e + ".m3u8" }));
  assert.deepEqual(s.headers, { "User-Agent": UA_WEB });
  assert.equal("Referer" in s.headers, false);
});

const KID = "763ce1ebcaf23502c8cf357c6ef423e1";
const KEY = "ac284e2f1b0945c6d7e8f90123456789";

test("clearkeyOf: 32-hex key_id+key -> clearkey block, lower-cased; anything else -> null", () => {
  assert.deepEqual(clearkeyOf({ key_id: KID.toUpperCase(), key: KEY }), { type: "clearkey", keys: { [KID]: KEY } });
  assert.equal(clearkeyOf({ key_id: "", key: "" }), null);
  assert.equal(clearkeyOf({ key_id: KID, key: "short" }), null);
  assert.equal(clearkeyOf({}), null);
  assert.equal(clearkeyOf(null), null);
});

test("resolvePlay attaches clearkey DRM when Epic returns key_id/key (dash); plain HLS gets no drm", async () => {
  const [drmS] = await resolvePlay([{ n: 1, label: "O1", embed: "x" }],
    async () => ({ stream: "https://cdn/enc/variant.mpd", ref: "http://r/", tipo: "dash", key_id: KID, key: KEY }));
  assert.deepEqual(drmS.drm, { type: "clearkey", keys: { [KID]: KEY } });
  const [plain] = await resolvePlay([{ n: 1, label: "O1", embed: "x" }],
    async () => ({ stream: "https://cdn/live.m3u8", ref: "http://r/", key_id: "", key: "" }));
  assert.equal("drm" in plain, false);
});

test("toStream carries drm from the first source onto the KinoStream", () => {
  const drm = { type: "clearkey", keys: { [KID]: KEY } };
  const s = toStream([{ url: "a.mpd", headers: {}, label: "O1", drm }, { url: "b.m3u8", headers: {}, label: "O2" }]);
  assert.deepEqual(s.drm, drm);
  assert.equal("drm" in s.alternatives[0], false);
});

test("Epic-hosted streams carry the API auth (X-Cred/X-Aparato); external ones carry Referer", async () => {
  kino.storage.set("cred", "a.b.1." + "0".repeat(64));
  kino.storage.set("aparato", "abc12345");
  const [epic] = await resolvePlay([{ n: 1, label: "O1", embed: "x" }], async () => ({ stream: "https://playlatam.site/perelman/espn2.m3u8", ref: "" }));
  assert.equal(epic.headers["X-Cred"], "a.b.1." + "0".repeat(64));
  assert.equal(epic.headers["X-Aparato"], "abc12345");
  assert.equal("Referer" in epic.headers, false);
  const [ext] = await resolvePlay([{ n: 1, label: "O1", embed: "x" }], async () => ({ stream: "https://cdn.ext/live.m3u8", ref: "http://r/" }));
  assert.equal(ext.headers.Referer, "http://r/");
  assert.equal("X-Cred" in ext.headers, false);
});
