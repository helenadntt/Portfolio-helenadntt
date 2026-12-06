import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ModeFooter, ModeHero, ModeSubNav, VisitTracker } from "@/components/experience/ModeShell";
import DevLab from "@/components/tech/DevLab";
import Terminal from "@/components/tech/Terminal";
import NodeNetwork, { type NetNode } from "@/components/ui/NodeNetwork";
import { Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import Recommendations, { NowLearning } from "@/components/ui/Recommendations";
import Timeline from "@/components/ui/Timeline";
import { FOUNDATIONS, RECOMMENDATION, STACK, STAGE_LABEL, TIMELINE } from "@/lib/content";
import { hasLocale, tr, tx, type Lang, type Txt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/tech">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(
    lang,
    "/tech",
    tr(lang, "Tech Mode — The Developer Universe", "Tech Mode — O Universo Dev"),
    tr(
      lang,
      "Helena Trombetta's Dev Lab: projects, case studies, tech stack, AI & accessibility ideas, an interactive terminal and her professional journey.",
      "Dev Lab de Helena Trombetta: projetos, cases, tech stack, ideias de IA e acessibilidade, um terminal interativo e sua trajetória profissional.",
    ),
  );
}

function aiNodes(lang: Lang): NetNode[] {
  const t = (en: string, pt: string) => tr(lang, en, pt);
  return [
    {
      id: "people",
      label: t("People first", "Pessoas primeiro"),
      x: 50,
      y: 50,
      core: true,
      tag: t("core", "núcleo"),
      description: t(
        "Everything in this network starts from the same question: who is this technology for, and does it adapt to them?",
        "Tudo nesta rede começa da mesma pergunta: para quem é esta tecnologia, e ela se adapta a essa pessoa?",
      ),
    },
    {
      id: "ai",
      label: t("Artificial Intelligence", "Inteligência Artificial"),
      x: 22,
      y: 22,
      tag: t("interest", "interesse"),
      description: t(
        "Models that understand context — not to replace people, but to remove barriers between them and what they want to do.",
        "Modelos que entendem contexto — não para substituir pessoas, mas para remover barreiras entre elas e o que querem fazer.",
      ),
    },
    {
      id: "a11y",
      label: t("Accessibility", "Acessibilidade"),
      x: 78,
      y: 22,
      tag: t("interest", "interesse"),
      description: t(
        "Through the Academic League of Assistive Technology & Accessibility, I see every day how much a well-designed interface can include or exclude.",
        "Na Liga Acadêmica de Tecnologia Assistiva e Acessibilidade, vejo todo dia o quanto uma interface bem pensada inclui — ou exclui.",
      ),
    },
    {
      id: "hci",
      label: t("Human-Computer Interaction", "Interação Humano-Computador"),
      x: 84,
      y: 62,
      tag: t("interest", "interesse"),
      description: t(
        "How people actually use technology — the gap between the design in our heads and the one in their hands.",
        "Como as pessoas realmente usam tecnologia — a distância entre o design na nossa cabeça e o que chega nas mãos delas.",
      ),
    },
    {
      id: "adaptive",
      label: t("Adaptive environments", "Ambientes adaptativos"),
      x: 18,
      y: 66,
      tag: t("idea", "ideia"),
      description: t(
        "Interfaces that change font size, contrast, pace or modality based on the person, instead of a one-size-fits-all settings page.",
        "Interfaces que ajustam fonte, contraste, ritmo ou modalidade conforme a pessoa, em vez de uma tela única de configurações.",
      ),
    },
    {
      id: "data",
      label: t("Data", "Dados"),
      x: 40,
      y: 85,
      tag: "skill",
      description: t(
        "Python, SQL and PostgreSQL — the raw material for any model and any good decision.",
        "Python, SQL e PostgreSQL — a matéria-prima de qualquer modelo e de qualquer boa decisão.",
      ),
    },
    {
      id: "impact",
      label: t("Social impact", "Impacto social"),
      x: 66,
      y: 86,
      tag: t("goal", "objetivo"),
      description: t(
        "Technology for social impact: projects that create opportunities for people who are usually left out of the first version.",
        "Tecnologia para impacto social: projetos que abrem oportunidades para quem costuma ficar de fora da primeira versão.",
      ),
    },
    {
      id: "aquarela",
      label: t("Aquarela IA (concept)", "Aquarela IA (conceito)"),
      x: 50,
      y: 14,
      tag: "experimental",
      description: t(
        "An academic concept exploring how AI could create adaptive, human-centered accessibility experiences. Research stage — not a finished product.",
        "Um conceito acadêmico que explora como a IA pode criar experiências de acessibilidade adaptativas e centradas nas pessoas. Fase de pesquisa — não é um produto pronto.",
      ),
    },
  ];
}

