import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const STORAGE_KEY = 'garden-level-progress';

export interface LevelProgress {
  completed: boolean;
  stars: number;
}

export type LevelProgressMap = Record<number, LevelProgress>;

export function loadLevelProgress(): LevelProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const normalized: LevelProgressMap = {};
      for (const key of Object.keys(parsed)) {
        const levelId = parseInt(key, 10);
        if (!isNaN(levelId)) {
          const entry = parsed[key];
          const stars = typeof entry?.stars === 'number' ? entry.stars : (parseInt(entry?.stars, 10) || 0);
          normalized[levelId] = {
            completed: Boolean(entry?.completed) || stars > 0,
            stars: Math.max(0, Math.min(3, stars)),
          };
        }
      }
      return normalized;
    }
  } catch {}
  return {};
}

export function saveLevelProgress(progress: LevelProgressMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function updateLevelStars(levelId: number, stars: number): LevelProgressMap {
  const progress = loadLevelProgress();
  const prev = progress[levelId];
  progress[levelId] = {
    completed: true,
    stars: prev ? Math.max(prev.stars, stars) : stars,
  };
  saveLevelProgress(progress);
  return progress;
}

export function isLevelUnlocked(levelId: number, progress: LevelProgressMap): boolean {
  if (levelId === 1) return true;
  const prev = progress[levelId - 1];
  return !!prev && (prev.completed || prev.stars > 0);
}

export function getLevelStars(levelId: number, progress: LevelProgressMap): number {
  return progress[levelId]?.stars ?? 0;
}
