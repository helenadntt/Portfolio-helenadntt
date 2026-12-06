/**
 * Single source of truth for everything the site says about Helena — in English and Portuguese.
 * L("english", "português") holds both versions; plain strings are used for proper nouns.
 *
 * Rules (from Helena):
 *  - Only real, verified facts. Never invent experience, projects, results or titles.
 *  - Anything not provided yet shows a "loading…" state (`placeholder: true`).
 *  - Public contacts: LinkedIn, GitHub, Instagram. No e-mail, no phone, no TikTok.
 */

import { L, type Txt } from "./i18n";

export const PROFILE = {
  name: "Helena Trombetta",
  handle: "helenadntt",
  location: L("João Pessoa, PB — Brazil", "João Pessoa, PB — Brasil"),
  city: "João Pessoa, PB",
  role: L("Computer Science student · Software Development Intern", "Estudante de Ciência da Computação · Estagiária de Desenvolvimento"),
  shortBio: L(
    "Computer Science student at UNIESP and software development intern at IKLI Tecnologia. I care about data, AI, back-end systems and technology that adapts to people — and I play futevôlei whenever the sand allows.",
    "Estudante de Ciência da Computação na UNIESP e estagiária de desenvolvimento na IKLI Tecnologia. Gosto de dados, IA, back-end e tecnologia que se adapta às pessoas — e jogo futevôlei sempre que a areia deixa.",
  ),
  status: L("Building at IKLI Tecnologia", "Construindo na IKLI Tecnologia"),
  languages: [L("Portuguese — native", "Português — nativo"), L("English — advanced", "Inglês — avançado"), L("Spanish — basic", "Espanhol — básico")],
};

export const SOCIALS = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/helenadntt", handle: "in/helenadntt" },
  { id: "github", label: "GitHub", href: "https://github.com/helenadntt", handle: "@helenadntt" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/helenadntt", handle: "@helenadntt" },
] as const;

/* ------------------------------------------------------------------ */
/* Roles (all confirmed by Helena)                                     */
/* ------------------------------------------------------------------ */
export const ROLES: { title: Txt; org: Txt; kind: Txt; note: Txt }[] = [
  { title: L("Computer Science", "Ciência da Computação"), org: "UNIESP", kind: L("Education", "Formação"), note: L("Bachelor's degree · expected 2029", "Bacharelado · previsão 2029") },
  { title: L("Software Development Intern", "Estagiária de Desenvolvimento"), org: "IKLI Tecnologia", kind: L("Work", "Trabalho"), note: L("Current", "Atual") },
  { title: L("AWS Student Builder Group Leader", "Líder do AWS Student Builder Group"), org: "AWS Student Builder Group", kind: L("Community", "Comunidade"), note: L("Current", "Atual") },
  {
    title: L("Academic Monitor — Differential & Integral Calculus I", "Monitora — Cálculo Diferencial e Integral I"),
    org: "UNIESP",
    kind: L("Teaching", "Monitoria"),
    note: L("Current", "Atual"),
  },
  {
    title: L("Director of Members", "Diretora de Membros"),
    org: L("Academic League of Assistive Technology & Accessibility", "Liga Acadêmica de Tecnologia Assistiva e Acessibilidade"),
    kind: L("Leadership", "Liderança"),
    note: L("Current", "Atual"),
  },
  { title: L("Class Representative", "Representante de Turma"), org: "UNIESP", kind: L("Leadership", "Liderança"), note: L("Since the first semester", "Desde o primeiro período") },
];

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */
export type TimelineItem = {
  when: Txt;
  title: Txt;
  org: Txt;
  kind: "education" | "teaching" | "work" | "community" | "leadership" | "event";
  description: Txt;
};

const NOW = L("Now", "Agora");

