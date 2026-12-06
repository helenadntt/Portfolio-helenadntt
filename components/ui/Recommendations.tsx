"use client";

import { motion } from "framer-motion";
import { ExternalLink, Shuffle } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/components/experience/LangProvider";
import { PlaceholderTag } from "@/components/ui/primitives";
import {
  NOW_LEARNING,
  REC_CATEGORIES,
  RECOMMENDATIONS,
  SPOTIFY_PLAYLISTS,
  spotifyEmbedUrl,
  type RecCategory,
  type Recommendation,
} from "@/lib/recommendations";

/** "Helena Recommends" — filterable shelf with a shuffle pick. Content lives in lib/recommendations.ts. */
export default function Recommendations({ categories, withPlaylist = false }: { categories: RecCategory[]; withPlaylist?: boolean }) {
  const [tab, setTab] = useState<RecCategory | "all">("all");
  const [pick, setPick] = useState<Recommendation | null>(null);
  const { t, x } = useLang();
  const pool = RECOMMENDATIONS.filter((r) => categories.includes(r.category));
  const visible = tab === "all" ? pool : pool.filter((r) => r.category === tab);
  const shownCats = tab === "all" ? categories : [tab];
  const playlists = withPlaylist ? SPOTIFY_PLAYLISTS.map((p) => ({ ...p, embed: spotifyEmbedUrl(p.url) })).filter((p) => p.embed) : [];

  function shuffle() {
    const options = visible.filter((r) => r !== pick);
    const list = options.length ? options : visible;
    if (list.length) setPick(list[Math.floor(Math.random() * list.length)]);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="toolbar" aria-label={t("Filter recommendations", "Filtrar recomendações")} className="flex flex-wrap gap-2">
          {(["all", ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={tab === c}
              onClick={() => {
                setTab(c);
                setPick(null);
              }}
              className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
                tab === c ? "bg-accent text-ink" : "border border-cream/20 text-cream/70 hover:text-cream"
              }`}
            >
              {c === "all" ? t("All", "Tudo") : `${REC_CATEGORIES[c].emoji} ${x(REC_CATEGORIES[c].label)}`}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={shuffle}
          disabled={visible.length === 0}
          className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-bold text-ink transition hover:bg-terracotta hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Shuffle size={14} aria-hidden /> {t("Surprise me", "Me surpreenda")}
        </button>
      </div>

      <div aria-live="polite">
        {pick && (
            <motion.div
              key={`${pick.category}-${x(pick.title)}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass hud-corners mt-6 rounded-3xl p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
                {REC_CATEGORIES[pick.category].emoji} {t("Helena says: try this", "A Helena indica")}
                {pick.group ? ` · ${x(pick.group)}` : ""}
              </p>
              <RecBody rec={pick} large />
            </motion.div>
          )}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shownCats.map((cat) => {
          const items = visible.filter((r) => r.category === cat);
          if (items.length === 0) {
            return (
              <div key={cat} className="flex min-h-40 flex-col justify-between rounded-3xl border border-dashed border-cream/20 p-5">
                <div>
                  <p className="font-display text-xl font-bold">
                    {REC_CATEGORIES[cat].emoji} {x(REC_CATEGORIES[cat].label)}
                  </p>
                  <p className="mt-1 text-sm text-cream/50">{x(REC_CATEGORIES[cat].hint)}</p>
                </div>
                <div className="mt-4">
                  <PlaceholderTag>List coming soon</PlaceholderTag>
                </div>
              </div>
            );
          }
          const groups = [...new Set(items.map((r) => (r.group ? x(r.group) : "")))];
          return (
            <article key={cat} className={`glass rounded-3xl p-5 ${items.length > 12 ? "md:col-span-2" : ""}`}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-xl font-bold">
                  {REC_CATEGORIES[cat].emoji} {x(REC_CATEGORIES[cat].label)}
                </p>
                <span className="font-mono text-[10px] text-cream/40">{items.length}</span>
              </div>
              <div className="mt-4 space-y-4">
                {groups.map((g) => (
                  <div key={g}>
                    {g && <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">{g}</p>}
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {items
                        .filter((r) => (r.group ? x(r.group) : "") === g)
                        .map((r) => (
                          <li key={x(r.title)}>
                            <button
                              type="button"
                              onClick={() => setPick(r)}
                              title={[r.by, r.note && x(r.note)].filter(Boolean).join(" — ") || undefined}
                              className={`rounded-full border px-3 py-1.5 text-left text-sm transition hover:border-accent hover:text-cream ${
                                pick === r ? "border-accent bg-accent/15 text-cream" : "border-cream/15 text-cream/80"
                              }`}
                            >
                              {x(r.title)}
                              {r.by && <span className="text-cream/45"> · {r.by}</span>}
                              {r.note && <span className="ml-1 text-accent" aria-hidden>★</span>}
                            </button>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {withPlaylist && (
        <div className="mt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/50">{t("On repeat · playlists", "No repeat · playlists")}</p>
          {playlists.length > 0 ? (
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {playlists.map((p) => (
                <div key={p.url}>
                  <p className="mb-2 font-display text-lg font-bold">{x(p.title)}</p>
                  <iframe
                    title={`Playlist: ${x(p.title)}`}
                    src={p.embed!}
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    className="h-[352px] w-full rounded-2xl border-0"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-3xl border border-dashed border-cream/20 p-6">
              <PlaceholderTag>Playlists coming soon</PlaceholderTag>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function RecBody({ rec, large = false }: { rec: Recommendation; large?: boolean }) {
  const { t, x } = useLang();
  return (
    <>
      <p className={`mt-2 font-display font-extrabold leading-tight ${large ? "text-3xl" : "text-xl"}`}>{x(rec.title)}</p>
      {rec.by && <p className="text-sm text-cream/60">{rec.by}</p>}
      {rec.note && <p className="mt-3 text-sm leading-6 text-cream/75">&ldquo;{x(rec.note)}&rdquo;</p>}
      {rec.link && (
        <a href={rec.link} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline">
          {t("open", "abrir")} <ExternalLink size={12} aria-hidden />
        </a>
      )}
    </>
  );
}

/** "Now learning" card for Tech Mode. */
export function NowLearning() {
  const { x } = useLang();
  return (
    <div className="rounded-3xl border border-lavender/30 bg-[#141011] p-6 font-mono">
      <p className="text-[11px] uppercase tracking-[0.3em] text-lavender">$ cat now_learning.txt</p>
      {NOW_LEARNING.length === 0 ? (
        <div className="mt-4">
          <PlaceholderTag>Coming soon</PlaceholderTag>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {NOW_LEARNING.map((n) => (
            <li key={n.topic}>
              <span className="text-cream">▸ {n.topic}</span>
              {n.why && <span className="block pl-4 text-sm text-cream/55">{x(n.why)}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
