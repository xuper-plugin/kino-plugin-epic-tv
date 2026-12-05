import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { cif1, K } from "./helpers.mjs";
import * as plugin from "../src/plugin.js";
import { apiGet } from "../src/api/epic.js";
import { T, t } from "../src/i18n.js";
import { shell } from "../src/ui/shell.js";

const CRED = "ab-c.d_e.1796421385." + "a".repeat(64);
beforeEach(() => { kino.storage.__clear(); kino.__queue.length = 0; kino.__calls.length = 0; kino.lang = "es"; });

test("capability surface is exported", () => {
  for (const n of ["home", "liveCategories", "liveChannels", "liveSearch", "categories", "browse", "resolve", "screen", "screenEvent"])
    assert.equal(typeof plugin[n], "function", n);
});

test("no stored cred: registers once before the first request, never again", async () => {
  kino.__queue.push({ status: 200, body: CRED }, { status: 200, body: cif1({ a: 1 }, K) }, { status: 200, body: cif1({ a: 2 }, K) });
  const [a, b] = await Promise.all([apiGet("/paises"), apiGet("/paises")]);
  assert.deepEqual([a, b].map((x) => x.a).sort(), [1, 2]);
  const paths = kino.__calls.map((c) => new URL(c.url).pathname);
  assert.deepEqual(paths, ["/registrar", "/paises", "/paises"]);
  assert.match(kino.storage.get("aparato"), /^[0-9a-f]{8}$/);
  kino.__queue.push({ status: 200, body: cif1({ a: 3 }, K) });
  await apiGet("/paises");
  assert.equal(kino.__calls.filter((c) => c.url.endsWith("/registrar")).length, 1);
});

test("i18n: ES and EN key sets match, no empty values", () => {
  assert.deepEqual(Object.keys(T.es).sort(), Object.keys(T.en).sort());
  for (const l of ["es", "en"]) for (const [k, v] of Object.entries(T[l])) assert.ok(v && v.trim(), l + "." + k);
});

test("i18n: chrome flips with kino.lang", () => {
  assert.equal(t("retry"), "Reintentar");
  kino.lang = "en";
  assert.equal(t("retry"), "Retry");
  assert.equal(shell([]).appBar.leading.labelTextEn, "Back");
});
