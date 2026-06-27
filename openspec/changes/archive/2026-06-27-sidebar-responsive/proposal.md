## Why

用户需要侧边栏来浏览和批量管理去过城市，同时需要地图和侧边栏联动。移动端需要底部抽屉式面板替代侧边栏，保证小屏幕上的可用性。这是 Travel Map 的最后一个核心功能变更。

## What Changes

- 创建 `Sidebar` 组件，包含省份列表和城市列表，支持勾选标记
- 创建 `ProvinceList` 组件，展示省份列表，显示三态进度，支持展开/折叠
- 创建 `CityList` 组件，展示某省下城市列表，勾选框标记已去过
- 实现地图与侧边栏联动：点击地图省份 → 侧边栏展开对应省份；勾选城市 → 地图实时高亮
- 响应式布局：PC 侧边栏 + 地图并排；移动端底部抽屉式面板
- 添加省份/城市去过统计

## Capabilities

### New Capabilities

- `sidebar-panel`：侧边栏面板，包含省份和城市列表，PC 端左侧固定，移动端底部抽屉
- `province-city-list`：省份列表（三态进度）+ 可展开城市列表（勾选框）
- `map-sidebar-linkage`：地图和侧边栏双向联动
- `responsive-layout`：PC/移动端自适应布局

### Modified Capabilities

- `view-state-management`：下钻时侧边栏自动展开对应省份

## Impact

- 新增：`src/components/Sidebar.tsx`、`src/components/ProvinceList.tsx`、`src/components/CityList.tsx`
- 修改：`App.tsx`（布局重构）、`ChinaMap.tsx`（联动回调）、`ProvinceMap.tsx`（联动回调）