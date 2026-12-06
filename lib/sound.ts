"use client";

/** Tiny WebAudio synth — no audio files to download. */
let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.12, slideTo?: number, delay = 0) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + duration);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(g).connect(a.destination);
  osc.start(t);
  osc.stop(t + duration + 0.02);
}

export const sfx = {
  unlockAudio: () => void audio(),
  hit: (streak: number) => tone(420 + Math.min(streak, 12) * 40, 0.09, "triangle", 0.14),
  perfect: () => {
    tone(880, 0.07, "square", 0.06);
    tone(1320, 0.1, "square", 0.05, undefined, 0.05);
  },
  miss: () => tone(320, 0.45, "sawtooth", 0.08, 70),
  milestone: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.12, "triangle", 0.1, undefined, i * 0.08)),
  start: () => tone(260, 0.12, "sine", 0.1, 520),
};
