// ES/EN chrome strings. Sport-row titles come from Epic's data and are never translated.
export const T = {
  es: { liveTab: "En vivo", canalesTab: "Canales", ahora: "Ahora", proximos: "Próximos", agenda: "Agenda", featured: "Destacado", country: "País", retry: "Reintentar", loading: "Cargando…", noEvents: "No hay eventos por ahora", live: "EN VIVO", loadFailed: "No pudimos cargar la agenda.", back: "Atrás", channelsFailed: "No pudimos cargar los canales.", noChannels: "No hay canales en este país.", startsAt: "Empieza a las", notYet: "Este partido aún no empezó." },
  en: { liveTab: "Live", canalesTab: "Channels", ahora: "Now", proximos: "Upcoming", agenda: "Schedule", featured: "Featured", country: "Country", retry: "Retry", loading: "Loading…", noEvents: "No events right now", live: "LIVE", loadFailed: "We could not load the agenda.", back: "Back", channelsFailed: "We couldn't load the channels.", noChannels: "No channels in this country.", startsAt: "Starts at", notYet: "This match hasn't started yet." },
};
export const isEs = () => !/^en/i.test(String(kino.lang || ""));
export const t = (key) => T[isEs() ? "es" : "en"][key] ?? key;
