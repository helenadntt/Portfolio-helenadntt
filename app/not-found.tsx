import type { Metadata } from "next";
import ModeLink from "@/components/experience/ModeLink";
import HiddenBall from "@/components/experience/HiddenBall";
import { MODES } from "@/lib/modes";

export const metadata: Metadata = {
  title: "404 — Process not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="relative flex min-h-[100svh] items-center px-5 pb-16 pt-32 md:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="overflow-hidden rounded-2xl border border-terracotta/40 bg-[#141011] font-mono text-sm">
          <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-terracotta" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-orange" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-lavender" aria-hidden />
            <span className="ml-3 text-xs text-cream/50">visitor@helena.exe: ~/???</span>
          </div>
          <div className="space-y-1 p-6 leading-7">
            <p className="text-cream">➜ ~ open this-page</p>
            <p className="text-terracotta">Error 404: process not found.</p>
            <p className="text-cream/55">The page you tried to run doesn&apos;t exist in this universe — or it&apos;s still being built.</p>
            <p className="text-cream/55">Missed like a ball out of bounds. Pick another dimension:</p>
          </div>
        </div>

        <h1 className="mt-12 font-display text-[clamp(4rem,16vw,12rem)] font-extrabold leading-[0.85] tracking-tight">
          4<span className="text-outline text-terracotta">0</span>4
        </h1>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MODES.map((m) => (
            <li key={m.id}>
              <ModeLink to={m.id} className="block rounded-2xl border border-cream/10 p-5 transition hover:border-cream/30 hover:bg-cream/5">
                <span className="block font-mono text-[10px] text-cream/40">MODE {m.number}</span>
                <span className="block font-display text-xl font-bold" style={{ color: m.accent }}>
                  {m.name}
                </span>
              </ModeLink>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ModeLink to="home" className="rounded-full bg-cream px-6 py-3 font-bold text-ink transition hover:bg-terracotta hover:text-cream">
            Back to career select
          </ModeLink>
          <span className="flex items-center gap-2 font-mono text-xs text-cream/40">
            or rescue the ball <HiddenBall size={22} />
          </span>
        </div>
      </div>
    </main>
  );
}
