import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { useGameApi } from '@/hooks/useGameApi';
import GardenGrid from '@/components/GardenGrid';
import ComponentPanel from '@/components/ComponentPanel';
import RequirementsPanel from '@/components/RequirementsPanel';
import Toolbar from '@/components/Toolbar';
import type { LevelDetail } from '@/types';

export default function GameCanvas() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentLevel, setCurrentLevel, placements, showCelebration } = useGameStore();
  const { fetchLevelDetail } = useGameApi();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const levelId = parseInt(id, 10);
    fetchLevelDetail(levelId)
      .then((data: LevelDetail) => {
        setCurrentLevel(data);
        setLoading(false);
      })
      .catch(() => {
        setError('关卡加载失败');
        setLoading(false);
      });
  }, [id, fetchLevelDetail, setCurrentLevel]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-moss border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !currentLevel) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <p className="text-bark/60 mb-4">{error || '关卡不存在'}</p>
          <button onClick={() => navigate('/')} className="text-moss underline">返回关卡选择</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-moss/5 relative overflow-hidden">
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="celebrate bg-white rounded-3xl p-10 shadow-2xl text-center">
            <div className="text-6xl mb-4">🎊</div>
            <h2 className="font-display text-3xl font-bold text-moss mb-2">恭喜通关！</h2>
            <p className="text-bark/60 font-body">你的庭院布局已满足所有要求</p>
          </div>
        </div>
      )}

      <header className="text-center py-4 bg-cream/50 border-b border-bark/10">
        <h1 className="font-display text-2xl font-bold text-moss">
          第{currentLevel.id}关 · {currentLevel.name}
        </h1>
        <p className="text-sm text-bark/50 font-body">{currentLevel.description}</p>
      </header>

      <div className="flex items-start justify-center gap-6 px-6 py-6">
        <ComponentPanel components={currentLevel.availableComponents} />

        <div className="flex flex-col items-center">
          <GardenGrid
            gridSize={currentLevel.gridSize}
            availableComponents={currentLevel.availableComponents}
          />
          <Toolbar levelId={currentLevel.id} />
        </div>

        <RequirementsPanel
          requirements={currentLevel.requirements}
          availableComponents={currentLevel.availableComponents}
          placements={placements}
        />
      </div>
    </div>
  );
}
