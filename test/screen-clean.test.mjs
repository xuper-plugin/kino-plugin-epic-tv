import { test } from "node:test";
import assert from "node:assert/strict";
import { checkScreenTree } from "../sdk/screen.mjs";
import { home } from "../src/home.js";

// Kino's own screen reader (the kit's copy): every line it returns is a property the device drops or overrides
// (off-scale spacing, unknown icon, unreadable colour...). On v0.1.9 the device logged 250+ of these.
const now = 1796478000000;
const ev = (id, o) => ({ id, hour: "20:00", titulo: "Serie A: Monza vs Como", short: "Monza vs Como", crests: ["https://x/a.png", "https://x/b.png"],
  liga: "Serie A", ligaLogo: "https://x/l.png", destacado: false, live: false, upcoming: false, later: false, startMs: now + 6e5,
  deporte: { clave: "f", nombre: "Fútbol" }, ...o });
const agenda = { date: "d", zona_hora: "x", events: [ev("1", { live: true, destacado: true, startMs: now - 3e5 }), ev("2", { upcoming: true }), ev("3", { later: true, destacado: true })] };
const canales = { tab: "canales", country: "CO", countries: [{ id: "CO", name: "Colombia", count: 2 }, { id: "MX", name: "México", count: 1 }],
  channels: [{ id: "c1", title: "Win Sports", logo: "https://x/w.png" }, { id: "c2", title: "RCN" }, { id: "c3", title: "Caracol" }] };

const views = {
  loading: {}, failed: { homeFailed: true },
  live: { tab: "live", agenda }, "live, upcoming hero": { tab: "live", agenda: { ...agenda, events: agenda.events.slice(1) } },
  filtered: { tab: "live", agenda, filter: "proximos" }, canales, "canales failed": { tab: "canales", chFailed: true },
};

for (const [name, state] of Object.entries(views)) {
  for (const lang of ["es", "en"]) {
    test(`screen "${name}" (${lang}) has nothing Kino would drop`, () => {
      kino.lang = lang;
      const { tree, dropped } = checkScreenTree(home({ state }), lang, undefined, { apiVersion: 35 });
      assert.ok(tree);
      assert.deepEqual(dropped, []);
    });
  }
}
