"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useModeTransition } from "@/components/experience/TransitionProvider";
import { PROFILE, PROJECTS, ROLES, SOCIALS, STACK, TIMELINE } from "@/lib/content";
import { MODES, type Destination } from "@/lib/modes";
import { REC_CATEGORIES, RECOMMENDATIONS, type RecCategory } from "@/lib/recommendations";
import { openRally, unlock } from "@/lib/store";

type Line = { kind: "in" | "out" | "err" | "sys"; body: ReactNode };

const PUBLIC_COMMANDS: [string, string][] = [
  ["whoami", "who is running this machine"],
  ["about", "the short version of Helena"],
  ["projects", "list projects in the Dev Lab"],
  ["skills", "tech stack, grouped"],
  ["experience", "professional & academic journey"],
  ["contact", "open a channel"],
  ["modes", "list career modes"],
  ["recommend [type]", "a random pick (music, books, films, languages...)"],
  ["cd <mode>", "travel to a mode (model, tech, athlete, leader, all-access)"],
  ["clear", "clean the screen"],
  ["history", "what you typed so far"],
];

const SECRET = ["sudo hire-helena", "rally", "coffee", "futevolei", "ls -a", "cat .secrets", "rm -rf /", "42", "konami", "exit"];
const ALL = [...PUBLIC_COMMANDS.map(([c]) => c.split(" ")[0]), ...SECRET];

