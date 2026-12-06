import type { Metadata } from "next";
import Image from "next/image";
import { RallyBadges, TrainingReel } from "@/components/athlete/AthleteBits";
import RallyGame from "@/components/athlete/RallyGame";
import { ModeFooter, ModeHero, ModeSubNav, VisitTracker } from "@/components/experience/ModeShell";
import { PlaceholderTag, Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import { ATHLETE_JOURNEY, PROFILE, SPORT_MILESTONES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Athlete Mode — The Competitive Universe",
  description: "From volleyball to futevôlei: Helena Trombetta's athlete profile, training photos and Rally Mode, a playable futevôlei mini-game.",
  alternates: { canonical: "/athlete" },
};

const CARD = [
  ["Sport", "Futevôlei"],
  ["Origin", "Volleyball"],
  ["Base", PROFILE.location.split(" — ")[0]],
  ["Surface", "Sand"],
];

const VIBES = [
  ["Competitive spirit", 94],
  ["Discipline", 90],
  ["Never-drop-the-ball", 92],
] as const;

export default function AthletePage() {
  return (
    <div data-mode="athlete">
      <VisitTracker section="athlete" />
      <ModeHero
        mode="athlete"
        aside={
          <div className="relative mx-auto w-full max-w-xs">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border-4 border-orange">
              <Image src="/images/athlete/header.webp" alt="Helena heading a futevôlei ball" fill preload sizes="320px" className="object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-6 rotate-[-4deg] rounded-xl bg-orange px-4 py-2 font-mono text-xs font-bold uppercase text-ink">Live · on sand</div>
          </div>
        }
      >
        <p className="mt-8 max-w-xl text-lg leading-8 text-cream/70">Football rules, volleyball court, no hands. Started in volleyball — stayed for the sand.</p>
      </ModeHero>
      <ModeSubNav mode="athlete" />

      <main id="main">
        <Section id="player-profile">
          <SectionHeader id="player-profile-title" kicker="01 / Player profile" title="Player card" accent="#HT" />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange via-terracotta to-plum p-1">
              <div className="rounded-[1.4rem] bg-ink/85 p-6">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image src="/images/athlete/beach-smile.webp" alt="Helena smiling on the beach with a ball" fill sizes="(max-width: 1024px) 100vw, 35vw" className="object-cover" />
                </div>
                <p className="mt-5 font-display text-3xl font-extrabold uppercase">Helena Trombetta</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
                  {CARD.map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-cream/5 p-3">
                      <dt className="text-[10px] uppercase tracking-widest text-orange">{k}</dt>
                      <dd className="mt-1 text-sm text-cream">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col justify-center">
              <p className="font-display text-3xl font-bold leading-snug md:text-4xl">
                Competitive by default. The same energy I bring to a rally, I bring to a bug that won&apos;t go away.
              </p>
              <p className="mt-6 max-w-xl leading-8 text-cream/70">
                Sport taught me discipline, reading the game a second earlier, and that every point is a team effort. Volleyball was where it started; futevôlei is where I am now.
              </p>
              <dl className="mt-8 space-y-4">
                {VIBES.map(([k, v]) => (
                  <div key={k}>
                    <div className="flex justify-between font-mono text-[11px] uppercase text-cream/60">
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-cream/10">
                      <div className="h-full rounded-full bg-orange" style={{ width: `${v}%` }} />
                    </div>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-mono text-[10px] text-cream/35">* playful stats, not official numbers.</p>
            </Reveal>
          </div>
        </Section>

        <Section id="my-journey">
          <SectionHeader id="my-journey-title" kicker="02 / My journey" title="From the court" accent="to the sand." />
          <ol className="grid gap-4 md:grid-cols-3">
            {ATHLETE_JOURNEY.map((j, i) => (
              <li key={j.title}>
                <Reveal delay={i * 0.08} className="relative h-full overflow-hidden rounded-3xl border border-orange/25 p-6">
                  <p className="font-display text-7xl font-extrabold text-orange/20">0{i + 1}</p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.3em] text-orange">{j.phase}</p>
                  <p className="mt-2 font-display text-2xl font-bold">{j.title}</p>
                  <p className="mt-2 text-cream/70">{j.text}</p>
                  <div className="mt-5">
                    <PlaceholderTag>Awaiting Helena&apos;s details</PlaceholderTag>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="training-ground">
          <SectionHeader id="training-ground-title" kicker="03 / Training ground" title="Replay" accent="the reps." intro="Training, games and the sand. Pick a frame." />
          <Reveal>
            <TrainingReel />
          </Reveal>
        </Section>

        <Section id="rally-mode">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <SectionHeader id="rally-mode-title" kicker="04 / Rally mode" title="Can you keep" accent="the rally alive?" />
              <Reveal>
                <ul className="max-w-lg space-y-3 text-cream/75">
                  <li>⚽ Keep the ball up — no hands, it&apos;s futevôlei.</li>
                  <li>🎯 Hit with the center for a <strong className="text-orange">PERFECT</strong> and build a streak.</li>
                  <li>📈 Every 5 touches the level goes up: more gravity, a smaller contact zone, more wind.</li>
                  <li>🏆 Your personal record is saved in this browser.</li>
                </ul>
                <details className="mt-8 max-w-lg rounded-2xl border border-cream/10 p-4 text-sm text-cream/65">
                  <summary className="cursor-pointer font-mono text-xs uppercase tracking-widest text-cream/80">How it&apos;s built</summary>
                  <p className="mt-3 leading-6">
                    Canvas 2D with a requestAnimationFrame loop and clamped delta time, simple projectile physics with wind and wall bounces, offset-based bounce angles for contact, progressive difficulty curves, WebAudio-synthesized sound (no audio files), pointer + keyboard + touch input, and a tiny external store persisting records to localStorage.
                  </p>
                </details>
              </Reveal>
            </div>
            <Reveal>
              <RallyGame />
            </Reveal>
          </div>
        </Section>

        <Section id="achievements">
          <SectionHeader id="achievements-title" kicker="05 / Achievements" title="Trophy" accent="cabinet." />
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-orange">Futevôlei podiums</p>
              {SPORT_MILESTONES.length === 0 ? (
                <div className="mt-4 rounded-3xl border border-dashed border-orange/40 p-6">
                  <PlaceholderTag>Awaiting Helena&apos;s real milestones</PlaceholderTag>
                  <p className="mt-4 text-cream/65">Championships, teams and memorable games will be listed here — only real ones.</p>
                </div>
              ) : (
                <ol className="mt-4 space-y-3">
                  {SPORT_MILESTONES.map((m) => (
                    <li key={m.title} className="flex items-center gap-5 rounded-2xl border border-orange/30 bg-orange/5 p-4">
                      <span
                        className={`grid h-14 w-14 shrink-0 place-items-center rounded-full font-display text-lg font-extrabold text-ink ${
                          m.place === "1st" ? "bg-orange" : m.place === "2nd" ? "bg-cream" : "bg-terracotta"
                        }`}
                      >
                        {m.place}
                      </span>
                      <span>
                        <span className="block font-display text-xl font-bold">{m.title}</span>
                        <span className="block text-sm text-cream/65">
                          {m.detail}
                          {m.year && ` · ${m.year}`}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </Reveal>
            <Reveal delay={0.1}>
              <RallyBadges />
            </Reveal>
          </div>
        </Section>
      </main>
      <ModeFooter mode="athlete" />
    </div>
  );
}
