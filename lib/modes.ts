import { hasLocale, L, type Lang, type Txt } from "./i18n";

export type ModeId = "model" | "tech" | "athlete" | "leader";
export type Destination = ModeId | "all-access" | "home" | "contact" | "cv";

export type Mode = {
  id: ModeId;
  number: string;
  /** Mode names stay in English on purpose (part of the game UI). */
  name: string;
  universe: Txt;
  tagline: Txt;
  path: string;
  image: string;
  imageAlt: Txt;
  accent: string;
  sections: { id: string; label: Txt }[];
};

export const MODES: Mode[] = [
  {
    id: "model",
    number: "01",
    name: "Model Mode",
    universe: L("The Visual Universe", "O Universo Visual"),
    tagline: L("Fashion campaigns, photography and visual storytelling.", "Campanhas, fotografia e narrativa visual."),
    path: "/model",
    image: "/images/model/studio-13.webp",
    imageAlt: L(
      "Helena in a white shirt and jeans, seated on a wooden chair in a warm-lit studio",
      "Helena de camisa branca e jeans, sentada numa cadeira de madeira num estúdio de luz quente",
    ),
    accent: "#F6F0E7",
    sections: [
      { id: "portfolio", label: L("The Portfolio", "O Portfólio") },
      { id: "behind-the-lens", label: L("Behind the Lens", "Bastidores") },
      { id: "visual-identity", label: L("Visual Identity", "Identidade Visual") },
      { id: "inspirations", label: L("Creative Inspirations", "Inspirações Criativas") },
    ],
  },
  {
    id: "tech",
    number: "02",
    name: "Tech Mode",
    universe: L("The Developer Universe", "O Universo Dev"),
    tagline: L("Projects, stack, AI and a terminal that actually answers.", "Projetos, stack, IA e um terminal que responde de verdade."),
    path: "/tech",
    image: "/images/life/lab.webp",
    imageAlt: L("Helena smiling in a university computer lab", "Helena sorrindo num laboratório de informática da faculdade"),
    accent: "#A98BCB",
    sections: [
      { id: "dev-lab", label: "Dev Lab" },
      { id: "stack", label: "Tech Stack" },
      { id: "ai-future", label: L("AI & Future", "IA & Futuro") },
      { id: "terminal", label: "Terminal" },
      { id: "journey", label: L("Professional Journey", "Trajetória Profissional") },
    ],
  },
  {
    id: "athlete",
    number: "03",
    name: "Athlete Mode",
    universe: L("The Competitive Universe", "O Universo Competitivo"),
    tagline: L("From volleyball to futevôlei. Can you keep the rally alive?", "Do vôlei ao futevôlei. Você consegue manter o rally vivo?"),
    path: "/athlete",
    image: "/images/athlete/header.webp",
    imageAlt: L("Helena heading a futevôlei ball on a beach court", "Helena cabeceando a bola numa quadra de futevôlei"),
    accent: "#D98A55",
    sections: [
      { id: "player-profile", label: L("Player Profile", "Perfil da Atleta") },
      { id: "my-journey", label: L("My Journey", "Minha Jornada") },
      { id: "training-ground", label: L("Training Ground", "Treinos") },
      { id: "rally-mode", label: "Rally Mode" },
      { id: "achievements", label: L("Achievements", "Conquistas") },
    ],
  },
  {
    id: "leader",
    number: "04",
    name: "Leader Mode",
    universe: L("The Impact Universe", "O Universo do Impacto"),
    tagline: L("Communities, accessibility and technology that opens doors.", "Comunidades, acessibilidade e tecnologia que abre portas."),
    path: "/leader",
    image: "/images/life/smile.webp",
    imageAlt: L("Helena smiling outdoors in a blue striped shirt", "Helena sorrindo ao ar livre com uma camisa listrada azul"),
    accent: "#C66B4E",
    sections: [
      { id: "leadership-journey", label: L("Leadership Journey", "Jornada de Liderança") },
      { id: "aws-community", label: L("AWS Community", "Comunidade AWS") },
      { id: "accessibility-lab", label: L("Accessibility Lab", "Lab de Acessibilidade") },
      { id: "women-in-tech", label: "Women in Tech" },
      { id: "impact-ideas", label: L("Impact & Ideas", "Impacto & Ideias") },
    ],
  },
];

export const MODE_BY_ID = Object.fromEntries(MODES.map((m) => [m.id, m])) as Record<ModeId, Mode>;

export function destinationPath(dest: Destination): string {
  if (dest === "home") return "";
  if (dest === "all-access") return "/all-access";
  if (dest === "contact") return "/contact";
  if (dest === "cv") return "/cv";
  return MODE_BY_ID[dest].path;
}

export function destinationHref(dest: Destination, lang: Lang): string {
  return `/${lang}${destinationPath(dest)}`;
}

export function destinationFromPath(pathname: string): Destination {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && hasLocale(parts[0])) parts.shift();
  const seg = parts[0] ?? "";
  if (seg === "") return "home";
  if (seg === "all-access" || seg === "contact" || seg === "cv") return seg;
  if (seg in MODE_BY_ID) return seg as ModeId;
  return "home";
}
