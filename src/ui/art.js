// A team crest (or any small picture): contained so it never crops.
export const crest = (key, url, h = 48) => ({ type: "Image", key, url, fit: "contain", h, aspect: "1:1", alt: "", altEn: "" });
