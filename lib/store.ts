"use client";

import { useSyncExternalStore } from "react";
import { ACHIEVEMENT_BY_ID, MAIN_SECTIONS, type AchievementId, type MainSection } from "./achievements";

/**
 * Tiny external store for the visitor's progress (achievements, visited
 * sections, rally record, sound preference). Persisted in localStorage and
 * read through useSyncExternalStore, so there is no hydration mismatch and no
 * extra context re-renders.
 */

const KEY = "helena.exe:v1";

export type Toast = { key: number; id: AchievementId };

export type ExperienceState = {
  unlocked: AchievementId[];
  visited: MainSection[];
  rallyBest: number;
  muted: boolean;
  toasts: Toast[];
  rallyOpen: boolean;
};

const EMPTY: ExperienceState = {
  unlocked: [],
  visited: [],
  rallyBest: 0,
  muted: false,
  toasts: [],
  rallyOpen: false,
};

let state: ExperienceState = EMPTY;
let loaded = false;
let toastKey = 0;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<ExperienceState>;
      state = {
        ...EMPTY,
        unlocked: (saved.unlocked ?? []).filter((id) => id in ACHIEVEMENT_BY_ID),
        visited: (saved.visited ?? []).filter((s) => (MAIN_SECTIONS as readonly string[]).includes(s)),
        rallyBest: Number(saved.rallyBest) || 0,
        muted: Boolean(saved.muted),
      };
    }
  } catch {
    /* storage unavailable (private mode) — keep in memory only */
  }
}

function persist() {
  try {
    const { unlocked, visited, rallyBest, muted } = state;
    window.localStorage.setItem(KEY, JSON.stringify({ unlocked, visited, rallyBest, muted }));
  } catch {
    /* ignore */
  }
}

function set(next: Partial<ExperienceState>, save = true) {
  state = { ...state, ...next };
  if (save) persist();
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return EMPTY;
}

export function useExperience() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/* ------------------------------------------------------------------ */
/* Actions                                                             */
/* ------------------------------------------------------------------ */

export function unlock(id: AchievementId) {
  load();
  if (state.unlocked.includes(id)) return;
  const key = ++toastKey;
  set({ unlocked: [...state.unlocked, id], toasts: [...state.toasts, { key, id }] });
  window.setTimeout(() => dismissToast(key), 4200);
}

export function dismissToast(key: number) {
  set({ toasts: state.toasts.filter((t) => t.key !== key) }, false);
}

const MODE_SECTIONS: MainSection[] = ["model", "tech", "athlete", "leader"];

export function visit(section: MainSection) {
  load();
  if (!state.visited.includes(section)) set({ visited: [...state.visited, section] });
  if (section === "tech") unlock("code-explorer");
  if (section === "leader") unlock("community-builder");
  if (section === "contact") unlock("connection-established");
  if (MODE_SECTIONS.every((m) => state.visited.includes(m))) unlock("curious-mind");
  if (MAIN_SECTIONS.every((m) => state.visited.includes(m))) unlock("full-access");
}

export function setRallyBest(score: number) {
  load();
  if (score > state.rallyBest) set({ rallyBest: score });
}

export function setMuted(muted: boolean) {
  set({ muted });
}

export function openRally() {
  set({ rallyOpen: true }, false);
}

export function closeRally() {
  set({ rallyOpen: false }, false);
}

export function resetProgress() {
  set({ unlocked: [], visited: [], rallyBest: 0 });
}
