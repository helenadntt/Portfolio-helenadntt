"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FolderGit2, Star, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang } from "@/components/experience/LangProvider";
import { PlaceholderTag } from "@/components/ui/primitives";
import { CATEGORY_LABEL, PROJECT_CATEGORIES, PROJECTS, SOCIALS, STATUS_LABEL, type Project, type ProjectCategory } from "@/lib/content";

type Repo = { id: number; name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; updated_at: string; fork: boolean };

const STATUS_COLOR: Record<Project["status"], string> = {
  Live: "bg-lavender text-ink",
  Building: "bg-orange text-ink",
  Exploration: "bg-cream/15 text-cream",
  Loading: "border border-dashed border-orange/60 text-orange",
};

export default function DevLab() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const [open, setOpen] = useState<Project | null>(null);
  const { t, x } = useLang();
  const shown = PROJECTS.filter((p) => filter === "All" || p.categories.includes(filter));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div>
      <div role="toolbar" aria-label={t("Filter projects by category", "Filtrar projetos por categoria")} className="flex flex-wrap gap-2">
        {(["All", ...PROJECT_CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
              filter === c ? "bg-lavender text-ink" : "border border-cream/15 text-cream/70 hover:border-lavender hover:text-cream"
            }`}
          >
            {c === "All" ? t("All", "Todos") : x(CATEGORY_LABEL[c])}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-8 grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.li key={p.slug} className="min-w-0" layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
              <button
                type="button"
                onClick={() => setOpen(p)}
                className={`group block h-full w-full overflow-hidden rounded-2xl border text-left transition hover:-translate-y-1 ${
                  p.placeholder ? "border-dashed border-cream/20 bg-transparent" : "border-cream/10 bg-[#1a1516] hover:border-lavender/50"
                } ${i % 2 === 1 ? "md:translate-y-8 md:hover:translate-y-7" : ""}`}
              >
                <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-terracotta/80" aria-hidden />
                  <span className="h-2.5 w-2.5 rounded-full bg-orange/80" aria-hidden />
                  <span className="h-2.5 w-2.5 rounded-full bg-lavender/80" aria-hidden />
                  <span className="ml-2 min-w-0 truncate font-mono text-[11px] text-cream/45">~/lab/{p.slug}</span>
                  <span className={`ml-auto shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${STATUS_COLOR[p.status]}`}>{x(STATUS_LABEL[p.status])}</span>
                </div>
                <div className="p-6">
                  <p className="font-display text-3xl font-extrabold">{x(p.title)}</p>
                  <p className="mt-1 text-cream/60">{x(p.subtitle)}</p>
                  {p.placeholder ? (
                    <div className="mt-5">
                      <PlaceholderTag>{t("Coming soon", "Em breve")}</PlaceholderTag>
                    </div>
                  ) : (
                    <p className="mt-5 line-clamp-2 text-sm leading-6 text-cream/55">{x(p.purpose)}</p>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-md bg-cream/5 px-2 py-1 font-mono text-[10px] text-cream/65">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-lavender opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    {t("open case study →", "abrir o case →")}
                  </p>
                </div>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <GithubRepos />

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/75 p-3 backdrop-blur-sm md:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(null)}
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-title"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-lavender/30 bg-[#161213] p-6 md:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lavender">
                    {t("Case study", "Case")} · {x(STATUS_LABEL[open.status])}
                  </p>
                  <h3 id="case-title" className="mt-2 font-display text-4xl font-extrabold">
                    {x(open.title)}
                  </h3>
                  <p className="mt-1 text-cream/60">{x(open.subtitle)}</p>
                </div>
                <button type="button" autoFocus onClick={() => setOpen(null)} aria-label={t("Close case study", "Fechar case")} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream/10 hover:bg-cream hover:text-ink">
                  <X size={18} />
                </button>
              </div>
              {open.placeholder && (
                <div className="mt-5">
                  <PlaceholderTag>{t("Coming soon", "Em breve")}</PlaceholderTag>
                </div>
              )}
              <dl className="mt-8 grid gap-6">
                {(
                  [
                    [t("Purpose", "Objetivo"), open.purpose],
                    [t("The problem", "O problema"), open.problem],
                    [t("Process", "Processo"), open.process],
                    [t("My contribution", "Minha contribuição"), open.contribution],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="border-l-2 border-lavender/40 pl-4">
                    <dt className="font-mono text-[11px] uppercase tracking-widest text-cream/45">{k}</dt>
                    <dd className="mt-1 leading-7 text-cream/85">{x(v)}</dd>
                  </div>
                ))}
                <div className="border-l-2 border-lavender/40 pl-4">
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-cream/45">{t("Technologies", "Tecnologias")}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {open.stack.map((s) => (
                      <span key={s} className="rounded-md bg-lavender/10 px-2 py-1 font-mono text-[11px] text-lavender">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              {(open.repo || open.live) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {open.live && (
                    <a href={open.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-lavender px-5 py-3 text-sm font-bold text-ink">
                      {t("Live demo", "Ver no ar")} <ExternalLink size={14} aria-hidden />
                    </a>
                  )}
                  {open.repo && (
                    <a href={open.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-3 text-sm font-bold">
                      {t("Repository", "Repositório")} <FolderGit2 size={14} aria-hidden />
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Live list of Helena's public GitHub repositories, fetched from the GitHub API in the browser. */
function GithubRepos() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);
  const github = SOCIALS.find((s) => s.id === "github")!;
  const user = github.href.split("/").pop();
  const { lang, t } = useLang();

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=12`, { signal: ctrl.signal, headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Repo[]) => setRepos(data.filter((r) => !r.fork).slice(0, 6)))
      .catch((e) => {
        if (!ctrl.signal.aborted) setFailed(true);
        return e;
      });
    return () => ctrl.abort();
  }, [user]);

  return (
    <div className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-lavender">git log --public</p>
          <p className="mt-2 font-display text-3xl font-extrabold">{t("Live from GitHub", "Ao vivo do GitHub")}</p>
        </div>
        <a href={github.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 font-mono text-xs hover:border-lavender hover:text-lavender">
          {github.handle} <ExternalLink size={12} aria-hidden />
        </a>
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-busy={!repos && !failed}>
        {failed && <li className="text-sm text-cream/55">{t("Couldn't reach GitHub right now — visit the profile directly.", "Não consegui acessar o GitHub agora — visite o perfil direto.")}</li>}
        {!repos && !failed && [0, 1, 2].map((i) => <li key={i} className="h-28 animate-pulse rounded-2xl bg-cream/5" />)}
        {repos?.length === 0 && <li className="text-sm text-cream/55">{t("No public repositories yet.", "Ainda não há repositórios públicos.")}</li>}
        {repos?.map((r) => (
          <li key={r.id}>
            <a href={r.html_url} target="_blank" rel="noreferrer" className="block h-full rounded-2xl border border-cream/10 p-4 transition hover:border-lavender/50 hover:bg-lavender/5">
              <p className="flex items-center gap-2 font-mono text-sm font-bold text-cream">
                <FolderGit2 size={14} className="text-lavender" aria-hidden /> {r.name}
              </p>
              <p className="mt-2 line-clamp-2 text-xs text-cream/55">{r.description ?? t("No description.", "Sem descrição.")}</p>
              <p className="mt-3 flex items-center gap-3 font-mono text-[10px] text-cream/45">
                {r.language && <span>{r.language}</span>}
                <span className="flex items-center gap-1">
                  <Star size={10} aria-hidden /> {r.stargazers_count}
                </span>
                <span>
                  {t("updated", "atualizado")} {new Date(r.updated_at).toLocaleDateString(lang === "pt" ? "pt-BR" : "en-GB", { month: "short", year: "numeric" })}
                </span>
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
