移除 `ProvinceMap.tsx` 中的 effectScatter 系列及相关导入：

1. ECharts 导入中移除 `EffectScatterChart`
2. `echarts.use()` 中移除 `EffectScatterChart`
3. `series` 数组中移除 effectScatter 系列对象
4. 移除 `visitedCities` 变量（不再被 effectScatter 使用）

仅保留 map 系列和 geo regions 来控制城市颜色。