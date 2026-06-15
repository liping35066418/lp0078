import { useCallback } from 'react';
import type { LevelSummary, LevelDetail, CollisionResult, ValidationResult, Placement } from '@/types';

const API_BASE = '/api';

export function useGameApi() {
  const fetchLevels = useCallback(async (): Promise<LevelSummary[]> => {
    const res = await fetch(`${API_BASE}/levels`);
    const data = await res.json();
    return data.levels;
  }, []);

  const fetchLevelDetail = useCallback(async (id: number): Promise<LevelDetail> => {
    const res = await fetch(`${API_BASE}/levels/${id}`);
    return res.json();
  }, []);

  const checkCollision = useCallback(async (
    positions: { row: number; col: number; componentType: string }[],
    newRow: number,
    newCol: number,
    newComponentType: string
  ): Promise<CollisionResult> => {
    const res = await fetch(`${API_BASE}/game/collision-check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ positions, newRow, newCol, newComponentType }),
    });
    return res.json();
  }, []);

  const validateLevel = useCallback(async (
    levelId: number,
    placements: Placement[]
  ): Promise<ValidationResult> => {
    const body = placements.map(p => ({ row: p.row, col: p.col, componentType: p.componentType }));
    const res = await fetch(`${API_BASE}/game/validate/${levelId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placements: body }),
    });
    return res.json();
  }, []);

  return { fetchLevels, fetchLevelDetail, checkCollision, validateLevel };
}