const AI_EDGES: [string, string][] = [
  ["people", "ai"],
  ["people", "a11y"],
  ["people", "hci"],
  ["people", "adaptive"],
  ["people", "impact"],
  ["ai", "adaptive"],
  ["ai", "data"],
  ["a11y", "hci"],
  ["a11y", "impact"],
  ["aquarela", "ai"],
  ["aquarela", "a11y"],
  ["data", "impact"],
  ["hci", "adaptive"],
];

export default async function TechPage({ params }: PageProps<"/[lang]/tech">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (en: string, pt: string) => tr(lang, en, pt);
  const x = (v: Txt) => tx(lang, v);

  return (
    <div data-mode="tech">
      <VisitTracker section="tech" />
      <ModeHero
        mode="tech"
        aside={
          <div className="relative mx-auto w-full max-w-xs">
            <div className="overflow-hidden rounded-2xl border border-lavender/30 bg-[#141011]">
              <div className="flex items-center gap-1.5 border-b border-cream/10 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-orange" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-lavender" aria-hidden />
                <span className="ml-2 font-mono text-[10px] text-cream/50">webcam.feed</span>
              </div>
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/life/lab.webp"
                  alt={t("Helena in a university computer lab", "Helena num laboratório de informática da faculdade")}
                  fill
                  preload
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="glass absolute -bottom-6 -left-8 rounded-xl px-4 py-3 font-mono text-[11px] leading-5">
              <p className="text-lavender">$ status</p>
              <p className="text-cream/75">{t("intern @ IKLI Tecnologia", "estagiária @ IKLI Tecnologia")}</p>
              <p className="text-cream/75">{t("focus: data · AI · back-end", "foco: dados · IA · back-end")}</p>
            </div>
          </div>
        }
      >
        <p className="mt-8 max-w-xl text-lg leading-8 text-cream/70">
          {t(
            "A digital laboratory. Projects, the tools behind them, the ideas I keep coming back to — and a terminal that actually answers.",
            "Um laboratório digital. Projetos, as ferramentas por trás deles, as ideias que não saem da minha cabeça — e um terminal que responde de verdade.",
          )}
        </p>
      </ModeHero>
      <ModeSubNav mode="tech" />

      <main id="main">
        <Section id="dev-lab">
          <SectionHeader
            id="dev-lab-title"
            kicker="01 / Dev Lab"
            title={t("Things I build", "Coisas que construo")}
            accent={t("(and debug).", "(e depuro).")}
            intro={t(
              "Real projects only. Click a window to open its case study. Slots still loading are filled as projects ship.",
              "Só projetos reais. Clique numa janela para abrir o case. Os espaços carregando são preenchidos conforme os projetos saem.",
            )}
          />
          <DevLab />
        </Section>

        <Section id="stack">
          <SectionHeader
            id="stack-title"
            kicker="02 / Tech Stack"
            title={t("The toolbox", "A caixa de ferramentas")}
            intro={t(
              "What I use today and what I'm actively learning. No fake percentage bars — just honest status.",
              "O que eu uso hoje e o que estou aprendendo. Sem barrinhas de porcentagem inventadas — só status real.",
            )}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STACK.map((g, gi) => (
              <Reveal key={x(g.group)} delay={gi * 0.05} className="glass rounded-3xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lavender">{x(g.group)}</p>
                <ul className="mt-4 space-y-3">
                  {g.items.map((it) => (
                    <li key={x(it.name)} className="flex items-start justify-between gap-3">
                      <span>
                        <span className="block font-bold">{x(it.name)}</span>
                        <span className="block text-xs text-cream/50">{x(it.note)}</span>
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                          it.stage === "Using" ? "bg-lavender/15 text-lavender" : "border border-dashed border-cream/25 text-cream/60"
                        }`}
                      >
                        {x(STAGE_LABEL[it.stage])}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <Reveal className="rounded-3xl border border-dashed border-cream/15 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/50">{t("Foundations", "Fundamentos")}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {FOUNDATIONS.map((f) => {
                  const label = x(f);
                  return (
                    <li key={label} className="rounded-full bg-cream/5 px-3 py-1.5 text-sm text-cream/75">
                      {label}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
          <div className="mt-20 grid gap-8 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)]">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-accent">{t("Now learning", "Aprendendo agora")}</p>
              <NowLearning />
            </div>
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-accent">{t("What I'd tell you to learn", "O que eu recomendaria aprender")}</p>
              <Recommendations categories={["languages"]} />
            </div>
          </div>
        </Section>

        <Section id="ai-future">
          <SectionHeader
            id="ai-future-title"
            kicker={t("03 / AI & Future", "03 / IA & Futuro")}
            title={t("Neural network", "Rede neural")}
            accent={t("of ideas.", "de ideias.")}
            intro={t(
              "Artificial intelligence, accessibility and human-computer interaction — the interests I'm connecting. Hover or tap a node.",
              "Inteligência artificial, acessibilidade e interação humano-computador — os interesses que estou conectando. Passe o mouse ou toque num nó.",
            )}
          />
          <NodeNetwork
            nodes={aiNodes(lang)}
            edges={AI_EDGES}
            label={t("Network of AI and accessibility interests", "Rede de interesses em IA e acessibilidade")}
            initial="people"
          />
          <Reveal className="mt-10 rounded-3xl border border-dashed border-lavender/40 p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lavender">{t("Experimental area · future concepts", "Área experimental · conceitos futuros")}</p>
            <p className="mt-3 max-w-3xl font-display text-2xl font-bold leading-snug md:text-3xl">
              {t(
                "What if interfaces adapted to people — instead of people adapting to interfaces?",
                "E se as interfaces se adaptassem às pessoas — em vez de as pessoas se adaptarem às interfaces?",
              )}
            </p>
            <p className="mt-4 max-w-2xl text-cream/65">
              {t("This is where concepts like ", "É aqui que vivem conceitos como o ")}
              <strong className="text-cream">Aquarela IA</strong>
              {t(
                " live: questions I'm researching, not products I'm claiming to have finished. When something here ships, it moves to the Dev Lab.",
                ": perguntas que estou pesquisando, não produtos que digo já ter terminado. Quando algo daqui sair do papel, vai para o Dev Lab.",
              )}
            </p>
          </Reveal>
        </Section>

        <Section id="terminal">
          <SectionHeader
            id="terminal-title"
            kicker={t("04 / Interactive terminal", "04 / Terminal interativo")}
            title={t("Talk to the machine.", "Converse com a máquina.")}
            intro={t(
              "Try whoami, projects, skills, experience or contact. Curious people find more.",
              "Experimente whoami, projects, skills, experience ou contact. Quem é curioso encontra mais.",
            )}
          />
          <Reveal>
            <Terminal />
          </Reveal>
        </Section>

        <Section id="journey">
          <SectionHeader
            id="journey-title"
            kicker={t("05 / Professional journey", "05 / Trajetória profissional")}
            title={t("Commit history", "Histórico de commits")}
            intro={t("Work, community and teaching — tap an entry to expand it.", "Trabalho, comunidade e monitoria — toque num item para abrir.")}
          />
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <Timeline items={TIMELINE} kinds={["work", "community", "teaching", "event", "education"]} />
            <Reveal className="h-fit rounded-3xl border-l-4 border-lavender bg-lavender/5 p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lavender">{t("A note from a professor", "Recomendação de um professor")}</p>
              <blockquote lang="pt-BR" className="mt-4 font-display text-xl font-bold leading-snug">
                &ldquo;{RECOMMENDATION.quote}&rdquo;
              </blockquote>
              {lang === "en" && <p className="mt-4 text-sm italic text-cream/60">{RECOMMENDATION.translation}</p>}
              <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-cream/45">— {x(RECOMMENDATION.author)}</p>
            </Reveal>
          </div>
        </Section>
      </main>
      <ModeFooter mode="tech" />
    </div>
  );
}
