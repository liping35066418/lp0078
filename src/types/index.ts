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

export interface PlantRule {
  category: string;
  categoryLabel: string;
  minCount: number;
}

export interface LevelRequirements {
  minArea: number;
  lightScore: number;
  plantRules: PlantRule[];
}

export interface LevelSummary {
  id: number;
  name: string;
  description: string;
  gridSize: number;
  unlocked: boolean;
  stars: number;
}

export interface LevelDetail {
  id: number;
  name: string;
  description: string;
  gridSize: number;
  requirements: LevelRequirements;
  availableComponents: ComponentDef[];
}

export interface Placement {
  row: number;
  col: number;
  componentType: string;
  id: string;
}

export interface ValidationResult {
  passed: boolean;
  stars: number;
  feedback: {
    area: boolean;
    light: boolean;
    plants: boolean;
  };
  details: {
    totalArea: number;
    totalLight: number;
    categoryCounts: Record<string, number>;
  };
}

export interface CollisionResult {
  valid: boolean;
  reason?: string;
}
