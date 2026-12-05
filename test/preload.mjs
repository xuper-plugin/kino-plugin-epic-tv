// Off-device kino mock. Extend by adding more members (fetch, storage, ...) to `kino`.
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";

const buf = (s, enc = "utf8") => Buffer.from(s, enc);

function sha256Ctr({ key, iv = "", data, counter = {}, keyEncoding, ivEncoding, inputEncoding = "base64", outputEncoding = "utf8" }) {
  const { bytes = 4, endian = "big", start = 0 } = counter;
  const k = buf(key, keyEncoding), v = buf(iv, ivEncoding), d = buf(data, inputEncoding);
  const out = Buffer.alloc(d.length);
  for (let i = 0; i * 32 < d.length; i++) {
    const ctr = Buffer.alloc(bytes);
    const n = BigInt(start + i);
    if (bytes === 8) endian === "little" ? ctr.writeBigUInt64LE(n) : ctr.writeBigUInt64BE(n);
    else endian === "little" ? ctr.writeUInt32LE(Number(n)) : ctr.writeUInt32BE(Number(n));
    const ks = createHash("sha256").update(k).update(v).update(ctr).digest();
    for (let j = 0; j < 32 && i * 32 + j < d.length; j++) out[i * 32 + j] = d[i * 32 + j] ^ ks[j];
  }
  return out.toString(outputEncoding);
}

// Test controls: queue responses with kino.__queue.push({status, body}) or an Error to throw; calls land in kino.__calls.
const store = new Map();
globalThis.kino = {
  __queue: [], __calls: [], fetchConnectTo: true,
  secret: (name) => (name === "epicKey" ? "0123456789abcdef0123456789abcdef" : "marker:" + name),
  storage: { get: (k) => (store.has(k) ? store.get(k) : null), set: (k, v) => void store.set(k, v), remove: (k) => void store.delete(k), keys: () => [...store.keys()], __clear: () => store.clear() },
  async fetch(url, options = {}) {
    this.__calls.push({ url, options });
    const r = this.__queue.shift();
    if (!r) throw new Error("mock fetch: queue empty");
    if (r instanceof Error) throw r;
    const bytes = typeof r.body === "string" ? Buffer.from(r.body) : Buffer.from(r.body || []);
    const status = r.status ?? 200;
    return { ok: status >= 200 && status < 300, status, url, headers: {}, text: () => bytes.toString("utf8"), json: () => JSON.parse(bytes.toString("utf8")), base64: () => bytes.toString("base64") };
  },
  crypto: {
    decrypt(o) {
      if (o.cipher !== "sha256-ctr") throw new Error("mock: unsupported cipher " + o.cipher);
      return sha256Ctr(o);
    },
    gunzip: (data, o = {}) => gunzipSync(buf(data, o.inputEncoding || "base64")).toString(o.outputEncoding || "utf8"),
  },
};
