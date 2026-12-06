import { Accessibility, Cloud, GraduationCap, Lightbulb, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ModeFooter, ModeHero, ModeSubNav, VisitTracker } from "@/components/experience/ModeShell";
import WomenInTech from "@/components/leader/WomenInTech";
import NodeNetwork, { type NetNode } from "@/components/ui/NodeNetwork";
import { PlaceholderTag, Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import Timeline from "@/components/ui/Timeline";
import { IMPACT_IDEAS, TIMELINE } from "@/lib/content";
import { hasLocale, tr, tx, type Lang, type Txt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/leader">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(
    lang,
    "/leader",
    tr(lang, "Leader Mode — The Impact Universe", "Leader Mode — O Universo do Impacto"),
    tr(
      lang,
      "Helena Trombetta's leadership: AWS Student Builder Group leader, Director of Members at an academic league of assistive technology & accessibility, academic monitor and class representative.",
      "Liderança de Helena Trombetta: líder do AWS Student Builder Group, Diretora de Membros na Liga Acadêmica de Tecnologia Assistiva e Acessibilidade, monitora e representante de turma.",
    ),
  );
}

function communityNodes(lang: Lang): NetNode[] {
  const t = (en: string, pt: string) => tr(lang, en, pt);
  return [
    {
      id: "helena",
      label: "Helena",
      x: 50,
      y: 50,
      core: true,
      tag: t("you are here", "você está aqui"),
      description: t(
        "The common thread: showing up, organizing people and making the room a little more open for whoever comes next.",
        "O fio condutor: aparecer, organizar pessoas e deixar a sala um pouco mais aberta para quem vier depois.",
      ),
    },
    {
      id: "aws",
      label: "AWS Student Builder Group",
      x: 20,
      y: 20,
      tag: t("leader", "líder"),
      description: t(
        "Leading a student community that learns and builds with cloud technology.",
        "Liderando uma comunidade de estudantes que aprende e constrói com tecnologia em nuvem.",
      ),
    },
    {
      id: "league",
      label: t("Assistive Tech & Accessibility League", "Liga de Tecnologia Assistiva e Acessibilidade"),
      x: 78,
      y: 18,
      tag: t("director of members", "diretora de membros"),
      description: t(
        "Taking care of the people side of an academic league focused on assistive technology and accessibility.",
        "Cuidando das pessoas de uma liga acadêmica focada em tecnologia assistiva e acessibilidade.",
      ),
    },
    {
      id: "monitor",
      label: t("Academic monitoring", "Monitoria acadêmica"),
      x: 84,
      y: 62,
      tag: t("monitor", "monitora"),
      description: t(
        "Front-End, Introduction to Programming and now Differential & Integral Calculus I — helping classmates get unstuck.",
        "Front-End, Introdução à Programação e agora Cálculo Diferencial e Integral I — ajudando colegas a destravar.",
      ),
    },
    {
      id: "rep",
      label: t("Class representative", "Representante de turma"),
      x: 16,
      y: 70,
      tag: t("since semester one", "desde o 1º período"),
      description: t(
        "The bridge between classmates, professors and coordination since the very first semester.",
        "A ponte entre turma, professores e coordenação desde o primeiro período.",
      ),
    },
    {
      id: "uniesp",
      label: "UNIESP",
      x: 50,
      y: 88,
      tag: t("home base", "casa"),
      description: t(
        "Where most of these communities meet: the Computer Science program at UNIESP.",
        "Onde a maioria dessas comunidades se encontra: o curso de Ciência da Computação na UNIESP.",
      ),
    },
    {
      id: "women",
      label: t("Women in tech", "Mulheres na tecnologia"),
      x: 50,
      y: 12,
      tag: t("cause", "causa"),
      description: t(
        "Occupying spaces that are still often perceived as male-dominated — and keeping the door open.",
        "Ocupando espaços ainda vistos como masculinos — e mantendo a porta aberta.",
      ),
    },
  ];
}

const COMMUNITY_EDGES: [string, string][] = [
  ["helena", "aws"],
  ["helena", "league"],
  ["helena", "monitor"],
  ["helena", "rep"],
  ["helena", "women"],
  ["uniesp", "monitor"],
  ["uniesp", "rep"],
  ["uniesp", "league"],
  ["aws", "women"],
  ["league", "women"],
  ["aws", "rep"],
];

