import test from "node:test";
import assert from "node:assert/strict";
import { cif1, K } from "./helpers.mjs";
import { decryptCif1 } from "../src/api/cif1.js";

const obj = { a: 1, list: [1, 2], big: "x".repeat(200) };

test("gzip body round-trips", async () => assert.deepEqual(await decryptCif1(cif1(obj, K), K), obj));
test("non-gzip body round-trips", async () => assert.deepEqual(await decryptCif1(cif1(obj, K, { gzip: false }), K), obj));
test("truncated body throws", async () => {
  await assert.rejects(decryptCif1(cif1(obj, K).subarray(0, 10), K));
  await assert.rejects(decryptCif1(cif1(obj, K).subarray(0, 30), K));
});
