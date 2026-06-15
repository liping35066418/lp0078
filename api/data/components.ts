export interface ComponentDef {
  type: string;
  category: 'flower' | 'stone' | 'water' | 'fence';
  label: string;
  area: number;
  width: number;
  height: number;
  lightEffect: number;
  emoji: string;
  categoryLabel: string;
}

export const COMPONENT_DEFS: ComponentDef[] = [
  { type: 'cherry_blossom', category: 'flower', label: '樱花', area: 1, width: 1, height: 1, lightEffect: 5, emoji: '🌸', categoryLabel: '花草' },
  { type: 'sunflower', category: 'flower', label: '向日葵', area: 1, width: 1, height: 1, lightEffect: 8, emoji: '🌻', categoryLabel: '花草' },
  { type: 'bamboo', category: 'flower', label: '竹子', area: 1, width: 1, height: 1, lightEffect: 3, emoji: '🎋', categoryLabel: '花草' },
  { type: 'lavender', category: 'flower', label: '薰衣草', area: 1, width: 1, height: 1, lightEffect: 4, emoji: '💐', categoryLabel: '花草' },
  { type: 'cobblestone', category: 'stone', label: '鹅卵石', area: 1, width: 1, height: 1, lightEffect: -2, emoji: '🪨', categoryLabel: '石板' },
  { type: 'stepping_stone', category: 'stone', label: '踏石', area: 1, width: 1, height: 1, lightEffect: 0, emoji: '🟫', categoryLabel: '石板' },
  { type: 'koi_pond', category: 'water', label: '锦鲤池', area: 4, width: 2, height: 2, lightEffect: 10, emoji: '🐟', categoryLabel: '水景' },
  { type: 'fountain', category: 'water', label: '喷泉', area: 1, width: 1, height: 1, lightEffect: 6, emoji: '⛲', categoryLabel: '水景' },
  { type: 'wooden_fence', category: 'fence', label: '木栅栏', area: 2, width: 2, height: 1, lightEffect: -1, emoji: '🏡', categoryLabel: '围栏' },
  { type: 'stone_wall', category: 'fence', label: '石围墙', area: 2, width: 2, height: 1, lightEffect: -3, emoji: '🧱', categoryLabel: '围栏' },
];

export function getComponentDef(type: string): ComponentDef | undefined {
  return COMPONENT_DEFS.find(c => c.type === type);
}
