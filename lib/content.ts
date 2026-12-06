/**
 * Single source of truth for everything the site says about Helena.
 *
 * Rules (from Helena):
 *  - Only real, verified facts. Never invent experience, projects, results or titles.
 *  - Anything not provided yet is a clearly marked placeholder (`placeholder: true`).
 *  - Public contacts: LinkedIn, GitHub, Instagram. No e-mail, no phone, no TikTok.
 */

export const PROFILE = {
  name: "Helena Trombetta",
  handle: "helenadntt",
  location: "João Pessoa, PB — Brazil",
  role: "Computer Science student · Software Development Intern",
  shortBio:
    "Computer Science student at UNIESP and software development intern at IKLI Tecnologia. I care about data, AI, back-end systems and technology that adapts to people — and I play futevôlei whenever the sand allows.",
  status: "Building at IKLI Tecnologia",
  languages: ["Portuguese — native", "English — advanced", "Spanish — basic"],
};

export const SOCIALS = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/helenadntt", handle: "in/helenadntt" },
  { id: "github", label: "GitHub", href: "https://github.com/helenadntt", handle: "@helenadntt" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/helenadntt", handle: "@helenadntt" },
] as const;

/* ------------------------------------------------------------------ */
/* Roles (all confirmed by Helena)                                     */
/* ------------------------------------------------------------------ */
export const ROLES = [
  { title: "Computer Science", org: "UNIESP", kind: "Education", note: "Bachelor's degree · expected 2029" },
  { title: "Software Development Intern", org: "IKLI Tecnologia", kind: "Work", note: "Current" },
  { title: "AWS Student Builder Group Leader", org: "AWS Student Builder Group", kind: "Community", note: "Current" },
  { title: "Academic Monitor — Differential & Integral Calculus I", org: "UNIESP", kind: "Teaching", note: "Current" },
  {
    title: "Director of Members",
    org: "Academic League of Assistive Technology & Accessibility",
    kind: "Leadership",
    note: "Current",
  },
  { title: "Class Representative", org: "UNIESP", kind: "Leadership", note: "Since the first semester" },
];

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */
export type TimelineItem = {
  when: string;
  title: string;
  org: string;
  kind: "education" | "teaching" | "work" | "community" | "leadership" | "event";
  description: string;
};

export const TIMELINE: TimelineItem[] = [
  {
    when: "1st semester",
    title: "Started Computer Science",
    org: "UNIESP",
    kind: "education",
    description: "Joined the Computer Science program — and volunteered as class representative right away.",
  },
  {
    when: "2025",
    title: "INOVA UNIESP",
    org: "Academic event · 30h",
    kind: "event",
    description: "Workshop on Prompt Engineering and Data Analytics with Python.",
  },
  {
    when: "2025.2",
    title: "Monitor — Technologies for Front-End",
    org: "UNIESP · 120h",
    kind: "teaching",
    description: "Helped students with HTML, CSS and JavaScript: building interfaces, debugging and programming logic.",
  },
  {
    when: "2026.1",
    title: "Monitor — Introduction to Programming",
    org: "UNIESP · 120h",
    kind: "teaching",
    description: "Supported students learning Python: algorithms, logic, finding and fixing errors.",
  },
  {
    when: "Now",
    title: "Monitor — Differential & Integral Calculus I",
    org: "UNIESP",
    kind: "teaching",
    description: "From code to calculus: helping classmates with limits, derivatives and integrals.",
  },
  {
    when: "Now",
    title: "Software Development Intern",
    org: "IKLI Tecnologia",
    kind: "work",
    description: "Building software in a real product environment.",
  },
  {
    when: "Now",
    title: "AWS Student Builder Group Leader",
    org: "AWS Student Builder Group",
    kind: "community",
    description: "Leading a student community that learns and builds with cloud technology.",
  },
  {
    when: "Now",
    title: "Director of Members",
    org: "Academic League of Assistive Technology & Accessibility",
    kind: "leadership",
    description: "Taking care of the people side of a league focused on accessibility and assistive technology.",
  },
];

