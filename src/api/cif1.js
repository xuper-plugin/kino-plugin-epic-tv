const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function toB64(u8) {
  let s = "";
  for (let i = 0; i < u8.length; i += 3) {
    const n = (u8[i] << 16) | ((u8[i + 1] || 0) << 8) | (u8[i + 2] || 0);
    s += A[n >> 18] + A[(n >> 12) & 63] + (i + 1 < u8.length ? A[(n >> 6) & 63] : "=") + (i + 2 < u8.length ? A[n & 63] : "=");
  }
  return s;
}

export function fromB64(s) {
  const clean = s.replace(/=+$/, "");
  const out = new Uint8Array(Math.floor((clean.length * 3) / 4));
  let acc = 0, bits = 0, o = 0;
  for (let i = 0; i < clean.length; i++) {
    acc = (acc << 6) | A.indexOf(clean[i]);
    bits += 6;
    if (bits >= 8) { bits -= 8; out[o++] = (acc >> bits) & 255; }
  }
  return out;
}

// CIF1 = "CIF1" + 12-byte nonce + ciphertext; keystream block i = SHA256(key||nonce||uint32_LE(i)); body is gzip or plain JSON.
export async function decryptCif1(bytes, key) {
  if (!bytes || bytes.length < 17 || bytes[0] !== 0x43 || bytes[1] !== 0x49 || bytes[2] !== 0x46 || bytes[3] !== 0x31) {
    throw new Error("CIF1: bad or truncated body");
  }
  const plainB64 = kino.crypto.decrypt({
    cipher: "sha256-ctr",
    key,
    iv: toB64(bytes.subarray(4, 16)),
    ivEncoding: "base64",
    data: toB64(bytes.subarray(16)),
    inputEncoding: "base64",
    outputEncoding: "base64",
    counter: { bytes: 4, endian: "little", start: 0 },
  });
  const plain = fromB64(plainB64);
  const text = plain[0] === 0x1f && plain[1] === 0x8b
    ? kino.crypto.gunzip(toB64(plain), { inputEncoding: "base64", outputEncoding: "utf8" })
    : new TextDecoder().decode(plain);
  return JSON.parse(text);
}
