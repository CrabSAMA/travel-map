# Travel Map — 设计规格

## 概述

一个支持手机/PC 的 Web 应用，用于展示和记录用户旅游过的中国城市。页面中渲染中国地图，去过的城市进行高亮展示，支持按省份下钻查看城市详情。

## 技术栈

| 类别 | 选型 |
|------|------|
| 框架 | React 18 + TypeScript |
| 构建 | Vite |
| 样式 | TailwindCSS |
| 地图 | ECharts + echarts-for-react |
| 省/市数据 | china-division (npm)，fallback 静态 JSON |
| 状态管理 | React Context + useReducer |
| 持久化 | localStorage（后续迁移到后端） |
| SDD 框架 | @fission-ai/openspec |

## 架构

```
src/
├── components/
│   ├── Header.tsx           # 顶部标题栏 + 统计
│   ├── ChinaMap.tsx         # 全国地图视图
│   ├── ProvinceMap.tsx      # 省份下钻视图
│   ├── Sidebar.tsx          # 侧边栏容器
│   ├── ProvinceList.tsx     # 省份列表
│   ├── CityList.tsx         # 城市列表
│   └── BreadcrumbNav.tsx    # 面包屑导航
├── hooks/
│   └── useVisitedPlaces.ts  # localStorage 读写
├── context/
│   └── VisitedContext.tsx   # 已选城市全局状态
├── data/
│   └── chinaGeo.ts          # GeoJSON 数据导入
├── App.tsx
├── main.tsx
└── index.css
```

## 数据流

```
china-division (npm) → 静态数据导入 → React Context → 组件消费
                                    ↑
localStorage ← useVisitedPlaces hook ←→ Context
```

- 省份/城市数据在构建时从 npm 包导入，不依赖运行时网络
- 用户标记数据通过 `useVisitedPlaces` hook 读写 localStorage
- 全局状态通过 React Context 向所有组件分发
- 地图和侧边栏通过共享 Context 实现联动

## 组件职责

### Header
- 显示标题"旅行地图"
- 统计：已去过 X 个省 / Y 个城市

### ChinaMap
- 使用 ECharts 渲染中国 GeoJSON 地图
- 已去过省份：高亮色 + 脉冲动画
- 未去过省份：浅色
- 点击省份：触发下钻切换
- 点击城市：标记/取消标记

### ProvinceMap
- 渲染单个省份的 GeoJSON 地图
- 城市级别标注
- 已去过城市：高亮 + 呼吸灯效果
- 点击城市：标记/取消标记

### Sidebar
- PC：左侧固定面板
- 移动端：底部抽屉式面板，可上滑展开
- 包含 ProvinceList 和 CityList

### ProvinceList
- 省份列表，勾选框标记
- 展开箭头查看城市

### CityList
- 当前选中省份的城市列表
- 勾选框标记，与地图联动

### BreadcrumbNav
- 格式："全国 > 广东省"
- 点击"全国"回到全国视图

## 交互设计

- 地图点击省份 → 切换到该省地图 + 侧边栏展开该省城市
- 侧边栏勾选城市 → 地图实时联动高亮
- 点击地图城市 → 侧边栏自动滚动到对应项
- 省份下钻过渡：ECharts dispatchAction 实现缩放动画

## 响应式布局

- **PC (≥768px)**：左侧 Sidebar (w-80) + 右侧地图 (flex-1)
- **移动端 (<768px)**：地图全屏 + 底部抽屉式 Sidebar

## 存储结构

```typescript
interface VisitedData {
  visitedProvinces: string[];           // 已去过省份代码
  visitedCities: Record<string, string[]>; // 省份代码 → 已去过城市代码列表
}
```

## 错误处理

| 场景 | 处理方式 |
|------|----------|
| GeoJSON 加载失败 | 错误提示 + 重试按钮 |
| localStorage 不可用 | 降级为内存存储，提示用户数据不持久化 |
| 空数据（首次使用） | 引导提示"点击地图或侧边栏标记你去过的城市" |
| 移动端触摸冲突 | 禁用 ECharts hover tooltip，改用点击触发 |

## SDD 变更拆分

| 序号 | 变更 | 范围 |
|------|------|------|
| 1 | `init-project` | Vite + React + TailwindCSS + OpenSpec 初始化 |
| 2 | `data-layer` | 省份/城市数据 + localStorage + Context |
| 3 | `china-map` | 全国地图渲染 + 省份高亮 + 动效 |
| 4 | `province-drilldown` | 省份下钻 + 城市地图 + 面包屑 |
| 5 | `sidebar-responsive` | 侧边栏 + 联动 + 响应式适配 |

每个变更走完整的 OpenSpec 流程：`propose → apply → archive`