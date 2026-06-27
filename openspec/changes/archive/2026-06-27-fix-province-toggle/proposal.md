## Why

全国地图点击省份时，同时执行了 `toggleProvince`（标记去过）和 `onProvinceClick`（下钻），两个动作耦合。用户只想下钻查看城市却被强制标记了省份，交互意图不清晰。

## What Changes

- 移除 `toggleProvince` 概念，省份状态由城市自动推导
- 全国地图点击省份仅触发下钻，不再 toggle
- 省份颜色改为三态：0 城市去过（灰色）、部分去过（琥珀色）、全部去过（绿色）
- `VisitedContext` 中 `visitedProvinces` 改为派生状态
- 移除 `toggleProvince` 方法

## Capabilities

### New Capabilities

- `province-progress-derivation`：省份去过状态由下属城市自动推导，支持三态显示

### Modified Capabilities

- `visited-persistence`：存储结构不变，但 `visitedProvinces` 改为派生计算
- `map-interaction`：点击省份不再 toggle，仅下钻；省份颜色改为三态

## Impact

- 修改：`VisitedContext.tsx`、`ChinaMap.tsx`
- 不影响：`ProvinceMap.tsx`、`App.tsx`、数据层