export const RECOMMENDATION = {
  quote:
    "Helena possui sólida experiência em HTML, CSS e JavaScript, destacando-se pelo domínio técnico e pela capacidade de resolver problemas com autonomia.",
  translation:
    "Helena has solid experience with HTML, CSS and JavaScript, standing out for her technical command and her ability to solve problems autonomously.",
  author: "Professor · Technologies for Front-End, UNIESP",
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */
export type ProjectCategory = "Front-End" | "Back-End" | "AI" | "Data" | "Creative Coding";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  status: "Live" | "Building" | "Exploration" | "Loading";
  categories: ProjectCategory[];
  stack: string[];
  purpose: string;
  problem: string;
  process: string;
  contribution: string;
  repo?: string;
  live?: string;
  placeholder?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "helena-exe",
    title: "HELENA.EXE",
    subtitle: "This portfolio — a multi-career interactive universe.",
    status: "Live",
    categories: ["Front-End", "Creative Coding"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Canvas API"],
    purpose: "Show who I am and what I can build, in one explorable product instead of a static résumé.",
    problem:
      "A traditional portfolio flattens people into a list. I wanted visitors to choose which side of me to explore — and to play while doing it.",
    process:
      "Designed a shared design system with per-mode accents, a global experience store persisted in localStorage, a canvas game loop with progressive difficulty, and a terminal parser with history and autocomplete.",
    contribution: "Concept, design direction, content and development.",
    repo: "https://github.com/helenadntt/Portfolio-helenadntt",
    live: "https://helenadntt.vercel.app",
  },
  {
    slug: "construction-os",
    title: "Construction OS",
    subtitle: "Organizing the chaos behind construction.",
    status: "Building",
    categories: ["Back-End", "Data", "Front-End"],
    stack: ["Next.js", "Back-end", "Relational data"],
    purpose: "A management platform that brings finances, materials, teams, suppliers and schedules into one place.",
    problem: "Construction management is usually split across spreadsheets, chats and notebooks — and information gets lost.",
    process: "In development. Case study will be published when the first version ships.",
    contribution: "Product idea, data modelling and development.",
  },
  {
    slug: "aquarela-ia",
    title: "Aquarela IA",
    subtitle: "Technology that adapts to people.",
    status: "Exploration",
    categories: ["AI"],
    stack: ["AI", "Accessibility research"],
    purpose:
      "An academic concept exploring how Artificial Intelligence could create more adaptive, human-centered accessibility experiences.",
    problem: "Most digital interfaces expect people to adapt to them — not the other way around.",
    process: "Research and concept stage. Not a finished product.",
    contribution: "Research and concept.",
  },
  {
    slug: "next-case-study",
    title: "Next case study",
    subtitle: "Slot reserved for a data / database project.",
    status: "Loading",
    categories: ["Data"],
    stack: ["SQL", "PostgreSQL"],
    purpose: "Loading the next case study…",
    problem: "—",
    process: "—",
    contribution: "—",
    placeholder: true,
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ["Front-End", "Back-End", "AI", "Data", "Creative Coding"];

/* ------------------------------------------------------------------ */
/* Tech stack (from Helena's CV)                                        */
/* ------------------------------------------------------------------ */
export const STACK: { group: string; items: { name: string; note: string; stage: "Using" | "Learning" }[] }[] = [
  {
    group: "Languages",
    items: [
      { name: "Python", note: "logic · data structures · data", stage: "Using" },
      { name: "Java", note: "object-oriented programming", stage: "Using" },
      { name: "JavaScript", note: "web interfaces", stage: "Using" },
      { name: "TypeScript", note: "this portfolio", stage: "Learning" },
      { name: "SQL", note: "queries · modelling", stage: "Using" },
    ],
  },
  {
    group: "Back-End",
    items: [
      { name: "Spring Boot", note: "REST APIs", stage: "Using" },
      { name: "REST APIs", note: "design & consumption", stage: "Using" },
      { name: "OOP", note: "design fundamentals", stage: "Using" },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "PostgreSQL", note: "relational databases", stage: "Using" },
      { name: "Data modelling", note: "entities · relations", stage: "Using" },
      { name: "Google Colab", note: "notebooks · analysis", stage: "Using" },
    ],
  },
  {
    group: "Front-End",
    items: [
      { name: "HTML & CSS", note: "web foundations", stage: "Using" },
      { name: "React / Next.js", note: "web applications", stage: "Learning" },
      { name: "Tailwind CSS", note: "design systems", stage: "Learning" },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Git & GitHub", note: "version control", stage: "Using" },
      { name: "VS Code", note: "daily driver", stage: "Using" },
      { name: "Figma", note: "interfaces", stage: "Using" },
    ],
  },
];

export const FOUNDATIONS = ["Data Structures", "Algorithms", "Programming Logic", "OOP", "Software Engineering fundamentals"];

/* ------------------------------------------------------------------ */
/* Character profile — playful, not measured                           */
/* ------------------------------------------------------------------ */
export const ATTRIBUTES = [
  { name: "Curiosity", value: 96, flavor: "Opens every tab. Reads every doc." },
  { name: "Creativity", value: 90, flavor: "Turned a résumé into a game." },
  { name: "Adaptability", value: 88, flavor: "Python → Java → Calculus → sand." },
  { name: "Competitive spirit", value: 94, flavor: "Will ask for a rematch." },
  { name: "Problem-solving", value: 91, flavor: "Debugs other people's code for fun (and as a monitor)." },
  { name: "Leadership", value: 89, flavor: "Class rep since day one." },
];

/* Facts revealed on the interactive portrait (all true). */
export const PORTRAIT_FACTS = [
  { x: 48, y: 18, label: "The hair", text: "Natural red curls. Yes, they are always this big." },
  { x: 30, y: 52, label: "The hands", text: "Same hands that write Java and explain integrals as a Calculus I monitor." },
  { x: 66, y: 70, label: "The posture", text: "Competitive by default. Started in volleyball, now plays futevôlei." },
  { x: 55, y: 40, label: "The voice", text: "Speaks Portuguese, advanced English and some Spanish." },
];

/* ------------------------------------------------------------------ */
/* Athlete — real milestones still to be provided by Helena            */
/* ------------------------------------------------------------------ */
export const ATHLETE_JOURNEY = [
  {
    phase: "Origin",
    title: "Volleyball",
    text: "Where the competitive side started.",
    placeholder: "PLACEHOLDER — Helena: when and where you started, what position you played.",
  },
  {
    phase: "Switch",
    title: "Discovering futevôlei",
    text: "Hands off the ball. Feet, chest and head only.",
    placeholder: "PLACEHOLDER — Helena: how and when you discovered futevôlei.",
  },
  {
    phase: "Now",
    title: "Training & competing",
    text: "Sand, discipline and a lot of repetitions.",
    placeholder: "PLACEHOLDER — Helena: current routine, team or competitions.",
  },
];

/** Real sporting milestones, as sent by Helena. Add `year` when known — never invent. */
export const SPORT_MILESTONES: { place: string; title: string; detail: string; year?: string }[] = [
  { place: "1st", year: "2025", title: "1º Circuito Rei do Shark", detail: "Champion · Women's B+C" },
  { place: "2nd", year: "2026", title: "Circuito Rei do Shark", detail: "Runner-up · Women's B+C" },
  { place: "3rd", year: "2026", title: "Torneio Redinha Point", detail: "Third place · Mixed" },
];

/* ------------------------------------------------------------------ */
/* Leader mode                                                          */
/* ------------------------------------------------------------------ */
export const IMPACT_IDEAS = [
  {
    title: "Accessible-by-default student projects",
    text: "Idea: checklists and peer reviews so every project built in class considers accessibility from the first commit.",
  },
  {
    title: "Cloud study groups",
    text: "Idea: hands-on study tracks inside the AWS Student Builder Group for students taking their first steps in cloud.",
  },
  {
    title: "Monitoring as a bridge",
    text: "Idea: connecting monitors from different subjects so students see how math, logic and code connect.",
  },
];

/**
 * Women in Tech — written by Helena (final text, approved for publishing).
 * kind: "lead" = opening line, "emphasis" = highlighted paragraph, "closing" = sign-off.
 */
export const WOMEN_IN_TECH: { kind: "lead" | "body" | "emphasis" | "closing"; text: string }[] = [
  { kind: "lead", text: "I want to see more women taking up space." },
  { kind: "body", text: "Not because we need to prove that we belong, but because we should never have to question whether we do." },
  {
    kind: "body",
    text: "For a long time, I've found myself in environments where women are the minority. In technology, in sports, in leadership positions. And throughout this journey, I've learned that sometimes being present is already a statement. But presence alone isn't where we should stop.",
  },
  {
    kind: "body",
    text: "We need women asking questions, sharing ideas, leading projects, making decisions, taking risks, making mistakes, and building things of their own.",
  },
  {
    kind: "body",
    text: "We need women who aren't afraid to be ambitious, who don't wait until they feel completely ready to apply for that opportunity, take that position, or speak up in a room full of people.",
  },
  {
    kind: "body",
    text: "I've learned that being a woman in these spaces can sometimes mean having to constantly show what you're capable of. But I don't want that to be something we simply accept. I want the women who come after us to have more opportunities, more support, and fewer barriers to overcome.",
  },
  {
    kind: "body",
    text: "I want us to create opportunities for one another. To recommend each other, celebrate each other's achievements, share what we know, and make room for more women to grow.",
  },
  { kind: "body", text: "And, most importantly, I want us to stop treating other women's success as competition." },
  {
    kind: "body",
    text: "There is room for more than one woman at the table. There is room for different personalities, different backgrounds, different ambitions, and different ways of making an impact.",
  },
  {
    kind: "body",
    text: "So, to every woman reading this: take the opportunity, apply for the position, share your ideas, start the project, raise your hand, and don't make yourself smaller to make other people comfortable.",
  },
  { kind: "body", text: "You don't have to fit the stereotype to belong in the room." },
  {
    kind: "emphasis",
    text: "I don't just want to be part of these spaces. I want to help make them easier for the women who come after me to enter, stay, lead, and thrive.",
  },
  { kind: "closing", text: "That's what being a woman in tech means to me." },
];
