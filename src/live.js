// Native live capability (En vivo tab) + the Categorías tiles that the home's "Canales por país" entry opens.
import { categories as countries, channelsOf, searchChannels } from "./data/channels.js";
import { options, resolvePlay as realPlay, toStream } from "./resolve.js";

const PREFIX = "ch:"; // a channel ref; an event ref is a bare id
export const chRef = (id) => PREFIX + id;
export const isChannelRef = (ref) => String(ref).startsWith(PREFIX);

const toChannel = (c, categoryId) => ({ id: c.id, title: c.title, ref: chRef(c.id), ...(c.logo ? { logo: c.logo } : {}), ...(categoryId ? { categoryId } : {}) });

// ~22 countries: well under the 200-category limit (the "at most 10" rule is for KinoPlaylist entries only).
export async function liveCategories() { return (await countries()).map((c) => ({ id: c.id, title: c.name, country: c.id })); }
export async function liveChannels({ categoryId }) { return (await channelsOf(categoryId)).map((c) => toChannel(c, categoryId)); }
export async function liveSearch({ query }) { return (await searchChannels(query)).slice(0, 100).map((c) => toChannel(c)); }

/** Categorías tiles = the countries (needs `browse`); a tile opens browse(country). Max 24 tiles. */
export async function categories() { return (await countries()).slice(0, 24).map((c) => ({ id: c.id, title: c.name.slice(0, 40), ref: c.id })); }
export async function browse(ref) {
  return { items: (await channelsOf(ref)).map((c) => ({ id: c.id, ref: chRef(c.id), title: c.title, kind: "live", ...(c.logo ? { poster: c.logo } : {}) })) };
}

/** resolve(ref) for a channel (id or "ch:id"): its url + respaldos as one stream with alternatives. */
export async function resolveChannel(ref, deps = {}) {
  const id = String(ref).replace(PREFIX, "");
  const c = (await searchChannels("")).find((x) => String(x.id) === id);
  if (!c) throw new Error("channel not found: " + id);
  return toStream(await (deps.resolvePlay || realPlay)(options(c.ref)));
}
