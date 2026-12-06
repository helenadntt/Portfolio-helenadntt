/**
 * HELENA RECOMMENDS — tudo o que a Helena indica.
 *
 * Como preencher (só editar este arquivo; o layout se ajusta sozinho):
 *  - Adicione itens em RECOMMENDATIONS. Categoria vazia mostra um cartão "Helena to add".
 *  - `note` é o "por que eu recomendo" — curto, na sua voz.
 *  - `link` é opcional (Spotify, Goodreads, IMDb, site oficial, docs...).
 *  - Playlists: adicione em SPOTIFY_PLAYLISTS ({ title, url }), uma por linha.
 *
 * Nada aqui foi inventado: tudo veio da Helena. Categorias vazias mostram placeholder.
 */

export type RecCategory = "music" | "books" | "films" | "series" | "languages" | "photographers" | "brands";

export type Recommendation = {
  category: RecCategory;
  title: string;
  /** artist, author, director, creator... */
  by?: string;
  /** sub-group inside the category (genre, vibe...) */
  group?: string;
  /** why Helena recommends it (one or two sentences) */
  note?: string;
  link?: string;
};

export const REC_CATEGORIES: Record<RecCategory, { label: string; emoji: string; hint: string }> = {
  music: { label: "Music", emoji: "🎧", hint: "songs & albums on repeat" },
  books: { label: "Books", emoji: "📚", hint: "books worth your time" },
  films: { label: "Films", emoji: "🎬", hint: "watch list" },
  series: { label: "Series", emoji: "📺", hint: "binge list" },
  languages: { label: "Languages & tech", emoji: "⌨️", hint: "what I'd tell you to learn" },
  photographers: { label: "Photographers & artists", emoji: "📷", hint: "visual references" },
  brands: { label: "Designers & brands", emoji: "✦", hint: "style influences" },
};

export const RECOMMENDATIONS: Recommendation[] = [
  // Formato: { category, title, by?, group?, note? ("por que eu recomendo"), link? }

  /* ---------------------------- Music ---------------------------- */
  ...[
    "Arctic Monkeys",
    "The Neighbourhood",
    "Billie Eilish",
    "The Weeknd",
    "Post Malone",
    "ABBA",
    "One Direction",
    "Louis Tomlinson",
    "Shawn Mendes",
    "Justin Bieber",
  ].map((title) => ({ category: "music" as const, group: "International pop & indie", title })),
  ...["Henry Freitas", "Felipe Amorim", "Jorge & Mateus", "Pagode", "Funk"].map((title) => ({
    category: "music" as const,
    group: "Brazilian: piseiro, forró, sertanejo & pagode",
    title,
  })),
  ...["Matuê", "Lagum", "Rita Lee"].map((title) => ({ category: "music" as const, group: "Trap, MPB & Brazilian rock", title })),
  ...["MORADA", "fhop music"].map((title) => ({ category: "music" as const, group: "Gospel / worship", title })),

  /* ---------------------------- Books ---------------------------- */
  { category: "books", group: "Dystopia & YA fantasy", title: "The Selection series", by: "Kiera Cass" },
  { category: "books", group: "Dystopia & YA fantasy", title: "Divergent", by: "Veronica Roth" },
  { category: "books", group: "Dystopia & YA fantasy", title: "Percy Jackson", by: "Rick Riordan" },
  { category: "books", group: "Dystopia & YA fantasy", title: "Harry Potter", by: "J.K. Rowling" },
  { category: "books", group: "Romance & coming-of-age", title: "The Perks of Being a Wallflower", by: "Stephen Chbosky" },
  { category: "books", group: "Romance & coming-of-age", title: "Paula Pimenta's teen books", by: "Paula Pimenta" },

  /* ---------------------------- Films ---------------------------- */
  { category: "films", group: "Musicals & comedy", title: "Mamma Mia!" },
  { category: "films", group: "Musicals & comedy", title: "White Chicks" },
  { category: "films", group: "Action, dystopia & fantasy", title: "The Hunger Games" },
  { category: "films", group: "Action, dystopia & fantasy", title: "Spider-Man" },
  { category: "films", group: "Action, dystopia & fantasy", title: "Divergent" },
  { category: "films", group: "Action, dystopia & fantasy", title: "Percy Jackson" },
  { category: "films", group: "Action, dystopia & fantasy", title: "Harry Potter" },
  { category: "films", group: "Drama / coming-of-age", title: "The Perks of Being a Wallflower" },
  { category: "films", group: "Animation", title: "Brave", note: "My favorite Disney movie." },

  /* ---------------------------- Series ---------------------------- */
  { category: "series", group: "Crime & procedurals", title: "Bones" },
  { category: "series", group: "Crime & procedurals", title: "The Mentalist" },
  { category: "series", group: "Comedy & sitcoms", title: "Brooklyn Nine-Nine" },
  { category: "series", group: "Drama, musical & teen nostalgia", title: "Anne with an E" },
  { category: "series", group: "Drama, musical & teen nostalgia", title: "Julie and the Phantoms" },
  { category: "series", group: "Drama, musical & teen nostalgia", title: "Classic Disney Channel series" },
];

/**
 * Playlists do Spotify (pode ter várias). Vazio = a seção mostra "loading…".
 * Ex.: { title: "Treino", url: "https://open.spotify.com/playlist/..." }
 */
export const SPOTIFY_PLAYLISTS: { title: string; url: string }[] = [];

/** What Helena is learning right now (shown in Tech Mode). Empty = placeholder. */
export const NOW_LEARNING: { topic: string; why?: string }[] = [
  { topic: "Go" },
  { topic: "Ruby" },
  { topic: "Angular" },
  { topic: "React" },
];

export function spotifyEmbedUrl(url: string): string | null {
  const m = url.match(/open\.spotify\.com\/(playlist|album|track|artist)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
}
