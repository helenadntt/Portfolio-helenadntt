"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/components/experience/LangProvider";

export type NetNode = {
  id: string;
  label: string;
  /** position in % of the canvas */
  x: number;
  y: number;
  description: string;
  tag?: string;
  core?: boolean;
};

/**
 * An interactive network of ideas. Nodes are real <button>s (keyboard and
 * screen-reader friendly) laid over an SVG of edges. Selecting a node lights
 * up its connections and shows its description.
 */
export default function NodeNetwork({
  nodes,
  edges,
  label,
  color = "var(--accent)",
  initial,
}: {
  nodes: NetNode[];
  edges: [string, string][];
  label: string;
  color?: string;
  initial?: string;
}) {
  const { t } = useLang();
  const [selected, setSelected] = useState<string>(initial ?? nodes[0].id);
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const connected = new Set(edges.filter(([a, b]) => a === selected || b === selected).flat());
  const current = byId[selected];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
      <div className="glass relative aspect-[4/3] w-full overflow-hidden rounded-3xl md:aspect-[16/10]" role="group" aria-label={label}>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {edges.map(([a, b]) => {
            const on = a === selected || b === selected;
            return (
              <line
                key={`${a}-${b}`}
                x1={byId[a].x}
                y1={byId[a].y}
                x2={byId[b].x}
                y2={byId[b].y}
                stroke={on ? color : "rgb(246 240 231 / 0.14)"}
                strokeWidth={on ? 0.45 : 0.25}
                vectorEffect="non-scaling-stroke"
                className={on ? "edge-flow" : ""}
                style={{ strokeWidth: on ? 2 : 1 }}
              />
            );
          })}
        </svg>
        {nodes.map((n) => {
          const isSel = n.id === selected;
          const isConn = connected.has(n.id);
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => setSelected(n.id)}
              onMouseEnter={() => setSelected(n.id)}
              aria-pressed={isSel}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              <span
                className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-bold transition md:text-xs ${
                  isSel ? "scale-110 text-ink" : isConn ? "border-cream/40 bg-ink/80 text-cream" : "border-cream/15 bg-ink/70 text-cream/60"
                } ${n.core ? "md:px-4 md:py-2 md:text-sm" : ""}`}
                style={isSel ? { background: color, borderColor: color, boxShadow: `0 0 30px ${color}` } : undefined}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: isSel ? "#1b1716" : color }} aria-hidden />
                {n.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="glass rounded-3xl p-6" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={current.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color }}>
              {current.tag ?? t("node", "nó")}
            </p>
            <p className="mt-3 font-display text-2xl font-extrabold">{current.label}</p>
            <p className="mt-3 leading-7 text-cream/70">{current.description}</p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-cream/40">{t("Connected to", "Conectado a")}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {[...connected]
                .filter((id) => id !== current.id)
                .map((id) => (
                  <li key={id}>
                    <button type="button" onClick={() => setSelected(id)} className="rounded-full border border-cream/15 px-2.5 py-1 text-xs text-cream/75 hover:border-cream/50">
                      {byId[id].label}
                    </button>
                  </li>
                ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
