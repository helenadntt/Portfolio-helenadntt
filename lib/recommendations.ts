/**
 * HELENA RECOMMENDS — tudo o que a Helena indica (EN/PT).
 *
 * Como preencher (só editar este arquivo; o layout se ajusta sozinho):
 *  - Adicione itens em RECOMMENDATIONS. Categoria vazia mostra "loading…".
 *  - title/group/note aceitam texto simples ou L("inglês", "português").
 *  - `note` é o "por que eu recomendo" — curto, na sua voz.
 *  - `link` é opcional (Spotify, Goodreads, IMDb, site oficial, docs...).
 *  - Playlists: adicione em SPOTIFY_PLAYLISTS ({ title, url }), uma por linha.
 *
 * Nada aqui foi inventado: tudo veio da Helena.
 */

import { L, type Txt } from "./i18n";

export type RecCategory = "music" | "books" | "films" | "series" | "languages" | "photographers" | "brands";

export type Recommendation = {
  category: RecCategory;
  title: Txt;
  /** artist, author, director, creator... */
  by?: string;
  /** sub-group inside the category (genre, vibe...) */
  group?: Txt;
  /** why Helena recommends it (one or two sentences) */
  note?: Txt;
  link?: string;
};

export const REC_CATEGORIES: Record<RecCategory, { label: Txt; emoji: string; hint: Txt }> = {
  music: { label: L("Music", "Música"), emoji: "🎧", hint: L("songs & albums on repeat", "no repeat") },
  books: { label: L("Books", "Livros"), emoji: "📚", hint: L("books worth your time", "livros que valem a leitura") },
  films: { label: L("Films", "Filmes"), emoji: "🎬", hint: L("watch list", "para assistir") },
  series: { label: L("Series", "Séries"), emoji: "📺", hint: L("binge list", "para maratonar") },
  languages: { label: L("Languages & tech", "Linguagens & tech"), emoji: "⌨️", hint: L("what I'd tell you to learn", "o que eu indicaria aprender") },
  photographers: { label: L("Photographers & artists", "Fotógrafos & artistas"), emoji: "📷", hint: L("visual references", "referências visuais") },
  brands: { label: L("Designers & brands", "Designers & marcas"), emoji: "✦", hint: L("style influences", "influências de estilo") },
};

const POP = L("International pop & indie", "Pop & indie internacional");
const BR = L("Brazilian: piseiro, forró, sertanejo & pagode", "Brasileiras: piseiro, forró, sertanejo & pagode");
const TRAP = L("Trap, MPB & Brazilian rock", "Trap, MPB & rock nacional");
const GOSPEL = L("Gospel / worship", "Gospel / worship");
const YA = L("Dystopia & YA fantasy", "Distopia & fantasia young adult");
const COMING = L("Romance & coming-of-age", "Romance & coming-of-age");
const MUSICALS = L("Musicals & comedy", "Musicais & comédia");
const ACTION = L("Action, dystopia & fantasy", "Ação, distopia & fantasia");
const DRAMA = L("Drama / coming-of-age", "Drama / coming-of-age");
const ANIMATION = L("Animation", "Animação");
const CRIME = L("Crime & procedurals", "Investigação & procedurais");
const SITCOM = L("Comedy & sitcoms", "Comédia & sitcoms");
const TEEN = L("Drama, musical & teen nostalgia", "Drama, musical & nostalgia teen");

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
  ].map((title) => ({ category: "music" as const, group: POP, title })),
  ...["Henry Freitas", "Felipe Amorim", "Jorge & Mateus", "Pagode", "Funk"].map((title) => ({ category: "music" as const, group: BR, title })),
  ...["Matuê", "Lagum", "Rita Lee"].map((title) => ({ category: "music" as const, group: TRAP, title })),
  ...["MORADA", "fhop music"].map((title) => ({ category: "music" as const, group: GOSPEL, title })),

  /* ---------------------------- Books ---------------------------- */
  { category: "books", group: YA, title: L("The Selection series", "Série A Seleção"), by: "Kiera Cass" },
  { category: "books", group: YA, title: L("Divergent", "Divergente"), by: "Veronica Roth" },
  { category: "books", group: YA, title: "Percy Jackson", by: "Rick Riordan" },
  { category: "books", group: YA, title: "Harry Potter", by: "J.K. Rowling" },
  { category: "books", group: COMING, title: L("The Perks of Being a Wallflower", "As Vantagens de Ser Invisível"), by: "Stephen Chbosky" },
  { category: "books", group: COMING, title: L("Paula Pimenta's teen books", "Livros da Paula Pimenta (fase teen)"), by: "Paula Pimenta" },

  /* ---------------------------- Films ---------------------------- */
  { category: "films", group: MUSICALS, title: "Mamma Mia!" },
  { category: "films", group: MUSICALS, title: L("White Chicks", "As Branquelas") },
  { category: "films", group: ACTION, title: L("The Hunger Games", "Jogos Vorazes") },
  { category: "films", group: ACTION, title: L("Spider-Man", "Homem-Aranha") },
  { category: "films", group: ACTION, title: L("Divergent", "Divergente") },
  { category: "films", group: ACTION, title: "Percy Jackson" },
  { category: "films", group: ACTION, title: "Harry Potter" },
  { category: "films", group: DRAMA, title: L("The Perks of Being a Wallflower", "As Vantagens de Ser Invisível") },
  { category: "films", group: ANIMATION, title: L("Brave", "Valente"), note: L("My favorite Disney movie.", "Meu filme favorito da Disney.") },

  /* ---------------------------- Series ---------------------------- */
  { category: "series", group: CRIME, title: "Bones" },
  { category: "series", group: CRIME, title: "The Mentalist" },
  { category: "series", group: SITCOM, title: "Brooklyn Nine-Nine" },
  { category: "series", group: TEEN, title: "Anne with an E" },
  { category: "series", group: TEEN, title: "Julie and the Phantoms" },
  { category: "series", group: TEEN, title: L("Classic Disney Channel series", "Séries clássicas do Disney Channel") },
];

/**
 * Playlists do Spotify (pode ter várias). Vazio = a seção mostra "loading…".
 * Ex.: { title: "Treino", url: "https://open.spotify.com/playlist/..." }
 */
export const SPOTIFY_PLAYLISTS: { title: Txt; url: string }[] = [];

/** What Helena is studying the most right now (shown in Tech Mode). */
export const NOW_LEARNING: { topic: string; why?: Txt }[] = [{ topic: "Go" }, { topic: "Ruby" }, { topic: "Angular" }, { topic: "React" }];

export function spotifyEmbedUrl(url: string): string | null {
  const m = url.match(/open\.spotify\.com\/(playlist|album|track|artist)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
}
