import { L, type Txt } from "./i18n";

export type AchievementId =
  | "curious-mind"
  | "code-explorer"
  | "art-director"
  | "community-builder"
  | "beach-player"
  | "full-access"
  | "first-touch"
  | "beach-mindset"
  | "no-limits"
  | "competitive-mode"
  | "cheat-code"
  | "root-access"
  | "ball-hunter"
  | "connection-established";

export type Achievement = {
  id: AchievementId;
  /** Badge names stay in English (game UI). */
  title: string;
  description: Txt;
  group: "Explore" | "Rally" | "Secret";
  /** Secret achievements show "???" until unlocked. */
  secret?: boolean;
};

/** Playful digital badges. They are NOT certifications or real-world accomplishments. */
export const ACHIEVEMENTS: Achievement[] = [
  { id: "code-explorer", title: "Code Explorer", description: L("Visit the Dev Lab.", "Visite o Dev Lab."), group: "Explore" },
  {
    id: "art-director",
    title: "Art Director",
    description: L("Open a photo in the Model Mode gallery.", "Abra uma foto na galeria do Model Mode."),
    group: "Explore",
  },
  { id: "community-builder", title: "Community Builder", description: L("Visit Leader Mode.", "Visite o Leader Mode."), group: "Explore" },
  { id: "curious-mind", title: "Curious Mind", description: L("Explore all four career modes.", "Explore os quatro modos de carreira."), group: "Explore" },
  { id: "full-access", title: "Full Access", description: L("Discover every main section.", "Descubra todas as seções principais."), group: "Explore" },
  {
    id: "beach-player",
    title: "Beach Player",
    description: L("Complete a Rally Mode challenge (5 touches).", "Complete um desafio do Rally Mode (5 toques)."),
    group: "Rally",
  },
  { id: "first-touch", title: "First Touch", description: L("Complete your first rally.", "Complete seu primeiro rally."), group: "Rally" },
  { id: "beach-mindset", title: "Beach Mindset", description: L("Reach 10 touches.", "Chegue a 10 toques."), group: "Rally" },
  { id: "no-limits", title: "No Limits", description: L("Reach 25 touches.", "Chegue a 25 toques."), group: "Rally" },
  { id: "competitive-mode", title: "Competitive Mode", description: L("Beat your personal record.", "Bata seu recorde pessoal."), group: "Rally" },
  { id: "cheat-code", title: "Cheat Code", description: "↑ ↑ ↓ ↓ ← → ← → B A", group: "Secret", secret: true },
  { id: "root-access", title: "Root Access", description: L("Run a secret terminal command.", "Rode um comando secreto no terminal."), group: "Secret", secret: true },
  { id: "ball-hunter", title: "Ball Hunter", description: L("Find the hidden volleyball.", "Encontre a bola escondida."), group: "Secret", secret: true },
  {
    id: "connection-established",
    title: "Connection Established",
    description: L("Reach the end of the universe: the contact screen.", "Chegue ao fim do universo: a tela de contato."),
    group: "Secret",
    secret: true,
  },
];

export const ACHIEVEMENT_BY_ID = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a])) as Record<AchievementId, Achievement>;

/** Main sections needed for "Full Access". */
export const MAIN_SECTIONS = ["home", "model", "tech", "athlete", "leader", "all-access", "contact"] as const;
export type MainSection = (typeof MAIN_SECTIONS)[number];
