import { Router, type Request, type Response } from 'express';
import { getComponentDef } from '../data/components.js';
import { getLevelById } from '../data/levels.js';

const router = Router();

interface Placement {
  row: number;
  col: number;
  componentType: string;
}

function getOccupiedCells(placement: Placement): { row: number; col: number }[] {
  const def = getComponentDef(placement.componentType);
  if (!def) return [];
  const cells: { row: number; col: number }[] = [];
  for (let dr = 0; dr < def.height; dr++) {
    for (let dc = 0; dc < def.width; dc++) {
      cells.push({ row: placement.row + dr, col: placement.col + dc });
    }
  }
  return cells;
}

router.post('/collision-check', (req: Request, res: Response): void => {
  const { positions, newRow, newCol, newComponentType } = req.body;
  const newDef = getComponentDef(newComponentType);
  if (!newDef) {
    res.json({ valid: false, reason: '未知组件类型' });
    return;
  }
  const newCells = getOccupiedCells({ row: newRow, col: newCol, componentType: newComponentType });
  for (const cell of newCells) {
    if (cell.row < 0 || cell.col < 0) {
      res.json({ valid: false, reason: '超出网格边界' });
      return;
    }
  }
  const existingCells = new Set<string>();
  for (const p of positions as Placement[]) {
    for (const c of getOccupiedCells(p)) {
      existingCells.add(`${c.row},${c.col}`);
    }
  }
  for (const c of newCells) {
    if (existingCells.has(`${c.row},${c.col}`)) {
      res.json({ valid: false, reason: '与已有组件重叠' });
      return;
    }
  }
  res.json({ valid: true });
});

router.post('/validate/:levelId', (req: Request, res: Response): void => {
  const levelId = parseInt(req.params.levelId, 10);
  const level = getLevelById(levelId);
  if (!level) {
    res.status(404).json({ error: 'Level not found' });
    return;
  }
  const placements = req.body.placements as Placement[];
  let totalArea = 0;
  let totalLight = 0;
  const categoryCounts: Record<string, number> = {};
  for (const p of placements) {
    const def = getComponentDef(p.componentType);
    if (!def) continue;
    totalArea += def.area;
    totalLight += def.lightEffect;
    categoryCounts[def.category] = (categoryCounts[def.category] || 0) + 1;
  }
  const areaMet = totalArea >= level.requirements.minArea;
  const lightMet = totalLight >= level.requirements.lightScore;
  const plantsMet = level.requirements.plantRules.every(rule => (categoryCounts[rule.category] || 0) >= rule.minCount);
  const passed = areaMet && lightMet && plantsMet;
  let stars = 0;
  if (passed) {
    stars = 1;
    if (totalArea >= level.requirements.minArea * 1.2) stars = 2;
    if (totalArea >= level.requirements.minArea * 1.5) stars = 3;
  }
  res.json({
    passed,
    stars,
    feedback: { area: areaMet, light: lightMet, plants: plantsMet },
    details: { totalArea, totalLight, categoryCounts },
  });
});

export default router;
