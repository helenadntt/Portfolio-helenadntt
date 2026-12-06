import { WOMEN_IN_TECH } from "@/lib/content";

/** "Woman in Tech" — Helena's own text (lib/content.ts). */
export default function WomenInTech() {
  return (
    <article lang="en" className="max-w-3xl">
      <div className="space-y-6">
        {WOMEN_IN_TECH.map((p, i) => {
          if (p.kind === "lead")
            return (
              <p key={i} className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
                {p.text}
              </p>
            );
          if (p.kind === "emphasis")
            return (
              <blockquote key={i} className="border-l-4 border-terracotta py-1 pl-5 font-display text-2xl font-bold leading-snug text-cream md:text-3xl">
                {p.text}
              </blockquote>
            );
          if (p.kind === "closing")
            return (
              <p key={i} className="font-mono text-sm uppercase tracking-[0.2em] text-terracotta">
                {p.text}
              </p>
            );
          return (
            <p key={i} className="text-lg leading-8 text-cream/75">
              {p.text}
            </p>
          );
        })}
      </div>
    </article>
  );
}
