"use client";

import { openRally, unlock } from "@/lib/store";
import { useLang } from "./LangProvider";

/** The small floating volleyball that opens Rally Mode. Deliberately unlabeled visually. */
export default function HiddenBall({ className = "", size = 28 }: { className?: string; size?: number }) {
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={() => {
        unlock("ball-hunter");
        openRally();
      }}
      aria-label={t("A volleyball. What happens if you touch it?", "Uma bola. O que acontece se você tocar nela?")}
      title="…"
      className={`float rounded-full opacity-70 transition hover:scale-125 hover:opacity-100 ${className}`}
    >
      <BallIcon size={size} />
    </button>
  );
}

export function BallIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <circle cx="16" cy="16" r="14" fill="#F6F0E7" stroke="#292321" strokeWidth="2" />
      <path d="M16 2c-3 5-3 11 0 14s9 4 14 1M16 16c-4 3-6 8-5 13M16 16C10 14 5 9 4 8" fill="none" stroke="#C66B4E" strokeWidth="2" />
    </svg>
  );
}
