## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端 (Vite :3808)"
        A["React 画布页面"]
        B["Zustand 状态管理"]
        C["拖拽交互层"]
        D["光影动画层"]
    end
    subgraph "后端 (Express :9808)"
        E["关卡数据 API"]
        F["碰撞检测 API"]
        G["通关校验 API"]
    end
    A -->|"获取关卡数据"| E
    C -->|"放置组件-碰撞检测"| F
    A -->|"提交布局-通关校验"| G
    B -->|"管理画布状态"| A
    D -->|"渲染光影"| A
```

## 2. 技术说明
- 前端：React@18 + tailwindcss@3 + vite + zustand
- 初始化工具：vite-init
- 后端：Express@4 + TypeScript (ESM)
- 数据库：无，关卡数据以 JSON 常量内嵌后端代码
- 双端口架构：前端 3808，后端 9808，前端通过 vite proxy 代理后端 API

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 关卡选择页，展示所有关卡 |
| /level/:id | 游戏画布页，对应指定关卡 |

## 4. API 定义

### 4.1 获取关卡列表
```
GET /api/levels
Response: { levels: LevelSummary[] }
LevelSummary = { id: number, name: string, unlocked: boolean, stars: number }
```

### 4.2 获取关卡详情
```
GET /api/levels/:id
Response: LevelDetail
LevelDetail = {
  id: number, name: string, description: string,
  gridSize: number,
  requirements: {
    minArea: number,       // 最小面积(格子数)
    lightScore: number,    // 光照评分目标(0-100)
    plantRules: { type: string; minCount: number }[]  // 植物搭配规则
  },
  availableComponents: ComponentDef[]
}
ComponentDef = { type: string; category: "flower"|"stone"|"water"|"fence"; area: number; lightEffect: number; emoji: string }
```

### 4.3 碰撞检测
```
POST /api/collision-check
Body: { positions: { row: number; col: number; componentType: string }[]; newRow: number; newCol: number; newComponentType: string }
Response: { valid: boolean; reason?: string }
```

### 4.4 通关校验
```
POST /api/validate/:levelId
Body: { placements: { row: number; col: number; componentType: string }[] }
Response: { passed: boolean; stars: number; feedback: { area: boolean; light: boolean; plants: boolean } }
```

## 5. 数据模型

### 5.1 关卡数据结构
```mermaid
erDiagram
    "Level" ||--o{ "Requirement" : "has"
    "Level" ||--o{ "ComponentDef" : "allows"
    "Requirement" {
        string type
        number target
        boolean met
    }
    "ComponentDef" {
        string type
        string category
        number area
        number lightEffect
        string emoji
    }
    "Placement" {
        number row
        number col
        string componentType
    }
    "Level" {
        number id
        string name
        number gridSize
    }
```

### 5.2 组件定义
| 组件类型 | 类别 | 占格数 | 光照影响 | Emoji |
|----------|------|--------|----------|-------|
| cherry_blossom | 花草 | 1 | +5 | 🌸 |
| sunflower | 花草 | 1 | +8 | 🌻 |
| bamboo | 花草 | 1 | +3 | 🎋 |
| lavender | 花草 | 1 | +4 | 💜 |
| cobblestone | 石板 | 1 | -2 | 🪨 |
| stepping_stone | 石板 | 1 | 0 | 🟫 |
| koi_pond | 水景 | 2×2 | +10 | 🐟 |
| fountain | 水景 | 1 | +6 | ⛲ |
| wooden_fence | 围栏 | 1×2 | -1 | 🏡 |
| stone_wall | 围栏 | 1×2 | -3 | 🧱 |

### 5.3 关卡设计
| 关卡 | 名称 | 网格 | 面积要求 | 光照要求 | 植物规则 |
|------|------|------|----------|----------|----------|
| 1 | 初识庭院 | 6×6 | ≥8格 | ≥30 | 花草≥3 |
| 2 | 水石之韵 | 7×7 | ≥12格 | ≥40 | 花草≥2, 水景≥1 |
| 3 | 曲径通幽 | 8×8 | ≥18格 | ≥50 | 花草≥4, 围栏≥2 |
| 4 | 禅意枯山水 | 8×8 | ≥15格 | ≥35 | 石板≥3, 花草≥2 |
| 5 | 繁花盛庭 | 8×8 | ≥22格 | ≥60 | 花草≥6, 水景≥1, 围栏≥1 |
