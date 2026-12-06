import { ArrowRight, Repeat2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import ContactSection from "@/components/experience/ContactSection";
import ModeLink from "@/components/experience/ModeLink";
import { ModeFooter, VisitTracker } from "@/components/experience/ModeShell";
import { Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import Timeline from "@/components/ui/Timeline";
import { ATTRIBUTES, PROFILE, PROJECTS, ROLES, STACK, TIMELINE } from "@/lib/content";
import { MODES } from "@/lib/modes";

export const metadata: Metadata = {
  title: "All Access — The complete Helena",
  description: "The complete overview of Helena Trombetta: identity, photography, software projects, sports, academic experience and leadership on one page.",
  alternates: { canonical: "/all-access" },
};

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

export default function AllAccessPage() {
  return (
    <>
      <VisitTracker section="all-access" />
      <header className="relative px-5 pb-10 pt-32 md:px-8 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-lavender">All Access · no mode switching</p>
          <h1 className="mt-4 font-display text-[clamp(3rem,10vw,9rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
            The complete
            <span className="text-outline block text-terracotta">Helena.</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <p className="max-w-xl text-lg leading-8 text-cream/70">{PROFILE.shortBio}</p>
            <ModeLink to="home" hash="career-select" className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-3 text-sm font-bold hover:border-lavender hover:text-lavender">
              <Repeat2 size={16} aria-hidden /> Back to career select
            </ModeLink>
          </div>
        </div>
      </header>

      {/* photo strip */}
      <div aria-label="Photo highlights" className="overflow-hidden py-6">
        <ul className="marquee flex w-max gap-3 [animation-duration:60s] hover:[animation-play-state:paused]">
          {[...STRIP, ...STRIP].map((src, i) => (
            <li key={`${src}-${i}`} className="relative h-64 w-44 shrink-0 overflow-hidden rounded-2xl md:h-80 md:w-56" aria-hidden={i >= STRIP.length}>
              <Image src={src} alt={i < STRIP.length ? "Helena — photo highlight" : ""} fill sizes="224px" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>

      <main id="main">
        <Section id="identity">
          <SectionHeader id="identity-title" kicker="Identity module" title="Who is" accent="Helena?" />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {ROLES.map((r) => (
                  <li key={r.title} className="glass rounded-2xl p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-lavender">{r.kind}</p>
                    <p className="mt-2 font-display text-lg font-bold leading-snug">{r.title}</p>
                    <p className="mt-1 text-sm text-cream/55">
                      {r.org} · {r.note}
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
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-lavender">Character profile</p>
                  <p className="font-display text-xl font-extrabold">HELENA · lvl 2026</p>
                </div>
              </div>
              <dl className="mt-6 space-y-4">
                {ATTRIBUTES.map((a) => (
                  <div key={a.name}>
                    <div className="flex justify-between font-mono text-[11px] uppercase text-cream/65">
                      <dt>{a.name}</dt>
                      <dd>{a.value}</dd>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-cream/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-terracotta to-lavender" style={{ width: `${a.value}%` }} />
                    </div>
                    <p className="mt-1 text-xs text-cream/45">{a.flavor}</p>
                  </div>
                ))}
              </dl>
              <p className="mt-5 font-mono text-[10px] text-cream/35">* personality traits for fun — not measured scores.</p>
            </Reveal>
          </div>
        </Section>

        <Section id="journey">
          <SectionHeader id="journey-title" kicker="Timeline" title="The evolution" intro="Academic, professional and community — tap to expand." />
          <Timeline items={TIMELINE} />
        </Section>

        <Section id="projects">
          <SectionHeader id="projects-title" kicker="Software" title="Projects at a glance" />
          <ul className="grid gap-3 md:grid-cols-2">
            {PROJECTS.filter((p) => !p.placeholder).map((p) => (
              <li key={p.slug} className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <p className="font-display text-2xl font-bold">{p.title}</p>
                  <span className="font-mono text-[10px] uppercase text-lavender">{p.status}</span>
                </div>
                <p className="mt-1 text-sm text-cream/60">{p.subtitle}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-cream/60">
            Stack: {STACK.flatMap((g) => g.items.map((i) => i.name)).join(" · ")}
          </p>
        </Section>

        <Section id="dimensions">
          <SectionHeader id="dimensions-title" kicker="Go deeper" title="Four dimensions" />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MODES.map((m) => (
              <li key={m.id}>
                <ModeLink to={m.id} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image src={m.image} alt="" fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4">
                    <span className="block font-mono text-[10px] uppercase tracking-widest" style={{ color: m.accent }}>
                      Mode {m.number}
                    </span>
                    <span className="flex items-center justify-between font-display text-2xl font-extrabold">
                      {m.name} <ArrowRight className="transition group-hover:translate-x-1" aria-hidden />
                    </span>
                    <span className="block text-sm text-cream/65">{m.tagline}</span>
                  </span>
                </ModeLink>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-cream/55">
            Personal interests: futevôlei, photography, AI and accessibility, teaching — and turning all of it into things people can use. Languages: {PROFILE.languages.join(", ")}.
          </p>
        </Section>

        <ContactSection compact />
      </main>
      <ModeFooter />
    </>
  );
}
