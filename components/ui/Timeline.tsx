"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/components/experience/LangProvider";
import type { TimelineItem } from "@/lib/content";
import { L, type Txt } from "@/lib/i18n";

const KIND_LABEL: Record<TimelineItem["kind"], Txt> = {
  education: L("Education", "Formação"),
  teaching: L("Teaching", "Monitoria"),
  work: L("Work", "Trabalho"),
  community: L("Community", "Comunidade"),
  leadership: L("Leadership", "Liderança"),
  event: L("Event", "Evento"),
};

/** Filterable, expandable vertical timeline. */
export default function Timeline({ items, kinds }: { items: TimelineItem[]; kinds?: TimelineItem["kind"][] }) {
  const available = kinds ?? [...new Set(items.map((i) => i.kind))];
  const [filter, setFilter] = useState<TimelineItem["kind"] | "all">("all");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const { t, x } = useLang();
  const shown = items.filter((i) => available.includes(i.kind) && (filter === "all" || i.kind === filter));

  return (
    <div>
      <div role="toolbar" aria-label={t("Filter timeline", "Filtrar linha do tempo")} className="flex flex-wrap gap-2">
        {(["all", ...available] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
            className={`rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition ${
              filter === k ? "bg-accent text-ink" : "border border-cream/15 text-cream/65 hover:text-cream"
            }`}
          >
            {k === "all" ? t("All", "Tudo") : x(KIND_LABEL[k])}
          </button>
        ))}
      </div>

      <ol className="relative mt-10 border-l border-cream/15 pl-8">
        {shown.map((item, i) => {
          const isOpen = openIdx === i;
          return (
            <motion.li
              key={x(item.title)}
              layout
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="relative pb-8 last:pb-0"
            >
              <span
                className={`absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 transition ${isOpen ? "border-accent bg-accent" : "border-accent bg-ink"}`}
                aria-hidden
              />
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group w-full text-left"
              >
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">{x(item.when)}</span>
                  <span className="rounded-full border border-cream/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-cream/50">
                    {x(KIND_LABEL[item.kind])}
                  </span>
                </span>
                <span className="mt-1 block font-display text-2xl font-bold transition group-hover:text-accent">{x(item.title)}</span>
                <span className="block text-sm text-cream/55">{x(item.org)}</span>
              </button>
              <motion.div initial={false} animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }} className="overflow-hidden">
                <p className="mt-3 max-w-xl leading-7 text-cream/75">{x(item.description)}</p>
              </motion.div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
