import { randomBytes } from "node:crypto";
import { gzipSync } from "node:zlib";

export const K = "0123456789abcdef0123456789abcdef"; // dummy 32-byte key, never the real secret

// Encode obj as a CIF1 body (gzip by default; { gzip: false } for plain JSON), via the same sha256-ctr mock.
export function cif1(obj, key, { gzip = true } = {}) {
  const json = Buffer.from(JSON.stringify(obj));
  const nonce = randomBytes(12);
  const ct = globalThis.kino.crypto.decrypt({
    cipher: "sha256-ctr", key, iv: nonce.toString("base64"), ivEncoding: "base64",
    data: (gzip ? gzipSync(json) : json).toString("base64"), inputEncoding: "base64", outputEncoding: "base64",
    counter: { bytes: 4, endian: "little", start: 0 },
  });
  return new Uint8Array(Buffer.concat([Buffer.from("CIF1"), nonce, Buffer.from(ct, "base64")]));
}
