## Why

用户需要点击全国地图上的省份，下钻查看该省份的详细城市地图。在下钻视图中，已去过的城市需要高亮显示，用户可以点击城市标记/取消标记。同时需要面包屑导航来返回全国视图。

## What Changes

- 创建 `ProvinceMap` 组件，渲染单个省份的地图，显示城市级别标注
- 创建 `BreadcrumbNav` 组件，显示"全国 > 某省"导航
- 在 `App.tsx` 中管理当前视图状态（全国 / 省份），实现视图切换
- 在 `mapData.ts` 中新增城市名称→代码映射函数
- 点击城市标记/取消标记"去过"，联动 `VisitedContext`

## Capabilities

### New Capabilities

- `province-map-view`：省份下钻地图视图，显示该省所有城市，已去过城市高亮
- `breadcrumb-navigation`：面包屑导航组件，支持从省份视图返回全国视图
- `view-state-management`：视图状态管理（全国 ↔ 省份），控制地图切换

### Modified Capabilities

- `map-interaction`：新增城市级别点击标记交互（原仅支持省份级别）

## Impact

- 新增：`src/components/ProvinceMap.tsx`、`src/components/BreadcrumbNav.tsx`
- 修改：`App.tsx`（视图状态管理）、`src/data/mapData.ts`（城市名称映射）
- 依赖 `VisitedContext`、`china-geojson` 省份 GeoJSON