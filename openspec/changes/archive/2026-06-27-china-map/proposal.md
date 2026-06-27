## Why

用户需要在页面中看到中国地图，已去过的省份以高亮+动效方式展示，点击省份可以标记/取消标记"去过"。这是 Travel Map 的核心视觉功能，也是用户交互的主要入口。

## What Changes

- 安装 `china-geojson` 获取中国地图 GeoJSON 数据
- 创建 `ChinaMap` 组件，使用 ECharts 渲染中国地图
- 从 `VisitedContext` 读取已选省份，高亮显示
- 已去过省份添加脉冲动画效果
- 点击省份标记/取消标记"去过"
- 创建省份名称到代码的映射工具函数

## Capabilities

### New Capabilities

- `china-map-render`：使用 ECharts + GeoJSON 渲染中国地图，显示所有省份
- `map-interaction`：点击省份切换标记状态、悬停高亮、已去过省份脉冲动效

### Modified Capabilities

<!-- 无 -->

## Impact

- 新增 `src/components/ChinaMap.tsx`
- 新增 `src/data/mapData.ts`（GeoJSON 导入和省份名称映射）
- 新增 `src/types/china-geojson.d.ts`（类型声明）
- `china-geojson` 已添加到依赖