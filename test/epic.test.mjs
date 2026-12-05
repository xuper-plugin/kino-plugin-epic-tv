import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { cif1, K } from "./helpers.mjs";
import { aparato, register, apiGet, FALLBACKS } from "../src/api/epic.js";

const CRED = "ab-c.d_e.1796421385." + "a".repeat(64);
const ok = (body) => ({ status: 200, body });
const q = (...r) => kino.__queue.push(...r);

beforeEach(() => {
  kino.storage.__clear(); kino.__queue.length = 0; kino.__calls.length = 0; kino.fetchConnectTo = true;
});

test("register parses plain text, CIF1 and {cred}; stores it", async () => {
  q(ok("cred=" + CRED)); assert.equal(await register(), CRED);
  assert.equal(kino.storage.get("cred"), CRED);
  q(ok(cif1({ cred: CRED }, K))); assert.equal(await register(), CRED);
  q(ok(JSON.stringify({ cred: CRED }))); assert.equal(await register(), CRED);
  const h = kino.__calls[0].options.headers;
  assert.equal(h["X-Llave"], "marker:epicHeader");
  assert.equal(h["X-App-Version"], "186");
  assert.match(h["X-Aparato"], /^[0-9a-f]{8}$/);
});

test("register rejects a body without a cred", async () => {
  q(ok("nothing here")); await assert.rejects(register(), /cred/i);
});

test("apiGet re-registers once on auth failure and retries", async () => {
  kino.storage.set("cred", "stale");
  q({ status: 401, body: "no" }, ok(CRED), ok(cif1({ x: 1 }, K)));
  assert.deepEqual(await apiGet("/paises"), { x: 1 });
  const urls = kino.__calls.map((c) => c.url.replace("https://playlatam.site", ""));
  assert.deepEqual(urls, ["/paises", "/registrar", "/paises"]);
  assert.equal(kino.__calls[2].options.headers["X-Cred"], CRED);
});

test("apiGet throws if the retry also fails", async () => {
  kino.storage.set("cred", "stale");
  q({ status: 401 }, ok(CRED), { status: 401 });
  await assert.rejects(apiGet("/paises"));
  assert.equal(kino.__calls.filter((c) => c.url.includes("/registrar")).length, 1);
});

test("/resolve is plain JSON", async () => {
  kino.storage.set("cred", CRED);
  q(ok(JSON.stringify({ stream: "u" })));
  assert.deepEqual(await apiGet("/resolve?url=x"), { stream: "u" });
});

test("host fallback: workers.dev then IPv4 with connectTo", async () => {
  kino.storage.set("cred", CRED);
  q(new Error("down"), new Error("down"), ok(cif1({ y: 2 }, K)));
  assert.deepEqual(await apiGet("/paises"), { y: 2 });
  const [a, b, c] = kino.__calls;
  assert.equal(a.url, FALLBACKS[0] + "/paises");
  assert.equal(b.url, FALLBACKS[1] + "/paises");
  assert.equal(c.url, "https://playlatam.site/paises");
  assert.equal(c.options.connectTo, "85.121.177.8");
  assert.equal(a.options.connectTo, undefined);
});

test("no connectTo fallbacks when unsupported", async () => {
  kino.fetchConnectTo = undefined; kino.storage.set("cred", CRED);
  q(new Error("d"), new Error("d"));
  await assert.rejects(apiGet("/paises"));
  assert.equal(kino.__calls.length, 2);
});

test("aparato is stable", async () => {
  const a = await aparato();
  assert.match(a, /^[0-9a-f]{8}$/);
  assert.equal(await aparato(), a);
});

test("a 5xx moves on to the next host; a host that works answers", async () => {
  kino.storage.set("cred", CRED);
  q({ status: 502, body: "bad gateway" }, ok(cif1({ y: 2 }, K)));
  assert.deepEqual(await apiGet("/menu"), { y: 2 });
  assert.match(kino.__calls[1].url, /^https:\/\/api\.entrada-sur\.workers\.dev\/menu/);
});

test("429 does not move on: the limit is per IP, every host would refuse too", async () => {
  kino.storage.set("cred", CRED);
  q({ status: 429, body: "slow down" });
  await assert.rejects(apiGet("/menu"), /HTTP 429/);
  assert.equal(kino.__calls.length, 1);
});

test("HTTP 500 on every host throws once each, without clearing cred or re-registering", async () => {
  kino.storage.set("cred", CRED);
  for (let i = 0; i < FALLBACKS.length; i++) q({ status: 500, body: "boom" });
  await assert.rejects(apiGet("/paises"), /HTTP 500/);
  assert.equal(kino.__calls.length, FALLBACKS.length);
  assert.equal(kino.__calls.filter((c) => c.url.includes("/registrar")).length, 0);
  assert.equal(kino.storage.get("cred"), CRED);
});

test("parallel cold-start apiGets register exactly once", async () => {
  q(ok(CRED), ok(JSON.stringify({ a: 1 })), ok(JSON.stringify({ a: 1 })));
  const r = await Promise.all([apiGet("/paises"), apiGet("/canales")]);
  assert.deepEqual(r, [{ a: 1 }, { a: 1 }]);
  assert.equal(kino.__calls.filter((c) => c.url.includes("/registrar")).length, 1);
});
