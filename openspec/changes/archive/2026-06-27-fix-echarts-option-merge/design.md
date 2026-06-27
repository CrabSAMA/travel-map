三处修改：

1. **`ProvinceMap.tsx`**（核心修复）：在 `ReactEChartsCore` 上设置 `notMerge: true`，阻止 ECharts option 合并导致状态残留
2. **`ProvinceMap.tsx`**：从 series 中移除 `data` 数组，仅保留 `type: 'map'`, `map: mapName`, `geoIndex: 0`
3. **`mapData.ts`**：`getCityCodeByName` 增加反向匹配 `c.name + '市' === cityName`