## Why

在省份下钻地图（ProvinceMap）中，每次点击城市标记为已去过时，所有已访问城市的 effectScatter 波纹动画会因 `showEffectOn: 'render'` 而全部重播。波纹描边与灰色背景叠加，视觉上呈现黄绿色过渡，让用户误以为存在"刚点击=黄色，之前点击=绿色"的中间状态。

省份下钻视图中，城市状态是二元的（去过/没去过），不需要波纹动画来区分。应移除 effectScatter，仅保留绿色填充来标识已访问城市。

## What Changes

- 从 `ProvinceMap.tsx` 中移除 effectScatter 系列，仅保留 map 系列
- 从 echarts 导入中移除 `EffectScatterChart`（如果不再使用）