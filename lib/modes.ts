export type ModeId = "model" | "tech" | "athlete" | "leader";
export type Destination = ModeId | "all-access" | "home" | "contact";

export type Mode = {
  id: ModeId;
  number: string;
  name: string;
  universe: string;
  tagline: string;
  href: string;
  image: string;
  imageAlt: string;
  /** Hex used for inline accents (CSS var --accent is set per page too). */
  accent: string;
  sections: { id: string; label: string }[];
};

export const MODES: Mode[] = [
  {
    id: "model",
    number: "01",
    name: "Model Mode",
    universe: "The Visual Universe",
    tagline: "Fashion campaigns, photography and visual storytelling.",
    href: "/model",
    image: "/images/model/studio-13.webp",
    imageAlt: "Helena in a white shirt and jeans, seated on a wooden chair in a warm-lit studio",
    accent: "#F6F0E7",
    sections: [
      { id: "portfolio", label: "The Portfolio" },
      { id: "behind-the-lens", label: "Behind the Lens" },
      { id: "visual-identity", label: "Visual Identity" },
      { id: "inspirations", label: "Creative Inspirations" },
    ],
  },
  {
    id: "tech",
    number: "02",
    name: "Tech Mode",
    universe: "The Developer Universe",
    tagline: "Projects, stack, AI and a terminal that actually answers.",
    href: "/tech",
    image: "/images/life/lab.webp",
    imageAlt: "Helena smiling in a university computer lab",
    accent: "#A98BCB",
    sections: [
      { id: "dev-lab", label: "Dev Lab" },
      { id: "stack", label: "Tech Stack" },
      { id: "ai-future", label: "AI & Future" },
      { id: "terminal", label: "Terminal" },
      { id: "journey", label: "Professional Journey" },
    ],
  },
  {
    id: "athlete",
    number: "03",
    name: "Athlete Mode",
    universe: "The Competitive Universe",
    tagline: "From volleyball to futevôlei. Can you keep the rally alive?",
    href: "/athlete",
    image: "/images/athlete/header.webp",
    imageAlt: "Helena heading a futevôlei ball on a beach court",
    accent: "#D98A55",
    sections: [
      { id: "player-profile", label: "Player Profile" },
      { id: "my-journey", label: "My Journey" },
      { id: "training-ground", label: "Training Ground" },
      { id: "rally-mode", label: "Rally Mode" },
      { id: "achievements", label: "Achievements" },
    ],
  },
  {
    id: "leader",
    number: "04",
    name: "Leader Mode",
    universe: "The Impact Universe",
    tagline: "Communities, accessibility and technology that opens doors.",
    href: "/leader",
    image: "/images/life/smile.webp",
    imageAlt: "Helena smiling outdoors in a blue striped shirt",
    accent: "#C66B4E",
    sections: [
      { id: "leadership-journey", label: "Leadership Journey" },
      { id: "aws-community", label: "AWS Community" },
      { id: "accessibility-lab", label: "Accessibility Lab" },
      { id: "women-in-tech", label: "Women in Tech" },
      { id: "impact-ideas", label: "Impact & Ideas" },
    ],
  },
];

export const MODE_BY_ID = Object.fromEntries(MODES.map((m) => [m.id, m])) as Record<ModeId, Mode>;

export function destinationHref(dest: Destination): string {
  if (dest === "home") return "/";
  if (dest === "all-access") return "/all-access";
  if (dest === "contact") return "/contact";
  return MODE_BY_ID[dest].href;
}

export function destinationFromPath(pathname: string): Destination {
  const seg = pathname.split("/")[1] ?? "";
  if (seg === "") return "home";
  if (seg === "all-access" || seg === "contact") return seg;
  if (seg in MODE_BY_ID) return seg as ModeId;
  return "home";
}
