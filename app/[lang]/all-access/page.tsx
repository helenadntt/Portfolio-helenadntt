import { ArrowRight, Download, Repeat2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ContactSection from "@/components/experience/ContactSection";
import ModeLink from "@/components/experience/ModeLink";
import { ModeFooter, VisitTracker } from "@/components/experience/ModeShell";
import { Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import Timeline from "@/components/ui/Timeline";
import { ATTRIBUTES, PROFILE, PROJECTS, ROLES, STACK, STATUS_LABEL, TIMELINE } from "@/lib/content";
import { CV_PDF } from "@/lib/cv";
import { hasLocale, tr, tx, type Txt } from "@/lib/i18n";
import { MODES } from "@/lib/modes";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/all-access">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(
    lang,
    "/all-access",
    tr(lang, "All Access — The complete Helena", "All Access — A Helena completa"),
    tr(
      lang,
      "The complete overview of Helena Trombetta: identity, photography, software projects, sports, academic experience and leadership on one page.",
      "A visão completa de Helena Trombetta: identidade, fotografia, projetos de software, esporte, trajetória acadêmica e liderança numa só página.",
    ),
  );
}

const STRIP = [
  "/images/model/studio-07.webp",
  "/images/athlete/sport-kick.webp",
  "/images/life/lab.webp",
  "/images/model/studio-11.webp",
  "/images/athlete/net-jump.webp",
  "/images/life/glasses.webp",
  "/images/model/holiday-02.webp",
  "/images/athlete/beach-kick.webp",
];

export default async function AllAccessPage({ params }: PageProps<"/[lang]/all-access">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (en: string, pt: string) => tr(lang, en, pt);
  const x = (v: Txt) => tx(lang, v);
  const pdf = CV_PDF[lang];

  return (
    <>
      <VisitTracker section="all-access" />
      <header className="relative px-5 pb-10 pt-32 md:px-8 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-lavender">{t("All Access · no mode switching", "All Access · sem trocar de modo")}</p>
          <h1 className="mt-4 font-display text-[clamp(3rem,10vw,9rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
            {t("The complete", "A versão completa de")}
            <span className="text-outline block text-terracotta">Helena.</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <p className="max-w-xl text-lg leading-8 text-cream/70">{x(PROFILE.shortBio)}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={pdf.href}
                download={pdf.filename}
                className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-bold text-ink transition hover:bg-terracotta hover:text-cream"
              >
                <Download size={16} aria-hidden /> {t("Download CV", "Baixar CV")}
              </a>
              <ModeLink to="home" hash="career-select" className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-3 text-sm font-bold hover:border-lavender hover:text-lavender">
                <Repeat2 size={16} aria-hidden /> {t("Back to career select", "Voltar à escolha de carreira")}
              </ModeLink>
            </div>
          </div>
        </div>
      </header>

      {/* photo strip */}
      <div aria-label={t("Photo highlights", "Destaques em fotos")} className="overflow-hidden py-6">
        <ul className="marquee flex w-max gap-3 [animation-duration:60s] hover:[animation-play-state:paused]">
          {[...STRIP, ...STRIP].map((src, i) => (
            <li key={`${src}-${i}`} className="relative h-64 w-44 shrink-0 overflow-hidden rounded-2xl md:h-80 md:w-56" aria-hidden={i >= STRIP.length}>
              <Image src={src} alt={i < STRIP.length ? t("Helena — photo highlight", "Helena — foto em destaque") : ""} fill sizes="224px" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>

      <main id="main">
        <Section id="identity">
          <SectionHeader id="identity-title" kicker={t("Identity module", "Módulo de identidade")} title={t("Who is", "Quem é")} accent="Helena?" />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {ROLES.map((r) => (
                  <li key={x(r.title)} className="glass rounded-2xl p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-lavender">{x(r.kind)}</p>
                    <p className="mt-2 font-display text-lg font-bold leading-snug">{x(r.title)}</p>
                    <p className="mt-1 text-sm text-cream/55">
                      {x(r.org)} · {x(r.note)}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="rounded-3xl border border-lavender/30 bg-[#141011] p-6">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-xl">
                  <Image src="/images/life/glasses.webp" alt="" fill sizes="64px" className="object-cover" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-lavender">{t("Character profile", "Ficha de personagem")}</p>
                  <p className="font-display text-xl font-extrabold">HELENA · lvl 2026</p>
                </div>
              </div>
              <dl className="mt-6 space-y-4">
                {ATTRIBUTES.map((a) => (
                  <div key={x(a.name)}>
                    <div className="flex justify-between font-mono text-[11px] uppercase text-cream/65">
                      <dt>{x(a.name)}</dt>
                      <dd>{a.value}</dd>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-cream/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-terracotta to-lavender" style={{ width: `${a.value}%` }} />
                    </div>
                    <p className="mt-1 text-xs text-cream/45">{x(a.flavor)}</p>
                  </div>
                ))}
              </dl>
              <p className="mt-5 font-mono text-[10px] text-cream/35">{t("* personality traits for fun — not measured scores.", "* traços de personalidade por diversão — não são notas reais.")}</p>
            </Reveal>
          </div>
        </Section>

        <Section id="journey">
          <SectionHeader
            id="journey-title"
            kicker={t("Timeline", "Linha do tempo")}
            title={t("The evolution", "A evolução")}
            intro={t("Academic, professional and community — tap to expand.", "Acadêmica, profissional e de comunidade — toque para abrir.")}
          />
          <Timeline items={TIMELINE} />
        </Section>

        <Section id="projects">
          <SectionHeader id="projects-title" kicker="Software" title={t("Projects at a glance", "Projetos em resumo")} />
          <ul className="grid gap-3 md:grid-cols-2">
            {PROJECTS.filter((p) => !p.placeholder).map((p) => (
              <li key={p.slug} className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <p className="font-display text-2xl font-bold">{x(p.title)}</p>
                  <span className="font-mono text-[10px] uppercase text-lavender">{x(STATUS_LABEL[p.status])}</span>
                </div>
                <p className="mt-1 text-sm text-cream/60">{x(p.subtitle)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-cream/60">
            Stack: {STACK.flatMap((g) => g.items.map((i) => x(i.name))).join(" · ")}
          </p>
        </Section>

        <Section id="dimensions">
          <SectionHeader id="dimensions-title" kicker={t("Go deeper", "Ir mais fundo")} title={t("Four dimensions", "Quatro dimensões")} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MODES.map((m) => (
              <li key={m.id}>
                <ModeLink to={m.id} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={m.image} alt="" fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4">
                    <span className="block font-mono text-[10px] uppercase tracking-widest" style={{ color: m.accent }}>
                      {t("Mode", "Modo")} {m.number}
                    </span>
                    <span className="flex items-center justify-between font-display text-2xl font-extrabold">
                      {m.name} <ArrowRight className="transition group-hover:translate-x-1" aria-hidden />
                    </span>
                    <span className="block text-sm text-cream/65">{x(m.tagline)}</span>
                  </span>
                </ModeLink>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-cream/55">
            {t(
              "Personal interests: futevôlei, photography, AI and accessibility, teaching — and turning all of it into things people can use. Languages: ",
              "Interesses pessoais: futevôlei, fotografia, IA e acessibilidade, monitoria — e transformar tudo isso em coisas que as pessoas possam usar. Idiomas: ",
            )}
            {PROFILE.languages.map((l) => x(l)).join(", ")}.
          </p>
        </Section>

        <ContactSection compact />
      </main>
      <ModeFooter />
    </>
  );
}