export default async function LeaderPage({ params }: PageProps<"/[lang]/leader">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (en: string, pt: string) => tr(lang, en, pt);
  const x = (v: Txt) => tx(lang, v);

  return (
    <div data-mode="leader">
      <VisitTracker section="leader" />
      <ModeHero
        mode="leader"
        aside={
          <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-[2rem] border border-terracotta/40">
            <Image src="/images/life/smile.webp" alt={t("Helena smiling outdoors", "Helena sorrindo ao ar livre")} fill preload sizes="320px" className="object-cover" />
          </div>
        }
      >
        <blockquote className="mt-8 max-w-2xl border-l-4 border-terracotta pl-5 text-xl leading-8 text-cream/85 md:text-2xl">
          {t(
            "Technology is not only about building things. It's about creating opportunities, connecting people, and making things better.",
            "Tecnologia não é só sobre construir coisas. É sobre criar oportunidades, conectar pessoas e fazer as coisas melhores.",
          )}
        </blockquote>
      </ModeHero>
      <ModeSubNav mode="leader" />

      <main id="main">
        <Section id="leadership-journey">
          <SectionHeader
            id="leadership-journey-title"
            kicker={t("01 / Leadership journey", "01 / Jornada de liderança")}
            title={t("Showing up,", "Marcando presença,")}
            accent={t("every semester.", "todo período.")}
            intro={t("Monitoring, representing and organizing. Tap a moment to expand it.", "Monitoria, representação e organização. Toque num momento para abrir.")}
          />
          <div className="grid gap-12 lg:grid-cols-2">
            <Timeline items={TIMELINE} kinds={["education", "teaching", "leadership", "community", "event"]} />
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-cream/50">{t("How it all connects", "Como tudo se conecta")}</p>
              <NodeNetwork nodes={communityNodes(lang)} edges={COMMUNITY_EDGES} label={t("Network of Helena's communities", "Rede das comunidades da Helena")} initial="helena" />
            </div>
          </div>
        </Section>

        <Section id="aws-community">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeader
                id="aws-community-title"
                kicker={t("02 / AWS Community", "02 / Comunidade AWS")}
                title={t("Builder", "Líder do")}
                accent={t("group leader.", "builder group.")}
              />
              <Reveal>
                <p className="max-w-xl text-lg leading-8 text-cream/75">
                  {t("I lead an ", "Eu lidero um ")}
                  <strong className="text-cream">AWS Student Builder Group</strong>
                  {t(
                    " — a student community that learns cloud technology by building. Community, hands-on learning and turning curiosity into projects.",
                    " — uma comunidade de estudantes que aprende computação em nuvem construindo. Comunidade, prática mão na massa e curiosidade virando projeto.",
                  )}
                </p>
              </Reveal>
            </div>
            <Reveal className="glass hud-corners rounded-3xl p-8">
              <Cloud className="text-terracotta" size={36} aria-hidden />
              <ul className="mt-6 space-y-4">
                {[
                  [Users, t("Community", "Comunidade"), t("Students learning cloud together", "Estudantes aprendendo nuvem juntos")],
                  [GraduationCap, t("Learning", "Aprendizado"), t("Hands-on, build-first sessions", "Encontros práticos, construindo desde o início")],
                  [Lightbulb, t("Initiative", "Iniciativa"), t("Turning curiosity into projects", "Transformando curiosidade em projetos")],
                ].map(([Icon, title, desc]) => {
                  const I = Icon as typeof Users;
                  return (
                    <li key={title as string} className="flex gap-4">
                      <I className="mt-1 shrink-0 text-lavender" size={18} aria-hidden />
                      <span>
                        <span className="block font-bold">{title as string}</span>
                        <span className="block text-sm text-cream/60">{desc as string}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8">
                <PlaceholderTag>{t("Events and photos coming soon", "Eventos e fotos em breve")}</PlaceholderTag>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section id="accessibility-lab">
          <SectionHeader
            id="accessibility-lab-title"
            kicker={t("03 / Accessibility lab", "03 / Lab de acessibilidade")}
            title={t("Technology", "Tecnologia")}
            accent={t("that includes.", "que inclui.")}
            intro={t(
              "As Director of Members at an Academic League focused on Assistive Technology and Accessibility, I take care of the people who make the league happen.",
              "Como Diretora de Membros na Liga Acadêmica de Tecnologia Assistiva e Acessibilidade, cuido das pessoas que fazem a liga acontecer.",
            )}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                t("Members first", "Membros em primeiro lugar"),
                t(
                  "Welcoming, organizing and keeping members engaged — a league is only as strong as its people.",
                  "Acolher, organizar e manter o grupo engajado — uma liga só é tão forte quanto as pessoas dela.",
                ),
              ],
              [
                t("Accessibility mindset", "Mentalidade acessível"),
                t(
                  "Bringing assistive technology and accessibility into conversations about how we build software.",
                  "Trazer tecnologia assistiva e acessibilidade para as conversas sobre como construímos software.",
                ),
              ],
              [
                t("Practice what we preach", "Praticar o que se fala"),
                t(
                  "This site supports keyboard navigation, screen readers and reduced-motion preferences.",
                  "Este site suporta navegação por teclado, leitores de tela e preferência por movimento reduzido.",
                ),
              ],
            ].map(([title, desc], i) => (
              <Reveal key={title} delay={i * 0.06} className="glass rounded-3xl p-6">
                <Accessibility className="text-terracotta" aria-hidden />
                <p className="mt-4 font-display text-xl font-bold">{title}</p>
                <p className="mt-2 text-sm leading-6 text-cream/65">{desc}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="women-in-tech">
          <SectionHeader
            id="women-in-tech-title"
            kicker={t("04 / Women in tech · by Helena", "04 / Mulheres na tech · por Helena")}
            title={t("Woman", "Mulher")}
            accent={t("in tech.", "na tech.")}
          />
          <Reveal>
            <WomenInTech lang={lang} />
          </Reveal>
        </Section>

        <Section id="impact-ideas">
          <SectionHeader
            id="impact-ideas-title"
            kicker={t("05 / Impact & ideas", "05 / Impacto & ideias")}
            title={t("Ideas on the", "Ideias no")}
            accent={t("whiteboard.", "quadro.")}
            intro={t("Ideas, not finished initiatives — the things I want to help build next.", "Ideias, não iniciativas prontas — o que eu quero ajudar a construir a seguir.")}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {IMPACT_IDEAS.map((idea, i) => (
              <Reveal key={x(idea.title)} delay={i * 0.06} className="rounded-3xl border border-dashed border-terracotta/40 p-6">
                <p className="font-mono text-xs text-terracotta">{t("IDEA", "IDEIA")}_0{i + 1}</p>
                <p className="mt-3 font-display text-xl font-bold">{x(idea.title)}</p>
                <p className="mt-2 text-sm leading-6 text-cream/65">{x(idea.text)}</p>
              </Reveal>
            ))}
          </div>
        </Section>
      </main>
      <ModeFooter mode="leader" />
    </div>
  );
}
