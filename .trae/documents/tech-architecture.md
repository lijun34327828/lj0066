## 1. 架构设计

本项目为纯前端可视化大屏应用，数据采用 Mock 方式模拟，无后端服务。

```mermaid
graph TD
    A["大屏应用 (React)"] --> B["状态管理层 (Zustand)"]
    B --> C["Mock 数据层"]
    A --> D["ECharts 图表组件"]
    D --> E["世界地图热力图"]
    D --> F["资产价值折线图"]
    D --> G["资产分类环形图"]
    A --> H["UI 组件层"]
    H --> I["资产卡片"]
    H --> J["收支明细弹窗"]
    H --> K["周期切换器"]
    H --> L["顶部标题栏"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript@5 + Vite@5
- **样式方案**：TailwindCSS@3 + CSS 变量
- **图表库**：ECharts@5（含 world 地图 GeoJSON）
- **状态管理**：Zustand
- **图标库**：lucide-react
- **数据方案**：前端 Mock 数据，无后端依赖
- **构建工具**：Vite

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 大屏主页，展示全部资产可视化指标 |

## 4. 数据模型

### 4.1 资产分类类型

```typescript
type AssetCategory = 'realEstate' | 'aircraft' | 'artwork' | 'financial';

interface AssetCategoryInfo {
  id: AssetCategory;
  name: string;
  value: number;
  percentage: number;
  changeRate: number;
  isWarning: boolean;
  icon: string;
}
```

### 4.2 资产价值趋势

```typescript
interface AssetTrendData {
  date: string;
  value: number;
}

type PeriodType = 'month' | 'quarter';
```

### 4.3 世界地图热力数据

```typescript
interface MapHeatData {
  name: string;
  value: number;
  profitRate: number;
  lat: number;
  lng: number;
}
```

### 4.4 收支明细

```typescript
interface TransactionDetail {
  id: string;
  date: string;
  description: string;
  category: AssetCategory;
  type: 'income' | 'expense';
  amount: number;
  region: string;
}
```

## 5. 项目结构

```
src/
├── components/
│   ├── Header.tsx          # 顶部标题栏
│   ├── WorldMapChart.tsx   # 世界地图热力图
│   ├── TrendLineChart.tsx  # 资产价值折线图
│   ├── CategoryPieChart.tsx # 资产分类环形图
│   ├── AssetCard.tsx       # 资产卡片
│   ├── DetailModal.tsx     # 收支明细弹窗
│   └── PeriodSwitcher.tsx  # 周期切换器
├── data/
│   └── mockData.ts         # Mock 数据
├── store/
│   └── useAssetStore.ts    # Zustand 状态管理
├── types/
│   └── index.ts            # TypeScript 类型定义
├── utils/
│   └── format.ts           # 格式化工具函数
├── pages/
│   └── Dashboard.tsx       # 大屏主页
├── App.tsx
├── main.tsx
└── index.css
```
