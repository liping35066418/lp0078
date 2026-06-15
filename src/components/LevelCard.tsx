import type { LevelSummary } from '@/types';

interface LevelCardProps {
  level: LevelSummary;
  onClick: (id: number) => void;
}

export default function LevelCard({ level, onClick }: LevelCardProps) {
  return (
    <button
      onClick={() => level.unlocked && onClick(level.id)}
      disabled={!level.unlocked}
      className={`
        relative group rounded-2xl p-6 transition-all duration-300
        border-2 overflow-hidden text-left w-full
        ${level.unlocked
          ? 'bg-cream border-moss/30 hover:border-moss hover:shadow-lg hover:-translate-y-1 hover:shadow-moss/20 cursor-pointer'
          : 'bg-gray-100 border-gray-200 opacity-60 cursor-not-allowed'
        }
      `}
    >
      {level.unlocked && (
        <div className="absolute inset-0 bg-gradient-to-br from-sungold/10 via-transparent to-moss/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-bark/70 font-body">
            第 {level.id} 关
          </span>
          {level.unlocked ? (
            <div className="flex gap-0.5">
              {[1, 2, 3].map(s => (
                <span key={s} className={`text-lg ${s <= level.stars ? 'text-sungold' : 'text-gray-300'}`}>
                  ★
                </span>
              ))}
            </div>
          ) : (
            <span className="text-gray-400 text-lg">🔒</span>
          )}
        </div>
        
        <h3 className="font-display text-xl font-bold text-moss mb-2">
          {level.name}
        </h3>
        
        <p className="text-sm text-bark/60 font-body leading-relaxed">
          {level.description}
        </p>
        
        <div className="mt-3 flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs bg-moss/10 text-moss px-2 py-1 rounded-full">
            {level.gridSize}×{level.gridSize}
          </span>
        </div>
      </div>
    </button>
  );
}