export const TIMELINE: TimelineItem[] = [
  {
    when: L("1st semester", "1º período"),
    title: L("Started Computer Science", "Início em Ciência da Computação"),
    org: "UNIESP",
    kind: "education",
    description: L(
      "Joined the Computer Science program — and volunteered as class representative right away.",
      "Entrei em Ciência da Computação — e já me candidatei a representante de turma.",
    ),
  },
  {
    when: "2025",
    title: "INOVA UNIESP",
    org: L("Academic event · 30h", "Evento acadêmico · 30h"),
    kind: "event",
    description: L("Workshop on Prompt Engineering and Data Analytics with Python.", "Workshop de Prompt Engineering e Data Analytics com Python."),
  },
  {
    when: "2025.2",
    title: L("Monitor — Technologies for Front-End", "Monitora — Tecnologias para Front-End"),
    org: "UNIESP · 120h",
    kind: "teaching",
    description: L(
      "Helped students with HTML, CSS and JavaScript: building interfaces, debugging and programming logic.",
      "Ajudei estudantes com HTML, CSS e JavaScript: construção de interfaces, depuração e lógica de programação.",
    ),
  },
  {
    when: "2026.1",
    title: L("Monitor — Introduction to Programming", "Monitora — Introdução à Programação"),
    org: "UNIESP · 120h",
    kind: "teaching",
    description: L(
      "Supported students learning Python: algorithms, logic, finding and fixing errors.",
      "Apoiei estudantes aprendendo Python: algoritmos, lógica, encontrar e corrigir erros.",
    ),
  },
  {
    when: NOW,
    title: L("Monitor — Differential & Integral Calculus I", "Monitora — Cálculo Diferencial e Integral I"),
    org: "UNIESP",
    kind: "teaching",
    description: L(
      "From code to calculus: helping classmates with limits, derivatives and integrals.",
      "Do código ao cálculo: ajudando colegas com limites, derivadas e integrais.",
    ),
  },
  {
    when: NOW,
    title: L("Software Development Intern", "Estagiária de Desenvolvimento"),
    org: "IKLI Tecnologia",
    kind: "work",
    description: L("Building software in a real product environment.", "Desenvolvendo software num ambiente real de produto."),
  },
  {
    when: NOW,
    title: L("AWS Student Builder Group Leader", "Líder do AWS Student Builder Group"),
    org: "AWS Student Builder Group",
    kind: "community",
    description: L(
      "Leading a student community that learns and builds with cloud technology.",
      "Liderando uma comunidade de estudantes que aprende e constrói com tecnologia em nuvem.",
    ),
  },
  {
    when: NOW,
    title: L("Director of Members", "Diretora de Membros"),
    org: L("Academic League of Assistive Technology & Accessibility", "Liga Acadêmica de Tecnologia Assistiva e Acessibilidade"),
    kind: "leadership",
    description: L(
      "Taking care of the people side of a league focused on accessibility and assistive technology.",
      "Cuidando das pessoas de uma liga focada em acessibilidade e tecnologia assistiva.",
    ),
  },
];

