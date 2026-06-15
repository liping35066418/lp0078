import { Router, type Request, type Response } from 'express';
import { LEVELS } from '../data/levels.js';
import { COMPONENT_DEFS } from '../data/components.js';

const router = Router();

router.get('/', (_req: Request, res: Response): void => {
  const levelSummaries = LEVELS.map(l => ({
    id: l.id,
    name: l.name,
    description: l.description,
    gridSize: l.gridSize,
    unlocked: l.id === 1,
    stars: 0,
  }));
  res.json({ levels: levelSummaries });
});

router.get('/:id', (req: Request, res: Response): void => {
  const id = parseInt(req.params.id, 10);
  const level = LEVELS.find(l => l.id === id);
  if (!level) {
    res.status(404).json({ error: 'Level not found' });
    return;
  }
  const components = COMPONENT_DEFS.filter(c => level.availableComponents.includes(c.type));
  res.json({
    id: level.id,
    name: level.name,
    description: level.description,
    gridSize: level.gridSize,
    requirements: level.requirements,
    availableComponents: components,
  });
});

export default router;
