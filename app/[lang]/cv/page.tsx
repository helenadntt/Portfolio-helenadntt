import { ExternalLink, Globe, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CvActions from "@/components/cv/CvActions";
import { ModeFooter } from "@/components/experience/ModeShell";
import { FOUNDATIONS, PROFILE, PROJECTS, RECOMMENDATION, ROLES, SOCIALS, SPORT_MILESTONES, STACK, STATUS_LABEL, TIMELINE } from "@/lib/content";
import { hasLocale, tr, tx, type Txt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/cv">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(
    lang,
    "/cv",
    tr(lang, "CV — Helena Trombetta", "Currículo — Helena Trombetta"),
    tr(
      lang,
      "Curriculum Vitae of Helena Trombetta — Computer Science student at UNIESP, Software Development Intern at IKLI Tecnologia, AWS Student Builder Group Leader.",
      "Currículo de Helena Trombetta — Estudante de Ciência da Computação na UNIESP, Estagiária de Desenvolvimento na IKLI Tecnologia, Líder do AWS Student Builder Group.",
    ),
  );
}

export default async function CvPage({ params }: PageProps<"/[lang]/cv">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (en: string, pt: string) => tr(lang, en, pt);
  const x = (v: Txt) => tx(lang, v);

  const education = ROLES.find((r) => tx("en", r.kind) === "Education");
  const classRep = ROLES.find((r) => tx("en", r.title) === "Class Representative");
  const experience = [...TIMELINE]
    .filter((item) => item.kind !== "education" && item.kind !== "event")
    .reverse()
    .sort((a, b) => (a.kind === "work" ? -1 : b.kind === "work" ? 1 : 0));
  const events = TIMELINE.filter((item) => item.kind === "event");
  const realProjects = PROJECTS.filter((p) => !p.placeholder);
  const publicLinks = SOCIALS.filter((s) => s.id === "linkedin" || s.id === "github");

  return (
    <>
      <main id="main" className="min-h-screen px-4 pb-20 pt-28 md:px-8 md:pt-32 print:min-h-0 print:p-0">
        <div className="mx-auto max-w-[820px]">
          <CvActions />

          <article className="cv-sheet rounded-3xl border border-cream/15 bg-cream p-7 text-ink shadow-2xl sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
            {/* Header — public links only (no phone, no email) */}
            <header className="border-b-2 border-[#C66B4E] pb-4 print:pb-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl print:text-[24px] print:leading-tight">
                  {PROFILE.name}
                </h1>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink/70 print:text-[9.5px]">
                  <MapPin size={12} className="text-[#C66B4E] print:h-3 print:w-3" aria-hidden />
                  {x(PROFILE.location)}
                </span>
              </div>

              <p className="mt-1 font-display text-sm font-bold text-[#C66B4E] sm:text-base print:mt-0.5 print:text-[11.5px]">{x(PROFILE.role)}</p>

              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-ink/80 print:mt-2 print:gap-x-4 print:text-[9px]">
                <li>
                  <a href={`https://helenadntt.vercel.app/${lang}`} className="inline-flex items-center gap-1 underline decoration-[#C66B4E]/50 underline-offset-2 hover:text-[#C66B4E]">
                    <Globe size={11} aria-hidden />
                    helenadntt.vercel.app
                  </a>
                </li>
                {publicLinks.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 underline decoration-[#C66B4E]/50 underline-offset-2 hover:text-[#C66B4E]"
                    >
                      {s.label}: {s.handle}
                      <ExternalLink size={10} className="print:hidden" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </header>

            {/* Summary */}
            <section className="mt-4 print:mt-3" aria-labelledby="cv-summary">
              <h2 id="cv-summary" className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#C66B4E] print:text-[8.5px]">
                {t("Profile", "Perfil")}
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink/85 print:mt-1 print:text-[9.5px] print:leading-[1.45]">{x(PROFILE.shortBio)}</p>
            </section>

            {/* Experience & Leadership */}
            <section className="mt-5 print:mt-3.5" aria-labelledby="cv-experience">
              <h2 id="cv-experience" className="border-b border-ink/15 pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#C66B4E] print:text-[8.5px]">
                {t("Experience, Teaching & Leadership", "Experiência, Monitoria e Liderança")}
              </h2>
              <ul className="mt-2.5 space-y-2.5 print:mt-1.5 print:space-y-1.5">
                {experience.map((item) => (
                  <li key={`${x(item.when)}-${x(item.title)}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="text-[13px] font-bold text-ink print:text-[10px]">
                        {x(item.title)} <span className="font-normal text-ink/65">· {x(item.org)}</span>
                      </p>
                      <span className="font-mono text-[10.5px] text-ink/60 print:text-[8.5px]">{x(item.when)}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] leading-snug text-ink/75 print:text-[9px] print:leading-[1.35]">{x(item.description)}</p>
                  </li>
                ))}
                {classRep && (
                  <li>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="text-[13px] font-bold text-ink print:text-[10px]">
                        {x(classRep.title)} <span className="font-normal text-ink/65">· {x(classRep.org)}</span>
                      </p>
                      <span className="font-mono text-[10.5px] text-ink/60 print:text-[8.5px]">{x(classRep.note)}</span>
                    </div>
                  </li>
                )}
              </ul>
            </section>

            {/* Projects */}
            <section className="mt-5 print:mt-3.5" aria-labelledby="cv-projects">
              <h2 id="cv-projects" className="border-b border-ink/15 pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#C66B4E] print:text-[8.5px]">
                {t("Projects", "Projetos")}
              </h2>
              <ul className="mt-2.5 space-y-2 print:mt-1.5 print:space-y-1.5">
                {realProjects.map((p) => (
                  <li key={p.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="text-[13px] font-bold text-ink print:text-[10px]">
                        {x(p.title)} <span className="font-mono text-[10px] font-normal uppercase text-[#C66B4E] print:text-[8px]">[{x(STATUS_LABEL[p.status])}]</span>
                      </p>
                      <span className="font-mono text-[10px] text-ink/60 print:text-[8px]">{p.stack.join(" · ")}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] leading-snug text-ink/75 print:text-[9px] print:leading-[1.35]">{x(p.purpose)}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Technical Skills */}
            <section className="mt-5 print:mt-3.5" aria-labelledby="cv-skills">
              <h2 id="cv-skills" className="border-b border-ink/15 pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#C66B4E] print:text-[8.5px]">
                {t("Technical Skills", "Habilidades Técnicas")}
              </h2>
              <dl className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 print:mt-1.5 print:grid-cols-2 print:gap-y-1">
                {STACK.map((g) => (
                  <div key={x(g.group)} className="text-[12px] leading-snug print:text-[9px]">
                    <dt className="inline font-bold text-ink">{x(g.group)}: </dt>
                    <dd className="inline text-ink/75">{g.items.map((it) => x(it.name)).join(", ")}</dd>
                  </div>
                ))}
                <div className="text-[12px] leading-snug print:text-[9px]">
                  <dt className="inline font-bold text-ink">{t("Foundations", "Fundamentos")}: </dt>
                  <dd className="inline text-ink/75">{FOUNDATIONS.map((f) => x(f)).join(", ")}</dd>
                </div>
              </dl>
            </section>

            {/* Education & Events */}
            <section className="mt-5 print:mt-3.5" aria-labelledby="cv-education">
              <h2 id="cv-education" className="border-b border-ink/15 pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#C66B4E] print:text-[8.5px]">
                {t("Education & Events", "Formação e Eventos")}
              </h2>
              <ul className="mt-2 space-y-1.5 print:mt-1.5 print:space-y-1">
                {education && (
                  <li className="flex flex-wrap items-baseline justify-between gap-x-3 text-[12.5px] print:text-[9.5px]">
                    <span className="font-bold text-ink">
                      {x(education.title)} <span className="font-normal text-ink/65">· {x(education.org)}</span>
                    </span>
                    <span className="font-mono text-[10.5px] text-ink/60 print:text-[8.5px]">{x(education.note)}</span>
                  </li>
                )}
                {events.map((ev) => (
                  <li key={x(ev.title)} className="text-[12px] print:text-[9px]">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="font-bold text-ink">
                        {x(ev.title)} <span className="font-normal text-ink/65">· {x(ev.org)}</span>
                      </span>
                      <span className="font-mono text-[10.5px] text-ink/60 print:text-[8.5px]">{x(ev.when)}</span>
                    </div>
                    <p className="text-ink/75">{x(ev.description)}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Bottom 2-column: Languages & Athletics + Professor Endorsement */}
            <div className="mt-5 grid gap-5 border-t border-ink/15 pt-3.5 sm:grid-cols-2 print:mt-3.5 print:grid-cols-2 print:gap-5 print:pt-2.5">
              <section aria-labelledby="cv-extra">
                <h2 id="cv-extra" className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#C66B4E] print:text-[8.5px]">
                  {t("Languages & Athletics", "Idiomas e Esporte")}
                </h2>
                <p className="mt-1.5 text-[12px] text-ink/80 print:mt-1 print:text-[9px]">{PROFILE.languages.map((l) => x(l)).join(" · ")}</p>
                <p className="mt-1.5 text-[11.5px] leading-snug text-ink/70 print:mt-1 print:text-[8.5px]">
                  <strong className="text-ink">Futevôlei: </strong>
                  {SPORT_MILESTONES.map((m) => `${x(m.place)} — ${m.title}${m.year ? ` (${m.year})` : ""}`).join(" · ")}
                </p>
              </section>

              <section aria-labelledby="cv-endorsement">
                <h2 id="cv-endorsement" className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#C66B4E] print:text-[8.5px]">
                  {t("Endorsement", "Recomendação")}
                </h2>
                <blockquote className="mt-1.5 border-l-2 border-[#C66B4E] pl-2.5 text-[11.5px] italic leading-snug text-ink/80 print:mt-1 print:text-[8.5px] print:leading-[1.35]">
                  &ldquo;{lang === "pt" ? RECOMMENDATION.quote : RECOMMENDATION.translation}&rdquo;
                </blockquote>
                <p className="mt-1 font-mono text-[10px] text-ink/55 print:text-[8px]">— {x(RECOMMENDATION.author)}</p>
              </section>
            </div>
          </article>
        </div>
      </main>
      <div className="print:hidden">
        <ModeFooter />
      </div>
    </>
  );
}
