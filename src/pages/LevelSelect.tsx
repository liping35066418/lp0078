import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useGameApi } from '@/hooks/useGameApi';
import { loadLevelProgress, isLevelUnlocked, getLevelStars } from '@/lib/utils';
import LevelCard from '@/components/LevelCard';
import type { LevelSummary } from '@/types';

export default function LevelSelect() {
  const [levels, setLevels] = useState<LevelSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { fetchLevels } = useGameApi();

  const loadLevels = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchLevels();
      const progress = loadLevelProgress();
      const merged = data.map(l => ({
        ...l,
        unlocked: isLevelUnlocked(l.id, progress),
        stars: getLevelStars(l.id, progress),
      }));
      setLevels(merged);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [fetchLevels]);

  useEffect(() => {
    loadLevels();
  }, [loadLevels, location.pathname]);

  const handleLevelClick = (id: number) => {
    navigate(`/level/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-moss/5">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-4xl">🏡</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-moss mb-3 tracking-wide">
            庭院布局
          </h1>
          <p className="text-bark/60 font-body text-lg">
            拖拽花草、石板、水景、围栏，规划你的理想庭院
          </p>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-3 border-moss border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {levels.map(level => (
              <LevelCard key={level.id} level={level} onClick={handleLevelClick} />
            ))}
          </div>
        )}

        <footer className="text-center mt-16 text-bark/40 text-sm font-body">
          <p>拖拽景观组件到庭院网格 · 满足关卡要求即可通关</p>
        </footer>
      </div>
    </div>
  );
}
