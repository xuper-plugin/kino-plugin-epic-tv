// Semilla (aporte de una sesión anónima) y autologin al abrir, con backend y portal falsos.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { PLUGIN_ID, PLUGIN_VERSION, DEFAULT_SERVER } from "../src/relay/config.js";

const manifest = JSON.parse(readFileSync(new URL("../kino-plugin.json", import.meta.url)));
const KEY = randomBytes(16), IV = randomBytes(16);
const consts = { salt: "s", edc005: "11".repeat(32), b64: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", cookieHeaders: "x", portalCode: "p", apk: "a", apkVer: "1", spkgVer: "1",
  device: { appId: "a" }, o3: { k: Array(64).fill(1), round1: Array.from({ length: 16 }, (_, i) => i), salt: "01" } };
const c = createCipheriv("aes-128-cbc", KEY, IV);
const blob = { v: 1, iv: IV.toString("hex"), data: Buffer.concat([c.update(JSON.stringify(consts)), c.final()]).toString("base64") };
const store = new Map();
let backend = [], portal = [], setting, backendDown = false;
const res = (status, body) => ({ status, ok: status < 300, headers: {}, json: () => body, text: async () => JSON.stringify(body) });
const back = {
  "/session/challenge": () => ({ challenge: "CH" }), "/session": () => ({ session: "BEARER" }),
  "/trial/egress?contrib=1": () => ({ step: "S1", egress: { method: "POST", url: "https://portal.test/x", headers: {}, body: "opaco" } }),
  "/egress/step": () => ({ results: { ready: true, contributed: true } }),
};
const port = { "v3/snToken": { snToken: "t", sn: "sn" }, "v8/active": { userToken: "u", userId: "1", remainingDays: 3 }, "epg/v4/getNearestMatch": { teamList: [] } };
globalThis.kino = {
  lang: "es", appVersion: "1.0.0", log: () => {}, secret: () => KEY.toString("hex"), config: { get: () => setting },
  error: (code, d, x) => Object.assign(new Error(code + ": " + d), { code, ...x }),
  vault: { get: async () => blob },
  identity: { telegram: async () => ({ token: "TG", deviceKey: "DK", signature: "SG", author: "AU", codeHash: "H" }) },
  storage: { get: (k) => store.get(k) ?? null, set: (k, v) => void store.set(k, String(v)), remove: (k) => void store.delete(k) },
  crypto: { randomBytes: (n) => randomBytes(n).toString("hex"), decrypt: (alg, o) => {
    if (o.iv !== blob.iv) throw new Error("solo el blob");
    const d = createDecipheriv(alg, KEY, IV); return Buffer.concat([d.update(Buffer.from(o.data, "base64")), d.final()]).toString("utf8"); } },
  fetch: async (url, o = {}) => {
    if (url.startsWith(DEFAULT_SERVER)) {
      if (backendDown) throw new Error("caído");
      const path = url.slice(DEFAULT_SERVER.length); backend.push({ path, body: o.body?.json, headers: o.headers }); return res(200, back[path]());
    }
    if (url === "https://portal.test/x") { portal.push("contrib"); return res(200, {}); }
    const ep = url.split("/api/portalCore/")[1].split("?")[0]; portal.push(ep); return res(200, { returnCode: "0", data: port[ep] });
  },
};
const P = await import("../plugin.js");
const settle = () => new Promise((r) => setTimeout(r, 50));

test("config del relay = manifiesto", () => {
  assert.equal(PLUGIN_ID, manifest.id);
  assert.equal(PLUGIN_VERSION, manifest.version);
  assert.ok(manifest.hosts.includes(new URL(DEFAULT_SERVER).host));
  assert.equal(manifest.settings.find((s) => s.key === "contributeSeeds").default, true);
});

test("ajuste apagado: entra solo, sin identidad ni aporte", async () => {
  setting = false;
  const { state } = await P.screenEvent({ name: "open", state: {} });
  assert.deepEqual([state.blocked, state.evFailed], [null, null]);
  assert.ok(portal.includes("v8/active"));
  await P.home(); await settle();
  assert.deepEqual(backend, []);
});

test("backend caído: la apertura sigue", async () => {
  setting = undefined; backendDown = true;
  const { state } = await P.screenEvent({ name: "open", state: {} });
  assert.deepEqual([state.blocked, state.evFailed], [null, null]);
  backendDown = false;
});

test("activado: firma como epic-tv y aporta una sola vez cada 3 h", async () => {
  await P.screenEvent({ name: "retry", state: {} });
  assert.equal(backend.find((b) => b.path === "/session").body.pluginId, "epic-tv");
  await P.home(); await settle(); await P.home(); await settle();
  assert.equal(backend.filter((b) => b.path === "/trial/egress?contrib=1").length, 1);
  assert.equal(portal.filter((p) => p === "contrib").length, 1);
  assert.equal(backend.at(-1).path, "/egress/step");
});
