import type { LevelRequirements, ComponentDef, Placement } from '@/types';

interface RequirementsPanelProps {
  requirements: LevelRequirements;
  availableComponents: ComponentDef[];
  placements: Placement[];
}

export default function RequirementsPanel({ requirements, availableComponents, placements }: RequirementsPanelProps) {
  const compMap = Object.fromEntries(availableComponents.map(c => [c.type, c]));

  let totalArea = 0;
  let totalLight = 0;
  const categoryCounts: Record<string, number> = {};
  for (const p of placements) {
    const def = compMap[p.componentType];
    if (!def) continue;
    totalArea += def.area;
    totalLight += def.lightEffect;
    categoryCounts[def.category] = (categoryCounts[def.category] || 0) + 1;
  }

  const areaProgress = Math.min(100, (totalArea / requirements.minArea) * 100);
  const lightProgress = Math.min(100, Math.max(0, (totalLight / requirements.lightScore) * 100));

  return (
    <div className="w-56 bg-cream/80 backdrop-blur-sm rounded-2xl border border-bark/15 p-4 shadow-sm">
      <h2 className="font-display text-lg font-bold text-moss mb-4 text-center">
        关卡要求
      </h2>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-bark/70">📐 面积</span>
            <span className={`text-xs font-bold ${totalArea >= requirements.minArea ? 'text-green-600' : 'text-bark/50'}`}>
              {totalArea} / {requirements.minArea}
            </span>
          </div>
          <div className="h-2 bg-bark/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${totalArea >= requirements.minArea ? 'bg-green-500' : 'bg-sungold'}`}
              style={{ width: `${areaProgress}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-bark/70">☀️ 光照</span>
            <span className={`text-xs font-bold ${totalLight >= requirements.lightScore ? 'text-green-600' : 'text-bark/50'}`}>
              {totalLight} / {requirements.lightScore}
            </span>
          </div>
          <div className="h-2 bg-bark/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${totalLight >= requirements.lightScore ? 'bg-green-500' : 'bg-sungold'}`}
              style={{ width: `${lightProgress}%` }}
            />
          </div>
        </div>

        <div>
          <span className="text-xs font-medium text-bark/70 block mb-2">🌿 植物搭配</span>
          <div className="space-y-2">
            {requirements.plantRules.map((rule, idx) => {
              const count = categoryCounts[rule.category] || 0;
              const met = count >= rule.minCount;
              return (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-xs text-bark/60">{rule.categoryLabel}</span>
                  <span className={`text-xs font-bold ${met ? 'text-green-600' : 'text-bark/50'}`}>
                    {count} / {rule.minCount} {met ? '✓' : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-bark/10">
        <h3 className="text-xs font-medium text-bark/70 mb-2">📊 组件统计</h3>
        <div className="grid grid-cols-2 gap-1 text-[10px] text-bark/50">
          {Object.entries(categoryCounts).map(([cat, count]) => {
            const labels: Record<string, string> = { flower: '花草', stone: '石板', water: '水景', fence: '围栏' };
            return (
              <div key={cat} className="flex justify-between px-1">
                <span>{labels[cat] || cat}</span>
                <span className="font-bold">{count}</span>
              </div>
            );
          })}
          {Object.keys(categoryCounts).length === 0 && (
            <span className="col-span-2 text-center text-bark/30">暂无组件</span>
          )}
        </div>
      </div>
    </div>
  );
}
