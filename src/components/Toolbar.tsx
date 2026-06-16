import { useGameStore } from '@/store/gameStore';
import { useGameApi } from '@/hooks/useGameApi';
import { updateLevelStars } from '@/lib/utils';
import { Undo2, Trash2, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ToolbarProps {
  levelId: number;
}

export default function Toolbar({ levelId }: ToolbarProps) {
  const { placements, history, undo, clearAll, validationResult, isValidating, setIsValidating, setValidationResult, setShowCelebration } = useGameStore();
  const { validateLevel } = useGameApi();
  const navigate = useNavigate();

  const handleValidate = async () => {
    setIsValidating(true);
    try {
      const result = await validateLevel(levelId, placements);
      setValidationResult(result);
      if (result.passed) {
        updateLevelStars(levelId, result.stars);
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 3000);
      }
    } catch {
      setValidationResult({ passed: false, stars: 0, feedback: { area: false, light: false, plants: false }, details: { totalArea: 0, totalLight: 0, categoryCounts: {} } });
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="flex items-center justify-center gap-3 mt-4">
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/80 border border-bark/15 text-bark/70 hover:bg-white hover:text-moss hover:border-moss/30 transition-all text-sm font-medium shadow-sm"
      >
        <ArrowLeft size={16} />
        返回
      </button>

      <button
        onClick={undo}
        disabled={history.length === 0}
        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/80 border border-bark/15 text-bark/70 hover:bg-white hover:text-bark hover:border-bark/30 transition-all text-sm font-medium shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Undo2 size={16} />
        撤销
      </button>

      <button
        onClick={clearAll}
        disabled={placements.length === 0}
        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/80 border border-bark/15 text-bark/70 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all text-sm font-medium shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Trash2 size={16} />
        清空
      </button>

      <button
        onClick={handleValidate}
        disabled={placements.length === 0 || isValidating}
        className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-moss text-white hover:bg-moss/90 transition-all text-sm font-bold shadow-md shadow-moss/20 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <CheckCircle size={16} />
        {isValidating ? '校验中...' : '提交验证'}
      </button>

      {validationResult && (
        <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold ${
          validationResult.passed
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-red-50 text-red-600 border border-red-200'
        }`}>
          {validationResult.passed ? (
            <>
              <span>🎉 通关！</span>
              <span className="flex">
                {[1, 2, 3].map(s => (
                  <span key={s} className={s <= validationResult.stars ? 'text-sungold' : 'text-gray-300'}>★</span>
                ))}
              </span>
            </>
          ) : (
            <span>未通过，请调整布局</span>
          )}
        </div>
      )}
    </div>
  );
}
