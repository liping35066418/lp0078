import { create } from 'zustand';
import type { Placement, LevelDetail, ValidationResult } from '@/types';

interface GameState {
  currentLevel: LevelDetail | null;
  placements: Placement[];
  history: Placement[][];
  validationResult: ValidationResult | null;
  isValidating: boolean;
  dragComponent: string | null;
  showCelebration: boolean;

  setCurrentLevel: (level: LevelDetail) => void;
  addPlacement: (placement: Placement) => void;
  removePlacement: (id: string) => void;
  undo: () => void;
  clearAll: () => void;
  setValidationResult: (result: ValidationResult | null) => void;
  setIsValidating: (v: boolean) => void;
  setDragComponent: (type: string | null) => void;
  setShowCelebration: (v: boolean) => void;
  pushHistory: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentLevel: null,
  placements: [],
  history: [],
  validationResult: null,
  isValidating: false,
  dragComponent: null,
  showCelebration: false,

  setCurrentLevel: (level) => set({ currentLevel: level, placements: [], history: [], validationResult: null, showCelebration: false }),

  addPlacement: (placement) => set((state) => ({ placements: [...state.placements, placement] })),

  removePlacement: (id) => {
    const state = get();
    const newPlacements = state.placements.filter(p => p.id !== id);
    set({ placements: newPlacements, history: [...state.history, state.placements], validationResult: null });
  },

  undo: () => set((state) => {
    if (state.history.length === 0) return state;
    const prev = state.history[state.history.length - 1];
    return { placements: prev, history: state.history.slice(0, -1), validationResult: null };
  }),

  clearAll: () => set((state) => ({
    placements: [],
    history: [...state.history, state.placements],
    validationResult: null,
  })),

  pushHistory: () => set((state) => ({ history: [...state.history, state.placements] })),

  setValidationResult: (result) => set({ validationResult: result }),

  setIsValidating: (v) => set({ isValidating: v }),

  setDragComponent: (type) => set({ dragComponent: type }),

  setShowCelebration: (v) => set({ showCelebration: v }),
}));
