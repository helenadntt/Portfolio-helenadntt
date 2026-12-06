import type { Metadata } from "next";
import Image from "next/image";
import { ModeFooter, ModeHero, ModeSubNav, VisitTracker } from "@/components/experience/ModeShell";
import DevLab from "@/components/tech/DevLab";
import Terminal from "@/components/tech/Terminal";
import Recommendations, { NowLearning } from "@/components/ui/Recommendations";
import NodeNetwork, { type NetNode } from "@/components/ui/NodeNetwork";
import { Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import Timeline from "@/components/ui/Timeline";
import { FOUNDATIONS, RECOMMENDATION, STACK, TIMELINE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tech Mode — The Developer Universe",
  description: "Helena Trombetta's Dev Lab: projects, case studies, tech stack, AI & accessibility ideas, an interactive terminal and her professional journey.",
  alternates: { canonical: "/tech" },
};

const AI_NODES: NetNode[] = [
  { id: "people", label: "People first", x: 50, y: 50, core: true, tag: "core", description: "Everything in this network starts from the same question: who is this technology for, and does it adapt to them?" },
  { id: "ai", label: "Artificial Intelligence", x: 22, y: 22, tag: "interest", description: "Models that understand context — not to replace people, but to remove barriers between them and what they want to do." },
  { id: "a11y", label: "Accessibility", x: 78, y: 22, tag: "interest", description: "Through the Academic League of Assistive Technology & Accessibility, I see every day how much a well-designed interface can include or exclude." },
  { id: "hci", label: "Human-Computer Interaction", x: 84, y: 62, tag: "interest", description: "How people actually use technology — the gap between the design in our heads and the one in their hands." },
  { id: "adaptive", label: "Adaptive environments", x: 18, y: 66, tag: "idea", description: "Interfaces that change font size, contrast, pace or modality based on the person, instead of a one-size-fits-all settings page." },
  { id: "data", label: "Data", x: 40, y: 85, tag: "skill", description: "Python, SQL and PostgreSQL — the raw material for any model and any good decision." },
  { id: "impact", label: "Social impact", x: 66, y: 86, tag: "goal", description: "Technology for social impact: projects that create opportunities for people who are usually left out of the first version." },
  { id: "aquarela", label: "Aquarela IA (concept)", x: 50, y: 14, tag: "experimental", description: "An academic concept exploring how AI could create adaptive, human-centered accessibility experiences. Research stage — not a finished product." },
];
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

export default function TechPage() {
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
                <Image src="/images/life/lab.webp" alt="Helena in a university computer lab" fill preload sizes="320px" className="object-cover" />
              </div>
            </div>
            <div className="glass absolute -bottom-6 -left-8 rounded-xl px-4 py-3 font-mono text-[11px] leading-5">
              <p className="text-lavender">$ status</p>
              <p className="text-cream/75">intern @ IKLI Tecnologia</p>
              <p className="text-cream/75">focus: data · AI · back-end</p>
            </div>
          </div>
        }
      >
        <p className="mt-8 max-w-xl text-lg leading-8 text-cream/70">
          A digital laboratory. Projects, the tools behind them, the ideas I keep coming back to — and a terminal that actually answers.
        </p>
      </ModeHero>
      <ModeSubNav mode="tech" />

      <main id="main">
        <Section id="dev-lab">
          <SectionHeader
            id="dev-lab-title"
            kicker="01 / Dev Lab"
            title="Things I build"
            accent="(and debug)."
            intro="Real projects only. Click a window to open its case study. Empty slots are honest placeholders — they'll be filled as projects ship."
          />
          <DevLab />
        </Section>

        <Section id="stack">
          <SectionHeader id="stack-title" kicker="02 / Tech Stack" title="The toolbox" intro="What I use today and what I'm actively learning. No fake percentage bars — just honest status." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STACK.map((g, gi) => (
              <Reveal key={g.group} delay={gi * 0.05} className="glass rounded-3xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lavender">{g.group}</p>
                <ul className="mt-4 space-y-3">
                  {g.items.map((it) => (
                    <li key={it.name} className="flex items-start justify-between gap-3">
                      <span>
                        <span className="block font-bold">{it.name}</span>
                        <span className="block text-xs text-cream/50">{it.note}</span>
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                          it.stage === "Using" ? "bg-lavender/15 text-lavender" : "border border-dashed border-cream/25 text-cream/60"
                        }`}
                      >
                        {it.stage}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <Reveal className="rounded-3xl border border-dashed border-cream/15 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/50">Foundations</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {FOUNDATIONS.map((f) => (
                  <li key={f} className="rounded-full bg-cream/5 px-3 py-1.5 text-sm text-cream/75">
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="mt-20 grid gap-8 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)]">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-accent">Now learning</p>
              <NowLearning />
            </div>
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-accent">What I&apos;d tell you to learn</p>
              <Recommendations categories={["languages"]} />
            </div>
          </div>
        </Section>

        <Section id="ai-future">
          <SectionHeader
            id="ai-future-title"
            kicker="03 / AI & Future"
            title="Neural network"
            accent="of ideas."
            intro="Artificial intelligence, accessibility and human-computer interaction — the interests I'm connecting. Hover or tap a node."
          />
          <NodeNetwork nodes={AI_NODES} edges={AI_EDGES} label="Network of AI and accessibility interests" initial="people" />
          <Reveal className="mt-10 rounded-3xl border border-dashed border-lavender/40 p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lavender">Experimental area · future concepts</p>
            <p className="mt-3 max-w-3xl font-display text-2xl font-bold leading-snug md:text-3xl">
              What if interfaces adapted to people — instead of people adapting to interfaces?
            </p>
            <p className="mt-4 max-w-2xl text-cream/65">
              This is where concepts like <strong className="text-cream">Aquarela IA</strong> live: questions I&apos;m researching, not products I&apos;m claiming to have finished. When something here ships, it moves to the Dev Lab.
            </p>
          </Reveal>
        </Section>

        <Section id="terminal">
          <SectionHeader id="terminal-title" kicker="04 / Interactive terminal" title="Talk to the machine." intro="Try whoami, projects, skills, experience or contact. Curious people find more." />
          <Reveal>
            <Terminal />
          </Reveal>
        </Section>

        <Section id="journey">
          <SectionHeader id="journey-title" kicker="05 / Professional journey" title="Commit history" intro="Work, community and teaching — tap an entry to expand it." />
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <Timeline items={TIMELINE} kinds={["work", "community", "teaching", "event", "education"]} />
            <Reveal className="h-fit rounded-3xl border-l-4 border-lavender bg-lavender/5 p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lavender">A note from a professor</p>
              <blockquote lang="pt-BR" className="mt-4 font-display text-xl font-bold leading-snug">
                &ldquo;{RECOMMENDATION.quote}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm italic text-cream/60">{RECOMMENDATION.translation}</p>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-cream/45">— {RECOMMENDATION.author}</p>
            </Reveal>
          </div>
        </Section>
      </main>
      <ModeFooter mode="tech" />
    </div>
  );
}
