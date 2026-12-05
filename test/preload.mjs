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

globalThis.kino = {
  crypto: {
    decrypt(o) {
      if (o.cipher !== "sha256-ctr") throw new Error("mock: unsupported cipher " + o.cipher);
      return sha256Ctr(o);
    },
    gunzip: (data, o = {}) => gunzipSync(buf(data, o.inputEncoding || "base64")).toString(o.outputEncoding || "utf8"),
  },
};
