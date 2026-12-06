"use client";

import { ChevronLeft, ChevronRight, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/experience/LangProvider";
import { tr } from "@/lib/i18n";
import { sfx } from "@/lib/sound";
import { setMuted, setRallyBest, unlock, useExperience } from "@/lib/store";

/* ------------------------------------------------------------------
   RALLY MODE — a futevôlei keep-up game on <canvas>.
   - Fixed-timestep-ish loop with dt clamping
   - Progressive difficulty: gravity ↑, contact zone ↓, wind ↑
   - Keyboard (←/→, A/D, Space), pointer drag, on-screen touch buttons
   - Personal record + achievements persisted via the experience store
   ------------------------------------------------------------------ */

const W = 360;
const H = 540;
const BALL_R = 14;
const PAD_Y = H - 78;
const PLAYER_SPEED = 430;

type Phase = "idle" | "playing" | "over";

type Particle = { x: number; y: number; vx: number; vy: number; life: number; color: string };

type Game = {
  bx: number;
  by: number;
  vx: number;
  vy: number;
  spin: number;
  px: number;
  pvx: number;
  targetX: number | null;
  touches: number;
  streak: number;
  bestStreak: number;
  t: number;
  flash: { text: string; life: number } | null;
  particles: Particle[];
  shake: number;
};

const COLORS = ["#C66B4E", "#F6F0E7", "#A98BCB", "#D98A55"];

function difficulty(touches: number) {
  return {
    level: 1 + Math.floor(touches / 5),
    gravity: Math.min(780 + touches * 16, 1450),
    padW: Math.max(52, 100 - touches * 1.6),
    wind: Math.min(touches * 4.5, 140),
  };
}

function newGame(): Game {
  return {
    bx: W / 2,
    by: 120,
    vx: (Math.random() - 0.5) * 80,
    vy: 0,
    spin: 0,
    px: W / 2,
    pvx: 0,
    targetX: null,
    touches: 0,
    streak: 0,
    bestStreak: 0,
    t: 0,
    flash: null,
    particles: [],
    shake: 0,
  };
}

export default function RallyGame({ autoFocus = false }: { autoFocus?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const game = useRef<Game>(newGame());
  const keys = useRef({ left: false, right: false });
  const bestAtStart = useRef(0);
  const { rallyBest, muted } = useExperience();
  const { lang, t: say } = useLang();
  const mutedRef = useRef(muted);
  const [phase, setPhase] = useState<Phase>("idle");
  const [touches, setTouches] = useState(0);
  const [streak, setStreak] = useState(0);
  const [result, setResult] = useState<{ touches: number; record: boolean; bestStreak: number } | null>(null);
  const [announce, setAnnounce] = useState("");

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const play = useCallback((fn: () => void) => {
    if (!mutedRef.current) fn();
  }, []);

  const start = useCallback(() => {
    sfx.unlockAudio();
    game.current = newGame();
    bestAtStart.current = rallyBest;
    setTouches(0);
    setStreak(0);
    setResult(null);
    setPhase("playing");
    setAnnounce(say("Rally started. Keep the ball in the air.", "Rally começou. Mantenha a bola no ar."));
    play(sfx.start);
    wrapRef.current?.focus();
  }, [play, rallyBest, say]);

  /* ---------------------------- game loop ---------------------------- */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas.getContext("2d");
    if (!c) return;
    const ctx2d: CanvasRenderingContext2D = c;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const displayFont = getComputedStyle(document.documentElement).getPropertyValue("--font-syne").trim() || "system-ui, sans-serif";
    let raf = 0;
    let last = performance.now();

    function burst(x: number, y: number, n: number) {
      const g = game.current;
      const count = reduce ? Math.ceil(n / 3) : n;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 80 + Math.random() * 260;
        g.particles.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s - 120,
          life: 0.6 + Math.random() * 0.8,
          color: COLORS[i % COLORS.length],
        });
      }
    }

    function endRally() {
      const g = game.current;
      const prev = bestAtStart.current;
      const record = g.touches > prev;
      play(sfx.miss);
      if (g.touches >= 1) unlock("first-touch");
      if (record && prev > 0) unlock("competitive-mode");
      if (record) {
        setRallyBest(g.touches);
        burst(W / 2, H / 2, 90);
        play(sfx.milestone);
      }
      setResult({ touches: g.touches, record, bestStreak: g.bestStreak });
      setAnnounce(
        tr(lang, `Rally over. ${g.touches} touches.`, `Fim do rally. ${g.touches} toques.`) +
          (record ? tr(lang, " New personal record!", " Novo recorde pessoal!") : ""),
      );
      setPhase("over");
    }

    function update(dt: number) {
      const g = game.current;
      const d = difficulty(g.touches);
      g.t += dt;

      // player
      let dir = 0;
      if (keys.current.left) dir -= 1;
      if (keys.current.right) dir += 1;
      const prevX = g.px;
      if (dir !== 0) {
        g.targetX = null;
        g.px += dir * PLAYER_SPEED * dt;
      } else if (g.targetX !== null) {
        g.px += (g.targetX - g.px) * Math.min(1, dt * 14);
      }
      g.px = Math.max(d.padW / 2, Math.min(W - d.padW / 2, g.px));
      g.pvx = (g.px - prevX) / Math.max(dt, 0.001);

      // ball
      g.vy += d.gravity * dt;
      g.vx += Math.sin(g.t * 0.8) * d.wind * dt;
      g.vx = Math.max(-420, Math.min(420, g.vx));
      g.bx += g.vx * dt;
      g.by += g.vy * dt;
      g.spin += g.vx * dt * 0.05;

      if (g.bx < BALL_R) {
        g.bx = BALL_R;
        g.vx = Math.abs(g.vx) * 0.85;
      } else if (g.bx > W - BALL_R) {
        g.bx = W - BALL_R;
        g.vx = -Math.abs(g.vx) * 0.85;
      }
      if (g.by < BALL_R) {
        g.by = BALL_R;
        g.vy = Math.abs(g.vy) * 0.4;
      }

      // contact
      const half = d.padW / 2;
      if (g.vy > 0 && g.by + BALL_R >= PAD_Y && g.by + BALL_R <= PAD_Y + 26 && Math.abs(g.bx - g.px) <= half + BALL_R * 0.55) {
        const offset = Math.max(-1, Math.min(1, (g.bx - g.px) / half));
        const perfect = Math.abs(offset) < 0.22;
        const apex = H * (0.5 + Math.random() * 0.25);
        g.vy = -Math.sqrt(2 * d.gravity * apex);
        g.vx = offset * 240 + g.pvx * 0.25 + (Math.random() - 0.5) * 40;
        g.by = PAD_Y - BALL_R;
        g.touches += 1;
        g.streak = perfect ? g.streak + 1 : 0;
        g.bestStreak = Math.max(g.bestStreak, g.streak);
        burst(g.bx, PAD_Y, perfect ? 14 : 6);
        if (!reduce) g.shake = perfect ? 5 : 2;

        play(() => sfx.hit(g.touches));
        if (perfect) play(sfx.perfect);

        const t = g.touches;
        if (t === 5) unlock("beach-player");
        if (t === 10) unlock("beach-mindset");
        if (t === 25) unlock("no-limits");
        if (t === 10 || t === 25 || t === 50 || (t > 50 && t % 25 === 0)) {
          g.flash = { text: t === 10 ? "BEACH MINDSET!" : t === 25 ? "NO LIMITS!" : `${t} TOUCHES!`, life: 1.4 };
          burst(W / 2, H / 3, 50);
          play(sfx.milestone);
        } else if (perfect) {
          g.flash = { text: g.streak > 1 ? `PERFECT x${g.streak}` : "PERFECT", life: 0.7 };
        } else if (difficulty(t).level > difficulty(t - 1).level) {
          g.flash = { text: `LEVEL ${difficulty(t).level}`, life: 1 };
        }
        setTouches(g.touches);
        setStreak(g.streak);
        if (t % 5 === 0) setAnnounce(tr(lang, `${t} touches`, `${t} toques`));
      }

      if (g.by - BALL_R > H) {
        endRally();
        return false;
      }
      return true;
    }

    function updateParticles(dt: number) {
      const g = game.current;
      for (const p of g.particles) {
        p.vy += 600 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
      }
      g.particles = g.particles.filter((p) => p.life > 0);
      if (g.flash) {
        g.flash.life -= dt;
        if (g.flash.life <= 0) g.flash = null;
      }
      g.shake = Math.max(0, g.shake - dt * 30);
    }

    function draw() {
      const g = game.current;
      const d = difficulty(g.touches);
      const ctx = ctx2d;
      ctx.save();
      if (g.shake > 0) ctx.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);

      // sky
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#452B48");
      sky.addColorStop(0.55, "#C66B4E");
      sky.addColorStop(0.8, "#D98A55");
      ctx.fillStyle = sky;
      ctx.fillRect(-10, -10, W + 20, H + 20);

      // sun
      ctx.fillStyle = "rgba(246,240,231,0.18)";
      ctx.beginPath();
      ctx.arc(W * 0.72, H * 0.42, 70, 0, Math.PI * 2);
      ctx.fill();

      // arcade grid lines
      ctx.strokeStyle = "rgba(246,240,231,0.06)";
      ctx.lineWidth = 1;
      for (let y = 40; y < PAD_Y; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // net silhouette
      ctx.strokeStyle = "rgba(41,35,33,0.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(18, PAD_Y - 150);
      ctx.lineTo(18, PAD_Y + 20);
      ctx.moveTo(18, PAD_Y - 150);
      ctx.lineTo(70, PAD_Y - 150);
      ctx.stroke();

      // sand
      ctx.fillStyle = "#E9C9A0";
      ctx.fillRect(0, PAD_Y + 20, W, H - PAD_Y);
      ctx.fillStyle = "rgba(198,107,78,0.25)";
      for (let i = 0; i < 40; i++) {
        ctx.fillRect((i * 53) % W, PAD_Y + 30 + ((i * 29) % (H - PAD_Y - 40)), 2, 2);
      }

      // ball shadow on sand (distance cue)
      const shadowScale = Math.max(0.2, 1 - (PAD_Y - g.by) / H);
      ctx.fillStyle = `rgba(41,35,33,${0.25 * shadowScale})`;
      ctx.beginPath();
      ctx.ellipse(g.bx, PAD_Y + 26, BALL_R * 1.4 * shadowScale, 4 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // player: contact zone + simple athlete silhouette
      const half = d.padW / 2;
      ctx.fillStyle = "rgba(41,35,33,0.85)";
      ctx.beginPath();
      ctx.arc(g.px, PAD_Y + 34, 9, 0, Math.PI * 2); // head is below the pad (the pad is the "touch")
      ctx.fill();
      const pad = ctx.createLinearGradient(g.px - half, 0, g.px + half, 0);
      pad.addColorStop(0, "#A98BCB");
      pad.addColorStop(0.5, "#F6F0E7");
      pad.addColorStop(1, "#A98BCB");
      ctx.fillStyle = pad;
      ctx.beginPath();
      ctx.roundRect(g.px - half, PAD_Y, d.padW, 12, 6);
      ctx.fill();
      ctx.fillStyle = "#292321";
      ctx.fillRect(g.px - 3, PAD_Y + 2, 6, 8); // sweet spot marker

      // ball
      ctx.save();
      ctx.translate(g.bx, g.by);
      ctx.rotate(g.spin);
      ctx.fillStyle = "#F6F0E7";
      ctx.beginPath();
      ctx.arc(0, 0, BALL_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#292321";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#292321";
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 7, Math.sin(a) * 7, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // particles
      for (const p of g.particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 4, 4);
      }
      ctx.globalAlpha = 1;

      // flash text
      if (g.flash) {
        ctx.globalAlpha = Math.min(1, g.flash.life * 2);
        ctx.fillStyle = "#F6F0E7";
        ctx.font = `800 28px ${displayFont}`;
        ctx.textAlign = "center";
        ctx.fillText(g.flash.text, W / 2, H * 0.3);
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      let alive = true;
      if (phase === "playing") alive = update(dt);
      updateParticles(dt);
      draw();
      if (alive || game.current.particles.length > 0) raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [phase, play, lang]);

  /* ---------------------------- controls ---------------------------- */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    function down(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keys.current.left = true;
        e.preventDefault();
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keys.current.right = true;
        e.preventDefault();
      } else if ((e.key === " " || e.key === "Enter") && phase !== "playing") {
        e.preventDefault();
        start();
      } else if (e.key === " ") {
        e.preventDefault();
      }
    }
    function up(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.current.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.current.right = false;
    }
    el.addEventListener("keydown", down);
    el.addEventListener("keyup", up);
    return () => {
      el.removeEventListener("keydown", down);
      el.removeEventListener("keyup", up);
    };
  }, [phase, start]);

  useEffect(() => {
    if (autoFocus) wrapRef.current?.focus();
  }, [autoFocus]);

  function pointerToX(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    game.current.targetX = ((e.clientX - rect.left) / rect.width) * W;
  }

  function hold(dir: "left" | "right", on: boolean) {
    keys.current[dir] = on;
  }

  const best = Math.max(rallyBest, result?.touches ?? 0);
  const level = difficulty(touches).level;

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      aria-label={say("Rally Mode game. Use left and right arrow keys or drag to move. Space to start.", "Jogo Rally Mode. Use as setas esquerda e direita ou arraste para mover. Espaço para começar.")}
      className="mx-auto w-full max-w-[420px] select-none rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-orange"
    >
      {/* scoreboard */}
      <div className="grid grid-cols-4 gap-1 rounded-t-[28px] bg-ink px-3 py-2 font-mono text-cream">
        {[
          [say("Touches", "Toques"), touches],
          [say("Streak", "Sequência"), streak],
          [say("Level", "Nível"), level],
          [say("Best", "Recorde"), best],
        ].map(([label, v]) => (
          <div key={label} className="text-center">
            <p className="text-[9px] uppercase tracking-widest text-orange">{label}</p>
            <p className="text-xl font-bold tabular-nums">{String(v).padStart(2, "0")}</p>
          </div>
        ))}
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={say(`Futevôlei court. ${touches} touches.`, `Quadra de futevôlei. ${touches} toques.`)}
          className="block aspect-[2/3] w-full touch-none bg-plum"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            pointerToX(e);
          }}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" || e.buttons > 0) pointerToX(e);
          }}
        />

        {phase !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ink/55 p-6 text-center backdrop-blur-[2px]">
            {phase === "idle" ? (
              <>
                <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-orange">Rally Mode</p>
                <p className="font-display text-3xl font-extrabold leading-tight">{say("Can you keep the rally alive?", "Você consegue manter o rally vivo?")}</p>
                <p className="max-w-[260px] text-sm text-cream/75">
                  {say(
                    "No hands — it's futevôlei. Move with ← → / A D, drag on the court or use the buttons. Hit the center for a PERFECT.",
                    "Sem as mãos — é futevôlei. Mova com ← → / A D, arraste na quadra ou use os botões. Acerte o centro para um PERFECT.",
                  )}
                </p>
              </>
            ) : (
              <>
                <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-orange">{say("Rally over", "Fim do rally")}</p>
                <p className="font-display text-6xl font-extrabold tabular-nums">{result?.touches ?? 0}</p>
                <p className="text-sm text-cream/75">
                  {say("touches · best perfect streak", "toques · melhor sequência perfeita")} {result?.bestStreak ?? 0}
                </p>
                {result?.record && (
                  <p className="rounded-full bg-orange px-4 py-1 font-mono text-xs font-bold uppercase tracking-widest text-ink">
                    {say("New personal record", "Novo recorde pessoal")}
                  </p>
                )}
              </>
            )}
            <button
              type="button"
              onClick={start}
              className="mt-2 flex items-center gap-2 rounded-full bg-cream px-6 py-3 font-bold text-ink transition hover:bg-orange"
            >
              {phase === "idle" ? <Play size={16} aria-hidden /> : <RotateCcw size={16} aria-hidden />}
              {phase === "idle" ? say("Start rally", "Começar rally") : say("Play again", "Jogar de novo")}
            </button>
          </div>
        )}
      </div>

      {/* touch controls */}
      <div className="flex items-center justify-between gap-2 rounded-b-[28px] bg-ink p-2">
        <button
          type="button"
          aria-label={say("Move left", "Mover para a esquerda")}
          className="grid h-14 flex-1 place-items-center rounded-2xl bg-cream/10 text-cream active:bg-orange active:text-ink"
          onPointerDown={() => hold("left", true)}
          onPointerUp={() => hold("left", false)}
          onPointerLeave={() => hold("left", false)}
          onPointerCancel={() => hold("left", false)}
        >
          <ChevronLeft size={28} />
        </button>
        <button
          type="button"
          onClick={() => setMuted(!muted)}
          aria-pressed={muted}
          aria-label={muted ? say("Unmute sound", "Ativar som") : say("Mute sound", "Desativar som")}
          className="grid h-14 w-14 place-items-center rounded-2xl text-cream/70 hover:text-cream"
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <button
          type="button"
          aria-label={say("Move right", "Mover para a direita")}
          className="grid h-14 flex-1 place-items-center rounded-2xl bg-cream/10 text-cream active:bg-orange active:text-ink"
          onPointerDown={() => hold("right", true)}
          onPointerUp={() => hold("right", false)}
          onPointerLeave={() => hold("right", false)}
          onPointerCancel={() => hold("right", false)}
        >
          <ChevronRight size={28} />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