const WELCOME: Line[] = [
  { kind: "sys", body: "HELENA.EXE terminal v2026.12 — type `help` to start." },
  { kind: "sys", body: "tip: ↑/↓ for history, Tab to autocomplete. Some commands are… not listed." },
];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { goTo } = useModeTransition();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  function secret() {
    unlock("root-access");
  }

  function run(raw: string): Line[] | "clear" {
    const cmd = raw.trim().replace(/\s+/g, " ");
    const lower = cmd.toLowerCase();
    if (!cmd) return [];

    switch (lower) {
      case "help":
        return [
          {
            kind: "out",
            body: (
              <ul>
                {PUBLIC_COMMANDS.map(([c, d]) => (
                  <li key={c}>
                    <span className="inline-block w-40 text-lavender">{c}</span>
                    <span className="text-cream/60">{d}</span>
                  </li>
                ))}
              </ul>
            ),
          },
        ];
      case "whoami":
        return [{ kind: "out", body: `visitor — but this machine belongs to ${PROFILE.name.toLowerCase().replace(" ", "_")}. ${PROFILE.role}.` }];
      case "about":
        return [{ kind: "out", body: PROFILE.shortBio }];
      case "projects":
      case "ls projects":
        return [
          {
            kind: "out",
            body: (
              <ul>
                {PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <span className="text-orange">[{p.status.toLowerCase()}]</span> <span className="text-cream">{p.title}</span>{" "}
                    <span className="text-cream/50">— {p.subtitle}</span>
                  </li>
                ))}
              </ul>
            ),
          },
          { kind: "sys", body: "scroll up to the Dev Lab for full case studies." },
        ];
      case "skills":
      case "stack":
        return [
          {
            kind: "out",
            body: (
              <ul>
                {STACK.map((g) => (
                  <li key={g.group}>
                    <span className="inline-block w-28 text-lavender">{g.group}</span>
                    {g.items.map((i) => i.name).join(" · ")}
                  </li>
                ))}
              </ul>
            ),
          },
        ];
      case "experience":
        return [
          {
            kind: "out",
            body: (
              <ul>
                {ROLES.map((r) => (
                  <li key={r.title}>
                    <span className="text-terracotta">▸</span> {r.title} <span className="text-cream/50">@ {r.org}</span>
                  </li>
                ))}
              </ul>
            ),
          },
          { kind: "sys", body: `${TIMELINE.length} entries in the journey log. Try \`cd leader\` for the community side.` },
        ];
      case "contact":
        return [
          {
            kind: "out",
            body: (
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s.id}>
                    <span className="inline-block w-28 text-lavender">{s.label}</span>
                    <a href={s.href} target="_blank" rel="noreferrer" className="underline decoration-dotted hover:text-lavender">
                      {s.handle}
                    </a>
                  </li>
                ))}
              </ul>
            ),
          },
          { kind: "sys", body: "connection established. let's create something." },
        ];
      case "modes":
      case "ls":
        return [
          {
            kind: "out",
            body: MODES.map((m) => `${m.id}/`).join("   ") + "   all-access/   contact/",
          },
        ];
      case "history":
        return [{ kind: "out", body: history.length ? history.map((h, i) => `${i + 1}  ${h}`).join("\n") : "(empty)" }];
      case "date":
        return [{ kind: "out", body: new Date().toString() }];

      /* --------------------------- secrets --------------------------- */
      case "sudo hire-helena":
      case "sudo hire helena":
        secret();
        return [
          { kind: "sys", body: "[sudo] password for recruiter: ********" },
          { kind: "out", body: "✔ access granted. Excellent decision. Opening a channel…" },
          {
            kind: "out",
            body: (
              <a href={SOCIALS[0].href} target="_blank" rel="noreferrer" className="text-lavender underline">
                → linkedin.com/in/helenadntt
              </a>
            ),
          },
        ];
      case "rally":
      case "play":
        secret();
        window.setTimeout(openRally, 400);
        return [{ kind: "out", body: "booting RALLY MODE… no hands allowed." }];
      case "coffee":
        secret();
        return [{ kind: "out", body: "☕ brewing… error 418: I'm a teapot. Try again after the next deploy." }];
      case "futevolei":
      case "futevôlei":
        secret();
        return [{ kind: "out", body: "football + volleyball + sand. Feet, chest and head only. Hands? Absolutely not." }];
      case "ls -a":
        secret();
        return [{ kind: "out", body: "./   ../   .secrets   .curiosity   projects/   rally.exe" }];
      case "cat .secrets":
        secret();
        return [
          {
            kind: "out",
            body: "1. there is a volleyball hidden on almost every page.\n2. the Konami code still works here.\n3. you are already better at this than 90% of visitors.",
          },
        ];
      case "cat .curiosity":
        secret();
        return [{ kind: "out", body: "∞ (overflow handled gracefully)" }];
      case "rm -rf /":
      case "sudo rm -rf /":
        secret();
        return [{ kind: "err", body: "nice try. this universe is read-only for visitors 🙂" }];
      case "42":
        secret();
        return [{ kind: "out", body: "the answer is correct. the question is still in code review." }];
      case "konami":
        secret();
        return [{ kind: "out", body: "↑ ↑ ↓ ↓ ← → ← → B A — but not here. Click outside the terminal first." }];
      case "exit":
        secret();
        return [{ kind: "out", body: "you can check out any time you like, but you can never leave. (try `cd home`)" }];
    }

    if (lower.startsWith("cd ")) {
      const target = lower.slice(3).replace(/\/$/, "").replace(/^~$/, "home").replace(/^\.\.$/, "home");
      const valid: Destination[] = ["home", "all-access", "contact", ...MODES.map((m) => m.id)];
      if ((valid as string[]).includes(target)) {
        window.setTimeout(() => goTo(target as Destination), 300);
        return [{ kind: "out", body: `switching to ${target}…` }];
      }
      return [{ kind: "err", body: `cd: no such mode: ${target}. try \`modes\`.` }];
    }
    if (lower === "recommend" || lower.startsWith("recommend ")) {
      const arg = lower.slice(10).trim();
      const cats = Object.keys(REC_CATEGORIES) as RecCategory[];
      const cat = cats.find((c) => c === arg || c.startsWith(arg) || REC_CATEGORIES[c].label.toLowerCase().startsWith(arg));
      if (arg && !cat) return [{ kind: "err", body: `recommend: unknown type "${arg}". try: ${cats.join(", ")}` }];
      const pool = RECOMMENDATIONS.filter((r) => !cat || r.category === cat);
      if (!pool.length) return [{ kind: "sys", body: `the ${cat ? REC_CATEGORIES[cat].label.toLowerCase() : "recommendations"} list is still being curated. come back soon.` }];
      const r = pool[Math.floor(Math.random() * pool.length)];
      return [
        {
          kind: "out",
          body: `${REC_CATEGORIES[r.category].emoji} ${r.title}${r.by ? ` — ${r.by}` : ""}${r.note ? `
   "${r.note}"` : ""}`,
        },
      ];
    }
    if (lower.startsWith("echo ")) return [{ kind: "out", body: cmd.slice(5) }];
    if (lower === "sudo" || lower.startsWith("sudo ")) return [{ kind: "err", body: "visitor is not in the sudoers file. This incident will be reported (to nobody)." }];

    return [{ kind: "err", body: `command not found: ${cmd}. type \`help\`.` }];
  }

  function submit() {
    const out = run(value);
    if (out === "clear" || value.trim().toLowerCase() === "clear") {
      setLines([]);
    } else {
      setLines((l) => [...l, { kind: "in", body: value }, ...out]);
    }
    if (value.trim()) setHistory((h) => [...h, value.trim()]);
    setCursor(-1);
    setValue("");
  }

  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === -1) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(-1);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "Tab") {
      const match = ALL.filter((c) => c.startsWith(value.toLowerCase()) && value.length > 0 && !SECRET.includes(c));
      if (match.length === 1) {
        e.preventDefault();
        setValue(match[0]);
      } else if (match.length > 1) {
        e.preventDefault();
        setLines((l) => [...l, { kind: "sys", body: match.join("   ") }]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-lavender/30 bg-[#141011] shadow-[0_30px_80px_-20px_rgb(169_139_203/0.35)]">
      <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-terracotta" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-orange" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-lavender" aria-hidden />
        <span className="ml-3 font-mono text-xs text-cream/50">visitor@helena.exe: ~</span>
      </div>
      <div
        ref={scrollRef}
        className="h-[380px] overflow-y-auto p-4 font-mono text-[13px] leading-6"
        onClick={() => inputRef.current?.focus()}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((l, i) => (
          <div
            key={i}
            className={`whitespace-pre-wrap ${
              l.kind === "in" ? "text-cream" : l.kind === "err" ? "text-terracotta" : l.kind === "sys" ? "text-cream/45" : "text-cream/85"
            }`}
          >
            {l.kind === "in" && <span className="text-lavender">➜ ~ </span>}
            {l.body}
          </div>
        ))}
        <div className="flex items-center">
          <label htmlFor="terminal-input" className="text-lavender">
            ➜ ~&nbsp;
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Type a terminal command"
            className="flex-1 bg-transparent text-cream caret-lavender outline-none"
            placeholder="type help"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-cream/10 p-3">
        {["whoami", "projects", "skills", "experience", "contact", "help"].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              const out = run(c);
              if (out !== "clear") setLines((l) => [...l, { kind: "in", body: c }, ...out]);
              setHistory((h) => [...h, c]);
            }}
            className="rounded-full border border-cream/15 px-3 py-1 font-mono text-[11px] text-cream/70 hover:border-lavender hover:text-lavender"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
