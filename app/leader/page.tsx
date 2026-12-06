import { Accessibility, Cloud, GraduationCap, Lightbulb, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import WomenInTech from "@/components/leader/WomenInTech";
import { ModeFooter, ModeHero, ModeSubNav, VisitTracker } from "@/components/experience/ModeShell";
import NodeNetwork, { type NetNode } from "@/components/ui/NodeNetwork";
import { PlaceholderTag, Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import Timeline from "@/components/ui/Timeline";
import { IMPACT_IDEAS, TIMELINE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Leader Mode — The Impact Universe",
  description:
    "Helena Trombetta's leadership: AWS Student Builder Group leader, Director of Members at an academic league of assistive technology & accessibility, academic monitor and class representative.",
  alternates: { canonical: "/leader" },
};

const COMMUNITY: NetNode[] = [
  { id: "helena", label: "Helena", x: 50, y: 50, core: true, tag: "you are here", description: "The common thread: showing up, organizing people and making the room a little more open for whoever comes next." },
  { id: "aws", label: "AWS Student Builder Group", x: 20, y: 20, tag: "leader", description: "Leading a student community that learns and builds with cloud technology." },
  { id: "league", label: "Assistive Tech & Accessibility League", x: 78, y: 18, tag: "director of members", description: "Taking care of the people side of an academic league focused on assistive technology and accessibility." },
  { id: "monitor", label: "Academic monitoring", x: 84, y: 62, tag: "monitor", description: "Front-End, Introduction to Programming and now Differential & Integral Calculus I — helping classmates get unstuck." },
  { id: "rep", label: "Class representative", x: 16, y: 70, tag: "since semester one", description: "The bridge between classmates, professors and coordination since the very first semester." },
  { id: "uniesp", label: "UNIESP", x: 50, y: 88, tag: "home base", description: "Where most of these communities meet: the Computer Science program at UNIESP." },
  { id: "women", label: "Women in tech", x: 50, y: 12, tag: "cause", description: "Occupying spaces that are still often perceived as male-dominated — and keeping the door open." },
];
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

export default function LeaderPage() {
  return (
    <div data-mode="leader">
      <VisitTracker section="leader" />
      <ModeHero
        mode="leader"
        aside={
          <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-[2rem] border border-terracotta/40">
            <Image src="/images/life/smile.webp" alt="Helena smiling outdoors" fill preload sizes="320px" className="object-cover" />
          </div>
        }
      >
        <blockquote className="mt-8 max-w-2xl border-l-4 border-terracotta pl-5 text-xl leading-8 text-cream/85 md:text-2xl">
          Technology is not only about building things. It&apos;s about creating opportunities, connecting people, and making things better.
        </blockquote>
      </ModeHero>
      <ModeSubNav mode="leader" />

      <main id="main">
        <Section id="leadership-journey">
          <SectionHeader id="leadership-journey-title" kicker="01 / Leadership journey" title="Showing up," accent="every semester." intro="Monitoring, representing and organizing. Tap a moment to expand it." />
          <div className="grid gap-12 lg:grid-cols-2">
            <Timeline items={TIMELINE} kinds={["education", "teaching", "leadership", "community", "event"]} />
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-cream/50">How it all connects</p>
              <NodeNetwork nodes={COMMUNITY} edges={COMMUNITY_EDGES} label="Network of Helena's communities" initial="helena" />
            </div>
          </div>
        </Section>

        <Section id="aws-community">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeader id="aws-community-title" kicker="02 / AWS Community" title="Builder" accent="group leader." />
              <Reveal>
                <p className="max-w-xl text-lg leading-8 text-cream/75">
                  I lead an <strong className="text-cream">AWS Student Builder Group</strong> — a student community that learns cloud technology by building. Community, hands-on learning and turning curiosity into projects.
                </p>
              </Reveal>
            </div>
            <Reveal className="glass hud-corners rounded-3xl p-8">
              <Cloud className="text-terracotta" size={36} aria-hidden />
              <ul className="mt-6 space-y-4">
                {[
                  [Users, "Community", "Students learning cloud together"],
                  [GraduationCap, "Learning", "Hands-on, build-first sessions"],
                  [Lightbulb, "Initiative", "Turning curiosity into projects"],
                ].map(([Icon, t, d]) => {
                  const I = Icon as typeof Users;
                  return (
                    <li key={t as string} className="flex gap-4">
                      <I className="mt-1 shrink-0 text-lavender" size={18} aria-hidden />
                      <span>
                        <span className="block font-bold">{t as string}</span>
                        <span className="block text-sm text-cream/60">{d as string}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8">
                <PlaceholderTag>Events & photos — awaiting Helena&apos;s content</PlaceholderTag>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section id="accessibility-lab">
          <SectionHeader
            id="accessibility-lab-title"
            kicker="03 / Accessibility lab"
            title="Technology"
            accent="that includes."
            intro="As Director of Members at an Academic League focused on Assistive Technology and Accessibility, I take care of the people who make the league happen."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Members first", "Welcoming, organizing and keeping members engaged — a league is only as strong as its people."],
              ["Accessibility mindset", "Bringing assistive technology and accessibility into conversations about how we build software."],
              ["Practice what we preach", "This site supports keyboard navigation, screen readers and reduced-motion preferences."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="glass rounded-3xl p-6">
                <Accessibility className="text-terracotta" aria-hidden />
                <p className="mt-4 font-display text-xl font-bold">{t}</p>
                <p className="mt-2 text-sm leading-6 text-cream/65">{d}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="women-in-tech">
          <SectionHeader id="women-in-tech-title" kicker="04 / Women in tech · by Helena" title="Woman" accent="in tech." />
          <Reveal>
            <WomenInTech />
          </Reveal>
        </Section>

        <Section id="impact-ideas">
          <SectionHeader id="impact-ideas-title" kicker="05 / Impact & ideas" title="Ideas on the" accent="whiteboard." intro="Ideas, not finished initiatives — the things I want to help build next." />
          <div className="grid gap-4 md:grid-cols-3">
            {IMPACT_IDEAS.map((idea, i) => (
              <Reveal key={idea.title} delay={i * 0.06} className="rounded-3xl border border-dashed border-terracotta/40 p-6">
                <p className="font-mono text-xs text-terracotta">IDEA_0{i + 1}</p>
                <p className="mt-3 font-display text-xl font-bold">{idea.title}</p>
                <p className="mt-2 text-sm leading-6 text-cream/65">{idea.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>
      </main>
      <ModeFooter mode="leader" />
    </div>
  );
}
