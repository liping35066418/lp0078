import { useCallback, useRef, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useGameApi } from '@/hooks/useGameApi';
import type { ComponentDef } from '@/types';

interface GardenGridProps {
  gridSize: number;
  availableComponents: ComponentDef[];
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export default function GardenGrid({ gridSize, availableComponents }: GardenGridProps) {
  const { placements, addPlacement, pushHistory, dragComponent, setDragComponent } = useGameStore();
  const { checkCollision } = useGameApi();
  const [hoverCell, setHoverCell] = useState<{ row: number; col: number } | null>(null);
  const [dropValid, setDropValid] = useState(true);
  const gridRef = useRef<HTMLDivElement>(null);

  const compMap = Object.fromEntries(availableComponents.map(c => [c.type, c]));

  const getCellContent = useCallback((row: number, col: number) => {
    for (const p of placements) {
      const def = compMap[p.componentType];
      if (!def) continue;
      if (row >= p.row && row < p.row + def.height && col >= p.col && col < p.col + def.width) {
        return { placement: p, def, isOrigin: row === p.row && col === p.col };
      }
    }
    return null;
  }, [placements, compMap]);

  const getOccupiedSet = useCallback(() => {
    const set = new Set<string>();
    for (const p of placements) {
      const def = compMap[p.componentType];
      if (!def) continue;
      for (let dr = 0; dr < def.height; dr++) {
        for (let dc = 0; dc < def.width; dc++) {
          set.add(`${p.row + dr},${p.col + dc}`);
        }
      }
    }
    return set;
  }, [placements, compMap]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  const handleCellDragOver = useCallback((row: number, col: number) => {
    if (!dragComponent) return;
    setHoverCell({ row, col });
    const def = compMap[dragComponent];
    if (!def) return;
    const occupied = getOccupiedSet();
    let valid = true;
    for (let dr = 0; dr < def.height; dr++) {
      for (let dc = 0; dc < def.width; dc++) {
        const r = row + dr;
        const c = col + dc;
        if (r >= gridSize || c >= gridSize || occupied.has(`${r},${c}`)) {
          valid = false;
          break;
        }
      }
    }
    setDropValid(valid);
  }, [dragComponent, compMap, getOccupiedSet, gridSize]);

  const handleCellDrop = useCallback(async (row: number, col: number) => {
    if (!dragComponent) return;
    const def = compMap[dragComponent];
    if (!def) return;
    const positions = placements.map(p => ({ row: p.row, col: p.col, componentType: p.componentType }));
    try {
      const result = await checkCollision(positions, row, col, dragComponent);
      if (result.valid) {
        pushHistory();
        addPlacement({ row, col, componentType: dragComponent, id: generateId() });
      }
    } catch {
      const occupied = getOccupiedSet();
      let valid = true;
      for (let dr = 0; dr < def.height; dr++) {
        for (let dc = 0; dc < def.width; dc++) {
          const r = row + dr;
          const c = col + dc;
          if (r >= gridSize || c >= gridSize || occupied.has(`${r},${c}`)) {
            valid = false;
            break;
          }
        }
      }
      if (valid) {
        pushHistory();
        addPlacement({ row, col, componentType: dragComponent, id: generateId() });
      }
    }
    setHoverCell(null);
    setDragComponent(null);
    setDropValid(true);
  }, [dragComponent, compMap, placements, checkCollision, pushHistory, addPlacement, getOccupiedSet, gridSize, setDragComponent]);

  const handleDragLeave = useCallback(() => {
    setHoverCell(null);
  }, []);

  const isHoverCovered = useCallback((row: number, col: number) => {
    if (!hoverCell || !dragComponent) return false;
    const def = compMap[dragComponent];
    if (!def) return false;
    return row >= hoverCell.row && row < hoverCell.row + def.height && col >= hoverCell.col && col < hoverCell.col + def.width;
  }, [hoverCell, dragComponent, compMap]);

  const handleRemovePlacement = useCallback((id: string) => {
    const store = useGameStore.getState();
    store.pushHistory();
    const newPlacements = store.placements.filter(p => p.id !== id);
    useGameStore.setState({ placements: newPlacements, validationResult: null });
  }, []);

  const cellSize = Math.min(Math.floor(560 / gridSize), 70);

  return (
    <div
      ref={gridRef}
      className="relative select-none"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div className="sunlight-overlay absolute inset-0 rounded-xl pointer-events-none z-10" />
      <div
        className="relative rounded-xl border-2 border-bark/20 bg-gridbg p-1 shadow-inner"
        style={{ width: gridSize * cellSize + 8, height: gridSize * cellSize + 8 }}
      >
        <div
          className="grid gap-0"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, ${cellSize}px)`,
            gridTemplateRows: `repeat(${gridSize}, ${cellSize}px)`,
          }}
        >
          {Array.from({ length: gridSize * gridSize }, (_, i) => {
            const row = Math.floor(i / gridSize);
            const col = i % gridSize;
            const content = getCellContent(row, col);
            const isHover = isHoverCovered(row, col);
            const isOccupied = !!content;

            return (
              <div
                key={`${row}-${col}`}
                className={`
                  relative border border-bark/10 flex items-center justify-center
                  transition-colors duration-150
                  ${isOccupied && content?.isOrigin ? 'z-10' : ''}
                  ${isHover && dropValid && !isOccupied ? 'drop-highlight' : ''}
                  ${isHover && !dropValid ? 'bg-red-200/50' : ''}
                `}
                style={{ width: cellSize, height: cellSize }}
                onDragOver={(e) => { e.preventDefault(); handleCellDragOver(row, col); }}
                onDrop={(e) => { e.preventDefault(); handleCellDrop(row, col); }}
              >
                {content?.isOrigin && (
                  <button
                    className={`
                      w-full h-full flex items-center justify-center
                      rounded shadow-cell component-enter cursor-pointer
                      hover:brightness-110 transition-all
                    `}
                    style={{
                      width: content.def.width * cellSize,
                      height: content.def.height * cellSize,
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      fontSize: cellSize * 0.5,
                      background: content.def.category === 'flower' ? 'rgba(91,117,83,0.08)' :
                        content.def.category === 'water' ? 'rgba(100,180,220,0.12)' :
                        content.def.category === 'stone' ? 'rgba(139,111,71,0.08)' :
                        'rgba(139,111,71,0.12)',
                    }}
                    onClick={() => handleRemovePlacement(content.placement.id)}
                    title="点击移除"
                  >
                    <span className="drop-shadow-sm">{content.def.emoji}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
