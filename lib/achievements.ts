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
  title: string;
  description: string;
  group: "Explore" | "Rally" | "Secret";
  /** Secret achievements show "???" until unlocked. */
  secret?: boolean;
};

/** Playful digital badges. They are NOT certifications or real-world accomplishments. */
export const ACHIEVEMENTS: Achievement[] = [
  { id: "code-explorer", title: "Code Explorer", description: "Visit the Dev Lab.", group: "Explore" },
  { id: "art-director", title: "Art Director", description: "Open a photo in the Model Mode gallery.", group: "Explore" },
  { id: "community-builder", title: "Community Builder", description: "Visit Leader Mode.", group: "Explore" },
  { id: "curious-mind", title: "Curious Mind", description: "Explore all four career modes.", group: "Explore" },
  { id: "full-access", title: "Full Access", description: "Discover every main section.", group: "Explore" },
  { id: "beach-player", title: "Beach Player", description: "Complete a Rally Mode challenge (5 touches).", group: "Rally" },
  { id: "first-touch", title: "First Touch", description: "Complete your first rally.", group: "Rally" },
  { id: "beach-mindset", title: "Beach Mindset", description: "Reach 10 touches.", group: "Rally" },
  { id: "no-limits", title: "No Limits", description: "Reach 25 touches.", group: "Rally" },
  { id: "competitive-mode", title: "Competitive Mode", description: "Beat your personal record.", group: "Rally" },
  { id: "cheat-code", title: "Cheat Code", description: "↑ ↑ ↓ ↓ ← → ← → B A", group: "Secret", secret: true },
  { id: "root-access", title: "Root Access", description: "Run a secret terminal command.", group: "Secret", secret: true },
  { id: "ball-hunter", title: "Ball Hunter", description: "Find the hidden volleyball.", group: "Secret", secret: true },
  {
    id: "connection-established",
    title: "Connection Established",
    description: "Reach the end of the universe: the contact screen.",
    group: "Secret",
    secret: true,
  },
];

export const ACHIEVEMENT_BY_ID = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a])) as Record<
  AchievementId,
  Achievement
>;

/** Main sections needed for "Full Access". */
export const MAIN_SECTIONS = ["home", "model", "tech", "athlete", "leader", "all-access", "contact"] as const;
export type MainSection = (typeof MAIN_SECTIONS)[number];
