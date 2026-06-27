## Why

省份下钻地图（ProvinceMap）中，点击城市后某些城市仍显示为黄色。根因是 `series[0].data` 传入了数值 `value: 0 | 1`，但未显式设置 `itemStyle`。ECharts 的 map series 在存在数值数据但没有 `visualMap` 时，会使用默认调色板（`['#5470c6', '#91cc75', '#fac858', ...]`）进行视觉映射，导致部分城市被映射为黄色（`#fac858`）。

## What Changes

- 在 `ProvinceMap.tsx` 的 series data 中为每个数据项显式添加 `itemStyle`，根据是否已访问设置为绿色或默认灰色，阻止 ECharts 使用默认调色板