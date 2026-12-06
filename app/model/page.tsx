import type { Metadata } from "next";
import Image from "next/image";
import { ModeFooter, ModeSubNav, VisitTracker } from "@/components/experience/ModeShell";
import InteractivePortrait from "@/components/model/InteractivePortrait";
import ModelGallery from "@/components/model/ModelGallery";
import Recommendations from "@/components/ui/Recommendations";
import { PlaceholderTag, Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import { MODEL_PHOTOS } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Model Mode — The Visual Universe",
  description: "Helena Trombetta's visual universe: professional photography, editorial work, visual identity and creative inspirations.",
  alternates: { canonical: "/model" },
};

const SELECTS = new Set(["0270", "0445", "0336"]);

export default function ModelPage() {
  const studio = MODEL_PHOTOS.filter((p) => p.set === "Studio").sort((a, b) => a.frame.localeCompare(b.frame));

  return (
    <div data-mode="model">
      <VisitTracker section="model" />

      {/* Campaign-style hero */}
      <header className="relative min-h-[100svh] overflow-hidden">
        <Image src="/images/model/studio-13.webp" alt="Helena seated on a wooden chair in a white shirt, warm studio light" fill preload sizes="100vw" className="object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-32 md:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-cream/70">Mode 01 · The Visual Universe</p>
          <h1 className="mt-4 font-display text-[clamp(3.5rem,13vw,12rem)] font-extrabold uppercase leading-[0.82] tracking-tight">
            Model
            <span className="text-outline block text-terracotta">Mode</span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-8 text-cream/75">Photography, expression and art direction. Same person, different lens.</p>
          <p className="absolute right-5 top-32 hidden rotate-90 origin-top-right font-mono text-[11px] uppercase tracking-[0.5em] text-cream/50 md:block">
            Studio session · frames 0063–0531
          </p>
        </div>
      </header>
      <ModeSubNav mode="model" />

      <main id="main">
        <Section id="portfolio">
          <SectionHeader id="portfolio-title" kicker="01 / The portfolio" title="The" accent="portfolio." intro="Studio and editorial work. Open any frame for the full view — use ← → to browse." />
          <ModelGallery />
        </Section>

        <Section id="behind-the-lens">
          <SectionHeader id="behind-the-lens-title" kicker="02 / Behind the lens" title="Contact" accent="sheet." intro="The raw sequence of a studio session, in shooting order. Circled frames are the ones featured across this site." />
          <Reveal>
            <div className="rounded-2xl bg-[#0f0d0c] p-4 md:p-6">
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {studio.map((p) => (
                  <li key={p.frame} className="relative">
                    <div className="relative aspect-[2/3] overflow-hidden rounded-sm grayscale-[40%] transition hover:grayscale-0">
                      <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 33vw, 20vw" className="object-cover" />
                    </div>
                    {SELECTS.has(p.frame) && <span className="pointer-events-none absolute -inset-1 rounded-[50%] border-2 border-terracotta" aria-hidden />}
                    <p className="mt-1 font-mono text-[10px] text-orange/80">▸ {p.frame}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="mt-8 rounded-3xl border border-dashed border-cream/20 p-6">
            <PlaceholderTag>Behind-the-scenes stories — awaiting Helena&apos;s content</PlaceholderTag>
            <p className="mt-3 max-w-2xl text-cream/65">Productions, campaigns and what happens between the shots will be told here, in Helena&apos;s words.</p>
          </Reveal>
        </Section>

        <Section id="visual-identity">
          <SectionHeader id="visual-identity-title" kicker="03 / Visual identity" title="Find the" accent="hidden details." />
          <InteractivePortrait />
        </Section>

        <Section id="inspirations">
          <SectionHeader
            id="inspirations-title"
            kicker="04 / Creative inspirations"
            title="Helena"
            accent="recommends."
            intro="Music on repeat, books, films and series that shaped me. Tap any title, or hit “Surprise me” for a random pick."
          />
          <Recommendations categories={["music", "books", "films", "series", "photographers", "brands"]} withPlaylist />
        </Section>
      </main>
      <ModeFooter mode="model" />
    </div>
  );
}
