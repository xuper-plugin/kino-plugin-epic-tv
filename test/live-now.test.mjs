// Partidos en juego de punta a punta con un portal falso: categoría, fila del Inicio y panel del reproductor.
import test from "node:test";
import assert from "node:assert/strict";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { checkPanelScreen } from "../sdk/screen.mjs";

const KEY = randomBytes(16), IV = randomBytes(16);
const fake = { salt: "s", edc005: "11".repeat(32), b64: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", cookieHeaders: "x", portalCode: "p", apk: "a", apkVer: "1", spkgVer: "1",
  device: { appId: "a" }, o3: { k: Array(64).fill(1), round1: Array.from({ length: 16 }, (_, i) => i), salt: "01" } };
const c = createCipheriv("aes-128-cbc", KEY, IV);
const blob = { v: 1, iv: IV.toString("hex"), data: Buffer.concat([c.update(JSON.stringify(fake)), c.final()]).toString("base64") };
const store = new Map([["oltv:consts", JSON.stringify(blob)]]);

const g = (gameId, gameState, code, o) => ({ gameId, gameState, gameTime: "2026-12-26 12:30", matchName: "Premier League", score: "2-1",
  team_a: { teamName: "Equipo A", teamAlias: "A" }, team_b: { teamName: "Equipo B" }, channelInfoList: code ? [{ channelCode: code, channelName: code }] : [], ...o });
let teamList = [], epgDown = false;
const answers = {
  "v3/snToken": () => ({ snToken: "t", sn: "sn" }),
  "v8/active": () => ({ userToken: "u", userId: "1", remainingDays: 3 }),
  "epg/v4/getNearestMatch": () => { if (epgDown) throw new Error("caído"); return { teamList }; },
  "epg/v2/getTeamEvent": () => ({ team_a: { teamEvent: [{ eventName: "Pérez Goal", eventTime: "45+2", eventType: "1" }] } }),
  "epg/v2/getLineUps": () => ({ team_a: { squad: "4-3-3", goalkeeper: { name: "Arquero", number: "1" }, playerList: [[{ name: "Pérez", number: "9" }]] } }),
};
globalThis.kino = {
  lang: "es", log: () => {}, secret: () => KEY.toString("hex"), error: (code, d) => Object.assign(new Error(code + ": " + d), { code }),
  storage: { get: (k) => store.get(k) ?? null, set: (k, v) => void store.set(k, v), remove: (k) => void store.delete(k) },
  crypto: { randomBytes: (n) => randomBytes(n).toString("hex"), decrypt: (alg, o) => {
    if (o.iv !== blob.iv) throw new Error("solo el blob");
    const d = createDecipheriv(alg, KEY, IV); return Buffer.concat([d.update(Buffer.from(o.data, "base64")), d.final()]).toString("utf8"); } },
  fetch: async (url) => {
    const ep = url.split("/api/portalCore/")[1].split("?")[0];
    return { status: 200, text: async () => JSON.stringify({ returnCode: "0", data: answers[ep]() }) };
  },
};
const P = await import("../plugin.js");

test("en juego: categoría, canales y fila del Inicio; sin próximos ni partidos sin canal", async () => {
  teamList = [g("0", "pre", "e1"), g("1", "in", "e1"), g("2", "in", "e1"), g("3", "in", ""), g("4", "in", "e2")];
  assert.equal((await P.liveCategories())[0].id, "epg-now");
  const { items } = await P.liveChannels({ categoryId: "epg-now", cursor: null });
  assert.deepEqual(items.map((i) => [i.id, i.ref, i.title]), [["e1", "live:e1", "Equipo A vs Equipo B (2-1)"], ["e2", "live:e2", "Equipo A vs Equipo B (2-1)"]]);
  const [row] = await P.home();
  assert.deepEqual(row.items.map((i) => i.kind), ["live", "live"]);
});

test("nada en juego o EPG caído: ni categoría ni fila, y los canales siguen", async () => {
  teamList = [g("0", "pre", "e1")];
  assert.deepEqual(await P.home(), []);
  assert.equal((await P.liveCategories())[0].id, "78832");
  epgDown = true;
  assert.deepEqual(await P.home(), []);
  assert.equal((await P.liveCategories()).length, 5);
  epgDown = false;
});

test("panel: elige el partido en juego, dibuja cronología y alineaciones sin nada que Kino descarte", async () => {
  teamList = [g("0", "post", "e1", { score: "0-0" }), g("1", "in", "e1")];
  for (const [tab, text] of [["crono", /Pérez/], ["form", /Arquero/]]) {
    const p = await P.panel({ kind: "live", ref: "live:e1", title: "ESPN", tab, features: ["screen"] });
    assert.equal(p.refreshMs, 15000);
    assert.match(JSON.stringify(p.root), /2 {2}- {2}1/);
    assert.match(JSON.stringify(p.root), text);
    assert.deepEqual(checkPanelScreen(p).dropped ?? [], []);
  }
  assert.deepEqual((await P.panel({ kind: "live", ref: "live:otro", title: "X", features: ["screen"] })).elements, []);
});

test("cronología: descuento en orden y nombres limpios", async () => {
  const { parseTimeline } = await import("../src/oleada/football.js");
  const ev = (eventName, eventTime, eventType = "1") => ({ eventName, eventTime, eventType });
  const tl = parseTimeline({ team_a: { teamEvent: [ev("Bruno Penalty - Scored", "45'+4'"), ev("Silva Goal - Header", "45'+1'"), ev("Ruiz Own Goal", "46'"), ev("El Hadji Substituti", "63'", "4")] } });
  assert.deepEqual(tl.map((e) => e.text), ["Silva", "Bruno (penal)", "Ruiz (autogol)", "El Hadji"]);
});
