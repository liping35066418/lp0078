import { useGameStore } from '@/store/gameStore';
import type { ComponentDef } from '@/types';

interface ComponentPanelProps {
  components: ComponentDef[];
}

export default function ComponentPanel({ components }: ComponentPanelProps) {
  const { setDragComponent } = useGameStore();

  const categories = ['flower', 'stone', 'water', 'fence'] as const;
  const categoryLabels: Record<string, string> = {
    flower: '🌸 花草',
    stone: '🪨 石板',
    water: '💧 水景',
    fence: '🏡 围栏',
  };

  const handleDragStart = (e: React.DragEvent, type: string) => {
    setDragComponent(type);
    e.dataTransfer.setData('text/plain', type);
    e.dataTransfer.effectAllowed = 'copy';
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = '0.5';
      setTimeout(() => {
        if (e.currentTarget instanceof HTMLElement) {
          e.currentTarget.style.opacity = '1';
        }
      }, 0);
    }
  };

  const handleDragEnd = () => {
    setDragComponent(null);
  };

  return (
    <div className="w-52 bg-cream/80 backdrop-blur-sm rounded-2xl border border-bark/15 p-4 shadow-sm overflow-y-auto max-h-[calc(100vh-160px)]">
      <h2 className="font-display text-lg font-bold text-moss mb-4 text-center">
        景观组件
      </h2>
      <p className="text-xs text-bark/50 mb-3 text-center">拖拽组件到画布放置</p>

      {categories.map(cat => {
        const items = components.filter(c => c.category === cat);
        if (items.length === 0) return null;
        return (
          <div key={cat} className="mb-4">
            <h3 className="text-sm font-medium text-bark/70 mb-2 px-1">
              {categoryLabels[cat]}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {items.map(comp => (
                <div
                  key={comp.type}
                  draggable
                  onDragStart={(e) => handleDragStart(e, comp.type)}
                  onDragEnd={handleDragEnd}
                  className="
                    flex flex-col items-center gap-1 p-2 rounded-xl
                    bg-white/60 border border-bark/10
                    hover:border-moss/40 hover:bg-white/80 hover:shadow-sm
                    cursor-grab active:cursor-grabbing
                    transition-all duration-200
                  "
                  title={`${comp.label} (${comp.area}格, 光照${comp.lightEffect > 0 ? '+' : ''}${comp.lightEffect})`}
                >
                  <span className="text-2xl">{comp.emoji}</span>
                  <span className="text-[10px] text-bark/60 font-body leading-tight text-center">
                    {comp.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