export const RECOMMENDATION = {
  quote:
    "Helena possui sólida experiência em HTML, CSS e JavaScript, destacando-se pelo domínio técnico e pela capacidade de resolver problemas com autonomia.",
  translation:
    "Helena has solid experience with HTML, CSS and JavaScript, standing out for her technical command and her ability to solve problems autonomously.",
  author: L("Professor · Technologies for Front-End, UNIESP", "Professor · Tecnologias para Front-End, UNIESP"),
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */
export type ProjectCategory = "Front-End" | "Back-End" | "AI" | "Data" | "Creative Coding";

export const CATEGORY_LABEL: Record<ProjectCategory, Txt> = {
  "Front-End": "Front-End",
  "Back-End": "Back-End",
  AI: L("AI", "IA"),
  Data: L("Data", "Dados"),
  "Creative Coding": "Creative Coding",
};

export type ProjectStatus = "Live" | "Building" | "Exploration" | "Loading";
export const STATUS_LABEL: Record<ProjectStatus, Txt> = {
  Live: L("Live", "No ar"),
  Building: L("Building", "Em construção"),
  Exploration: L("Exploration", "Exploração"),
  Loading: "Loading",
};

export type Project = {
  slug: string;
  title: Txt;
  subtitle: Txt;
  status: ProjectStatus;
  categories: ProjectCategory[];
  stack: string[];
  purpose: Txt;
  problem: Txt;
  process: Txt;
  contribution: Txt;
  repo?: string;
  live?: string;
  placeholder?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "helena-exe",
    title: "HELENA.EXE",
    subtitle: L("This portfolio — a multi-career interactive universe.", "Este portfólio — um universo interativo de várias carreiras."),
    status: "Live",
    categories: ["Front-End", "Creative Coding"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Canvas API"],
    purpose: L(
      "Show who I am and what I can build, in one explorable product instead of a static résumé.",
      "Mostrar quem eu sou e o que sei construir, num produto explorável em vez de um currículo estático.",
    ),
    problem: L(
      "A traditional portfolio flattens people into a list. I wanted visitors to choose which side of me to explore — and to play while doing it.",
      "Um portfólio tradicional reduz a pessoa a uma lista. Eu queria que o visitante escolhesse qual lado meu explorar — e jogasse no caminho.",
    ),
    process: L(
      "Designed a shared design system with per-mode accents, a global experience store persisted in localStorage, a canvas game loop with progressive difficulty, a terminal parser with history and autocomplete, and PT/EN routing.",
      "Criei um design system com acentos por modo, um store global de experiência salvo em localStorage, um game loop em canvas com dificuldade progressiva, um parser de terminal com histórico e autocomplete, e rotas PT/EN.",
    ),
    contribution: L("Concept, design direction, content and development.", "Conceito, direção de design, conteúdo e desenvolvimento."),
    repo: "https://github.com/helenadntt/Portfolio-helenadntt",
    live: "https://helenadntt.vercel.app",
  },
  {
    slug: "construction-os",
    title: "Construction OS",
    subtitle: L("Organizing the chaos behind construction.", "Organizando o caos por trás da construção civil."),
    status: "Building",
    categories: ["Back-End", "Data", "Front-End"],
    stack: ["Next.js", "Back-end", "Relational data"],
    purpose: L(
      "A management platform that brings finances, materials, teams, suppliers and schedules into one place.",
      "Uma plataforma de gestão que reúne finanças, materiais, equipes, fornecedores e cronogramas num só lugar.",
    ),
    problem: L(
      "Construction management is usually split across spreadsheets, chats and notebooks — and information gets lost.",
      "A gestão de obras costuma ficar espalhada entre planilhas, conversas e cadernos — e a informação se perde.",
    ),
    process: L(
      "In development. Case study will be published when the first version ships.",
      "Em desenvolvimento. O case será publicado quando a primeira versão sair.",
    ),
    contribution: L("Product idea, data modelling and development.", "Ideia do produto, modelagem de dados e desenvolvimento."),
  },
  {
    slug: "aquarela-ia",
    title: "Aquarela IA",
    subtitle: L("Technology that adapts to people.", "Tecnologia que se adapta às pessoas."),
    status: "Exploration",
    categories: ["AI"],
    stack: ["AI", "Accessibility research"],
    purpose: L(
      "An academic concept exploring how Artificial Intelligence could create more adaptive, human-centered accessibility experiences.",
      "Um conceito acadêmico que explora como a Inteligência Artificial pode criar experiências de acessibilidade mais adaptativas e centradas nas pessoas.",
    ),
    problem: L(
      "Most digital interfaces expect people to adapt to them — not the other way around.",
      "A maioria das interfaces espera que as pessoas se adaptem a elas — e não o contrário.",
    ),
    process: L("Research and concept stage. Not a finished product.", "Fase de pesquisa e conceito. Não é um produto pronto."),
    contribution: L("Research and concept.", "Pesquisa e conceito."),
  },
  {
    slug: "next-case-study",
    title: L("Next case study", "Próximo case"),
    subtitle: L("Slot reserved for a data / database project.", "Espaço reservado para um projeto de dados / banco de dados."),
    status: "Loading",
    categories: ["Data"],
    stack: ["SQL", "PostgreSQL"],
    purpose: L("Loading the next case study…", "Carregando o próximo case…"),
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
export type Stage = "Using" | "Learning";
export const STAGE_LABEL: Record<Stage, Txt> = { Using: L("Using", "Uso"), Learning: L("Learning", "Aprendendo") };

export const STACK: { group: Txt; items: { name: Txt; note: Txt; stage: Stage }[] }[] = [
  {
    group: L("Languages", "Linguagens"),
    items: [
      { name: "Python", note: L("logic · data structures · data", "lógica · estruturas de dados · dados"), stage: "Using" },
      { name: "Java", note: L("object-oriented programming", "programação orientada a objetos"), stage: "Using" },
      { name: "JavaScript", note: L("web interfaces", "interfaces web"), stage: "Using" },
      { name: "TypeScript", note: L("this portfolio", "este portfólio"), stage: "Learning" },
      { name: "SQL", note: L("queries · modelling", "consultas · modelagem"), stage: "Using" },
    ],
  },
  {
    group: "Back-End",
    items: [
      { name: "Spring Boot", note: "REST APIs", stage: "Using" },
      { name: "REST APIs", note: L("design & consumption", "criação e consumo"), stage: "Using" },
      { name: L("OOP", "POO"), note: L("design fundamentals", "fundamentos de design"), stage: "Using" },
    ],
  },
  {
    group: L("Data", "Dados"),
    items: [
      { name: "PostgreSQL", note: L("relational databases", "bancos relacionais"), stage: "Using" },
      { name: L("Data modelling", "Modelagem de dados"), note: L("entities · relations", "entidades · relacionamentos"), stage: "Using" },
      { name: "Google Colab", note: L("notebooks · analysis", "notebooks · análise"), stage: "Using" },
    ],
  },
  {
    group: "Front-End",
    items: [
      { name: "HTML & CSS", note: L("web foundations", "base da web"), stage: "Using" },
      { name: "React / Next.js", note: L("web applications", "aplicações web"), stage: "Learning" },
      { name: "Tailwind CSS", note: "design systems", stage: "Learning" },
    ],
  },
  {
    group: L("Tools", "Ferramentas"),
    items: [
      { name: "Git & GitHub", note: L("version control", "controle de versão"), stage: "Using" },
      { name: "VS Code", note: L("daily driver", "uso diário"), stage: "Using" },
      { name: "Figma", note: L("interfaces", "interfaces"), stage: "Using" },
    ],
  },
];

export const FOUNDATIONS: Txt[] = [
  L("Data Structures", "Estruturas de Dados"),
  L("Algorithms", "Algoritmos"),
  L("Programming Logic", "Lógica de Programação"),
  L("OOP", "POO"),
  L("Software Engineering fundamentals", "Fundamentos de Engenharia de Software"),
];

/* ------------------------------------------------------------------ */
/* Character profile — playful, not measured                           */
/* ------------------------------------------------------------------ */
export const ATTRIBUTES: { name: Txt; value: number; flavor: Txt }[] = [
  { name: L("Curiosity", "Curiosidade"), value: 96, flavor: L("Opens every tab. Reads every doc.", "Abre todas as abas. Lê toda a documentação.") },
  { name: L("Creativity", "Criatividade"), value: 90, flavor: L("Turned a résumé into a game.", "Transformou um currículo num jogo.") },
  { name: L("Adaptability", "Adaptabilidade"), value: 88, flavor: L("Python → Java → Calculus → sand.", "Python → Java → Cálculo → areia.") },
  { name: L("Competitive spirit", "Espírito competitivo"), value: 94, flavor: L("Will ask for a rematch.", "Vai pedir revanche.") },
  {
    name: L("Problem-solving", "Resolução de problemas"),
    value: 91,
    flavor: L("Debugs other people's code for fun (and as a monitor).", "Depura o código dos outros por diversão (e como monitora)."),
  },
  { name: L("Leadership", "Liderança"), value: 89, flavor: L("Class rep since day one.", "Representante de turma desde o primeiro dia.") },
];

/* Facts revealed on the interactive portrait (all true). */
export const PORTRAIT_FACTS: { x: number; y: number; label: Txt; text: Txt }[] = [
  { x: 48, y: 18, label: L("The hair", "O cabelo"), text: L("Natural red curls. Yes, they are always this big.", "Cachos ruivos naturais. Sim, eles são sempre desse tamanho.") },
  {
    x: 30,
    y: 52,
    label: L("The hands", "As mãos"),
    text: L("Same hands that write Java and explain integrals as a Calculus I monitor.", "As mesmas mãos que escrevem Java e explicam integrais como monitora de Cálculo I."),
  },
  {
    x: 66,
    y: 70,
    label: L("The posture", "A postura"),
    text: L("Competitive by default. Started in volleyball, now plays futevôlei.", "Competitiva por padrão. Começou no vôlei, hoje joga futevôlei."),
  },
  { x: 55, y: 40, label: L("The voice", "A voz"), text: L("Speaks Portuguese, advanced English and some Spanish.", "Fala português, inglês avançado e um pouco de espanhol.") },
];

/* ------------------------------------------------------------------ */
/* Athlete                                                              */
/* ------------------------------------------------------------------ */
export const ATHLETE_JOURNEY: { phase: Txt; title: Txt; text: Txt }[] = [
  { phase: L("Origin", "Origem"), title: L("Volleyball", "Vôlei"), text: L("Where the competitive side started.", "Onde o lado competitivo começou.") },
  {
    phase: L("Switch", "Virada"),
    title: L("Discovering futevôlei", "Descobrindo o futevôlei"),
    text: L("Hands off the ball. Feet, chest and head only.", "Sem as mãos. Só pé, peito e cabeça."),
  },
  { phase: NOW, title: L("Training & competing", "Treinando e competindo"), text: L("Sand, discipline and a lot of repetitions.", "Areia, disciplina e muita repetição.") },
];

/** Real sporting milestones, as sent by Helena. Never invent. */
export const SPORT_MILESTONES: { place: Txt; title: string; detail: Txt; year?: string }[] = [
  { place: L("1st", "1º"), year: "2025", title: "1º Circuito Rei do Shark", detail: L("Champion · Women's B+C", "Campeã · Feminino B+C") },
  { place: L("2nd", "2º"), year: "2026", title: "Circuito Rei do Shark", detail: L("Runner-up · Women's B+C", "Vice-campeã · Feminino B+C") },
  { place: L("3rd", "3º"), year: "2026", title: "Torneio Redinha Point", detail: L("Third place · Mixed", "Terceiro lugar · Misto") },
];

/* ------------------------------------------------------------------ */
/* Leader mode                                                          */
/* ------------------------------------------------------------------ */
export const IMPACT_IDEAS: { title: Txt; text: Txt }[] = [
  {
    title: L("Accessible-by-default student projects", "Projetos acadêmicos acessíveis por padrão"),
    text: L(
      "Idea: checklists and peer reviews so every project built in class considers accessibility from the first commit.",
      "Ideia: checklists e revisão entre colegas para que todo projeto de sala pense em acessibilidade desde o primeiro commit.",
    ),
  },
  {
    title: L("Cloud study groups", "Grupos de estudo de cloud"),
    text: L(
      "Idea: hands-on study tracks inside the AWS Student Builder Group for students taking their first steps in cloud.",
      "Ideia: trilhas práticas dentro do AWS Student Builder Group para quem está dando os primeiros passos em nuvem.",
    ),
  },
  {
    title: L("Monitoring as a bridge", "Monitoria como ponte"),
    text: L(
      "Idea: connecting monitors from different subjects so students see how math, logic and code connect.",
      "Ideia: conectar monitores de disciplinas diferentes para os estudantes verem como matemática, lógica e código se ligam.",
    ),
  },
];

/**
 * Women in Tech — written by Helena (English original).
 * The Portuguese version is a translation of her text — for her review.
 * kind: "lead" = opening line, "emphasis" = highlighted paragraph, "closing" = sign-off.
 */
export const WOMEN_IN_TECH: { kind: "lead" | "body" | "emphasis" | "closing"; text: Txt }[] = [
  { kind: "lead", text: L("I want to see more women taking up space.", "Eu quero ver mais mulheres ocupando espaços.") },
  {
    kind: "body",
    text: L(
      "Not because we need to prove that we belong, but because we should never have to question whether we do.",
      "Não porque precisamos provar que pertencemos, mas porque nunca deveríamos ter que questionar se pertencemos.",
    ),
  },
  {
    kind: "body",
    text: L(
      "For a long time, I've found myself in environments where women are the minority. In technology, in sports, in leadership positions. And throughout this journey, I've learned that sometimes being present is already a statement. But presence alone isn't where we should stop.",
      "Há muito tempo eu me vejo em ambientes onde as mulheres são minoria. Na tecnologia, no esporte, em cargos de liderança. E ao longo dessa jornada, aprendi que às vezes estar presente já é uma afirmação. Mas a presença, sozinha, não é onde devemos parar.",
    ),
  },
  {
    kind: "body",
    text: L(
      "We need women asking questions, sharing ideas, leading projects, making decisions, taking risks, making mistakes, and building things of their own.",
      "Precisamos de mulheres fazendo perguntas, compartilhando ideias, liderando projetos, tomando decisões, correndo riscos, errando e construindo coisas próprias.",
    ),
  },
  {
    kind: "body",
    text: L(
      "We need women who aren't afraid to be ambitious, who don't wait until they feel completely ready to apply for that opportunity, take that position, or speak up in a room full of people.",
      "Precisamos de mulheres que não tenham medo de ser ambiciosas, que não esperem se sentir totalmente prontas para se candidatar àquela vaga, assumir aquele cargo ou falar numa sala cheia de gente.",
    ),
  },
  {
    kind: "body",
    text: L(
      "I've learned that being a woman in these spaces can sometimes mean having to constantly show what you're capable of. But I don't want that to be something we simply accept. I want the women who come after us to have more opportunities, more support, and fewer barriers to overcome.",
      "Aprendi que ser mulher nesses espaços às vezes significa ter que mostrar o tempo todo do que você é capaz. Mas eu não quero que isso seja algo que a gente simplesmente aceite. Quero que as mulheres que vierem depois de nós tenham mais oportunidades, mais apoio e menos barreiras para superar.",
    ),
  },
  {
    kind: "body",
    text: L(
      "I want us to create opportunities for one another. To recommend each other, celebrate each other's achievements, share what we know, and make room for more women to grow.",
      "Quero que a gente crie oportunidades umas para as outras. Que a gente se indique, celebre as conquistas umas das outras, compartilhe o que sabe e abra espaço para mais mulheres crescerem.",
    ),
  },
  {
    kind: "body",
    text: L(
      "And, most importantly, I want us to stop treating other women's success as competition.",
      "E, acima de tudo, quero que a gente pare de tratar o sucesso de outras mulheres como competição.",
    ),
  },
  {
    kind: "body",
    text: L(
      "There is room for more than one woman at the table. There is room for different personalities, different backgrounds, different ambitions, and different ways of making an impact.",
      "Tem espaço para mais de uma mulher na mesa. Tem espaço para personalidades diferentes, histórias diferentes, ambições diferentes e jeitos diferentes de causar impacto.",
    ),
  },
  {
    kind: "body",
    text: L(
      "So, to every woman reading this: take the opportunity, apply for the position, share your ideas, start the project, raise your hand, and don't make yourself smaller to make other people comfortable.",
      "Então, para toda mulher que está lendo isto: aproveite a oportunidade, se candidate à vaga, compartilhe suas ideias, comece o projeto, levante a mão e não se diminua para deixar os outros confortáveis.",
    ),
  },
  {
    kind: "body",
    text: L(
      "You don't have to fit the stereotype to belong in the room.",
      "Você não precisa se encaixar no estereótipo para pertencer àquela sala.",
    ),
  },
  {
    kind: "emphasis",
    text: L(
      "I don't just want to be part of these spaces. I want to help make them easier for the women who come after me to enter, stay, lead, and thrive.",
      "Eu não quero só fazer parte desses espaços. Quero ajudar a torná-los mais fáceis para as mulheres que vierem depois de mim entrarem, permanecerem, liderarem e prosperarem.",
    ),
  },
  { kind: "closing", text: L("That's what being a woman in tech means to me.", "É isso que ser uma mulher na tecnologia significa para mim.") },
];
