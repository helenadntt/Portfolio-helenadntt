"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useLang } from "@/components/experience/LangProvider";
import { useModeTransition } from "@/components/experience/TransitionProvider";
import { PROFILE, PROJECTS, ROLES, SOCIALS, STACK, STATUS_LABEL, TIMELINE } from "@/lib/content";
import { CV_PDF } from "@/lib/cv";
import { L, tx, type Lang, type Txt } from "@/lib/i18n";
import { MODES, type Destination } from "@/lib/modes";
import { REC_CATEGORIES, RECOMMENDATIONS, type RecCategory } from "@/lib/recommendations";
import { openRally, unlock } from "@/lib/store";

type Line = { kind: "in" | "out" | "err" | "sys"; body: ReactNode };

const PUBLIC_COMMANDS: [string, Txt][] = [
  ["whoami", L("who is running this machine", "quem está rodando esta máquina")],
  ["about", L("the short version of Helena", "a versão curta da Helena")],
  ["projects", L("list projects in the Dev Lab", "lista os projetos do Dev Lab")],
  ["skills", L("tech stack, grouped", "stack, por grupo")],
  ["experience", L("professional & academic journey", "trajetória profissional e acadêmica")],
  ["cv", L("view or download résumé (PDF)", "ver ou baixar currículo (PDF)")],
  ["contact", L("open a channel", "abre um canal")],
  ["modes", L("list career modes", "lista os modos de carreira")],
  ["recommend [type]", L("a random pick (music, books, films...)", "uma indicação aleatória (music, books, films...)")],
  ["cd <mode>", L("travel to a mode (model, tech, athlete, leader, all-access)", "vai para um modo (model, tech, athlete, leader, all-access)")],
  ["clear", L("clean the screen", "limpa a tela")],
  ["history", L("what you typed so far", "o que você digitou até agora")],
];

const SECRET = ["sudo hire-helena", "rally", "coffee", "futevolei", "ls -a", "cat .secrets", "rm -rf /", "42", "konami", "exit"];
const ALL = [...PUBLIC_COMMANDS.map(([c]) => c.split(" ")[0]), ...SECRET];

const welcome = (lang: Lang): Line[] => [
  { kind: "sys", body: tx(lang, L("HELENA.EXE terminal v2026.12 — type `help` to start.", "terminal HELENA.EXE v2026.12 — digite `help` para começar.")) },
  {
    kind: "sys",
    body: tx(lang, L("tip: ↑/↓ for history, Tab to autocomplete. Some commands are… not listed.", "dica: ↑/↓ para o histórico, Tab para autocompletar. Alguns comandos… não estão na lista.")),
  },
];

