export interface PlantRule {
  category: string;
  categoryLabel: string;
  minCount: number;
}

export interface LevelData {
  id: number;
  name: string;
  description: string;
  gridSize: number;
  requirements: {
    minArea: number;
    lightScore: number;
    plantRules: PlantRule[];
  };
  availableComponents: string[];
}

export const LEVELS: LevelData[] = [
  {
    id: 1,
    name: '初识庭院',
    description: '用花草装点你的第一座庭院',
    gridSize: 6,
    requirements: { minArea: 8, lightScore: 30, plantRules: [{ category: 'flower', categoryLabel: '花草', minCount: 3 }] },
    availableComponents: ['cherry_blossom', 'sunflower', 'bamboo', 'lavender', 'stepping_stone', 'fountain'],
  },
  {
    id: 2,
    name: '水石之韵',
    description: '引入水景与石板，营造山水意境',
    gridSize: 7,
    requirements: { minArea: 12, lightScore: 40, plantRules: [{ category: 'flower', categoryLabel: '花草', minCount: 2 }, { category: 'water', categoryLabel: '水景', minCount: 1 }] },
    availableComponents: ['cherry_blossom', 'sunflower', 'bamboo', 'lavender', 'cobblestone', 'stepping_stone', 'koi_pond', 'fountain'],
  },
  {
    id: 3,
    name: '曲径通幽',
    description: '用围栏和花草构建幽深小径',
    gridSize: 8,
    requirements: { minArea: 18, lightScore: 50, plantRules: [{ category: 'flower', categoryLabel: '花草', minCount: 4 }, { category: 'fence', categoryLabel: '围栏', minCount: 2 }] },
    availableComponents: ['cherry_blossom', 'sunflower', 'bamboo', 'lavender', 'cobblestone', 'stepping_stone', 'fountain', 'wooden_fence', 'stone_wall'],
  },
  {
    id: 4,
    name: '禅意枯山水',
    description: '以石为主，点缀绿意，追求极简禅境',
    gridSize: 8,
    requirements: { minArea: 15, lightScore: 35, plantRules: [{ category: 'stone', categoryLabel: '石板', minCount: 3 }, { category: 'flower', categoryLabel: '花草', minCount: 2 }] },
    availableComponents: ['cherry_blossom', 'bamboo', 'lavender', 'cobblestone', 'stepping_stone', 'wooden_fence', 'stone_wall'],
  },
  {
    id: 5,
    name: '繁花盛庭',
    description: '打造一座繁花似锦、水声潺潺的盛庭',
    gridSize: 8,
    requirements: { minArea: 22, lightScore: 60, plantRules: [{ category: 'flower', categoryLabel: '花草', minCount: 6 }, { category: 'water', categoryLabel: '水景', minCount: 1 }, { category: 'fence', categoryLabel: '围栏', minCount: 1 }] },
    availableComponents: ['cherry_blossom', 'sunflower', 'bamboo', 'lavender', 'cobblestone', 'stepping_stone', 'koi_pond', 'fountain', 'wooden_fence', 'stone_wall'],
  },
];

export function getLevelById(id: number): LevelData | undefined {
  return LEVELS.find(l => l.id === id);
}