export default function Terminal() {
  const { lang, t, x } = useLang();
  const [lines, setLines] = useState<Line[]>(() => welcome(lang));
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
                    <span className="text-cream/60">{x(d)}</span>
                  </li>
                ))}
              </ul>
            ),
          },
        ];
      case "whoami":
        return [{ kind: "out", body: t(`visitor — but this machine belongs to helena_trombetta. ${x(PROFILE.role)}.`, `visitante — mas esta máquina pertence a helena_trombetta. ${x(PROFILE.role)}.`) }];
      case "about":
        return [{ kind: "out", body: x(PROFILE.shortBio) }];
      case "projects":
      case "ls projects":
        return [
          {
            kind: "out",
            body: (
              <ul>
                {PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <span className="text-orange">[{x(STATUS_LABEL[p.status]).toLowerCase()}]</span> <span className="text-cream">{x(p.title)}</span>{" "}
                    <span className="text-cream/50">— {x(p.subtitle)}</span>
                  </li>
                ))}
              </ul>
            ),
          },
          { kind: "sys", body: t("scroll up to the Dev Lab for full case studies.", "role para cima até o Dev Lab para ver os cases completos.") },
        ];
      case "skills":
      case "stack":
        return [
          {
            kind: "out",
            body: (
              <ul>
                {STACK.map((g) => (
                  <li key={x(g.group)}>
                    <span className="inline-block w-28 text-lavender">{x(g.group)}</span>
                    {g.items.map((i) => x(i.name)).join(" · ")}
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
                  <li key={x(r.title)}>
                    <span className="text-terracotta">▸</span> {x(r.title)} <span className="text-cream/50">@ {x(r.org)}</span>
                  </li>
                ))}
              </ul>
            ),
          },
          { kind: "sys", body: t(`${TIMELINE.length} entries in the journey log. Try \`cd leader\` for the community side.`, `${TIMELINE.length} entradas no log da jornada. Tente \`cd leader\` para o lado da comunidade.`) },
        ];
      case "cv": {
        const pdf = CV_PDF[lang];
        return [
          {
            kind: "out",
            body: (
              <span>
                <a href={pdf.href} download={pdf.filename} className="text-lavender underline">
                  → {pdf.filename}
                </a>{" "}
                <span className="text-cream/50">({t("or type `cd cv` to view online", "ou digite `cd cv` para ver online")})</span>
              </span>
            ),
          },
        ];
      }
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
          { kind: "sys", body: t("connection established. let's create something.", "conexão estabelecida. vamos criar algo.") },
        ];
      case "modes":
      case "ls":
        return [
          {
            kind: "out",
            body: MODES.map((m) => `${m.id}/`).join("   ") + "   all-access/   cv/   contact/",
          },
        ];
      case "history":
        return [{ kind: "out", body: history.length ? history.map((h, i) => `${i + 1}  ${h}`).join("\n") : t("(empty)", "(vazio)") }];
      case "date":
        return [{ kind: "out", body: new Date().toLocaleString(lang === "pt" ? "pt-BR" : "en-GB") }];

      /* --------------------------- secrets --------------------------- */
      case "sudo hire-helena":
      case "sudo hire helena":
        secret();
        return [
          { kind: "sys", body: t("[sudo] password for recruiter: ********", "[sudo] senha do recrutador: ********") },
          { kind: "out", body: t("✔ access granted. Excellent decision. Opening a channel…", "✔ acesso liberado. Excelente decisão. Abrindo um canal…") },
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
        return [{ kind: "out", body: t("booting RALLY MODE… no hands allowed.", "iniciando RALLY MODE… sem usar as mãos.") }];
      case "coffee":
        secret();
        return [{ kind: "out", body: t("☕ brewing… error 418: I'm a teapot. Try again after the next deploy.", "☕ passando café… erro 418: sou um bule. Tente de novo depois do próximo deploy.") }];
      case "futevolei":
      case "futevôlei":
        secret();
        return [{ kind: "out", body: t("football + volleyball + sand. Feet, chest and head only. Hands? Absolutely not.", "futebol + vôlei + areia. Só pé, peito e cabeça. Mão? Nem pensar.") }];
      case "ls -a":
        secret();
        return [{ kind: "out", body: "./   ../   .secrets   .curiosity   projects/   rally.exe" }];
      case "cat .secrets":
        secret();
        return [
          {
            kind: "out",
            body: t(
              "1. there is a volleyball hidden on almost every page.\n2. the Konami code still works here.\n3. you are already better at this than 90% of visitors.",
              "1. tem uma bola escondida em quase toda página.\n2. o código Konami ainda funciona aqui.\n3. você já está melhor nisso que 90% dos visitantes.",
            ),
          },
        ];
      case "cat .curiosity":
        secret();
        return [{ kind: "out", body: t("∞ (overflow handled gracefully)", "∞ (overflow tratado com elegância)") }];
      case "rm -rf /":
      case "sudo rm -rf /":
        secret();
        return [{ kind: "err", body: t("nice try. this universe is read-only for visitors 🙂", "boa tentativa. este universo é somente leitura para visitantes 🙂") }];
      case "42":
        secret();
        return [{ kind: "out", body: t("the answer is correct. the question is still in code review.", "a resposta está certa. a pergunta ainda está em code review.") }];
      case "konami":
        secret();
        return [{ kind: "out", body: t("↑ ↑ ↓ ↓ ← → ← → B A — but not here. Click outside the terminal first.", "↑ ↑ ↓ ↓ ← → ← → B A — mas não aqui. Clique fora do terminal primeiro.") }];
      case "exit":
        secret();
        return [{ kind: "out", body: t("you can check out any time you like, but you can never leave. (try `cd home`)", "você pode sair quando quiser, mas nunca vai embora de verdade. (tente `cd home`)") }];
    }

    if (lower.startsWith("cd ")) {
      const target = lower.slice(3).replace(/\/$/, "").replace(/^~$/, "home").replace(/^\.\.$/, "home");
      const valid: Destination[] = ["home", "all-access", "contact", "cv", ...MODES.map((m) => m.id)];
      if ((valid as string[]).includes(target)) {
        window.setTimeout(() => goTo(target as Destination), 300);
        return [{ kind: "out", body: t(`switching to ${target}…`, `indo para ${target}…`) }];
      }
      return [{ kind: "err", body: t(`cd: no such mode: ${target}. try \`modes\`.`, `cd: modo não encontrado: ${target}. tente \`modes\`.`) }];
    }
    if (lower === "recommend" || lower.startsWith("recommend ")) {
      const arg = lower.slice(10).trim();
      const cats = Object.keys(REC_CATEGORIES) as RecCategory[];
      const cat = cats.find((c) => c === arg || c.startsWith(arg) || x(REC_CATEGORIES[c].label).toLowerCase().startsWith(arg));
      if (arg && !cat) return [{ kind: "err", body: t(`recommend: unknown type "${arg}". try: ${cats.join(", ")}`, `recommend: tipo desconhecido "${arg}". tente: ${cats.join(", ")}`) }];
      const pool = RECOMMENDATIONS.filter((r) => !cat || r.category === cat);
      if (!pool.length) return [{ kind: "sys", body: t("this list is still loading… come back soon.", "esta lista ainda está carregando… volte em breve.") }];
      const r = pool[Math.floor(Math.random() * pool.length)];
      return [
        {
          kind: "out",
          body: `${REC_CATEGORIES[r.category].emoji} ${x(r.title)}${r.by ? ` — ${r.by}` : ""}${r.note ? `
   "${x(r.note)}"` : ""}`,
        },
      ];
    }
    if (lower.startsWith("echo ")) return [{ kind: "out", body: cmd.slice(5) }];
    if (lower === "sudo" || lower.startsWith("sudo "))
      return [{ kind: "err", body: t("visitor is not in the sudoers file. This incident will be reported (to nobody).", "visitante não está no arquivo sudoers. Este incidente será reportado (para ninguém).") }];

    return [{ kind: "err", body: t(`command not found: ${cmd}. type \`help\`.`, `comando não encontrado: ${cmd}. digite \`help\`.`) }];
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
        aria-label={t("Terminal output", "Saída do terminal")}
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
            aria-label={t("Type a terminal command", "Digite um comando")}
            className="flex-1 bg-transparent text-cream caret-lavender outline-none"
            placeholder={t("type help", "digite help")}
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
