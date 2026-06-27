## 1. 修复

- [x] 1.1 从 `ProvinceMap.tsx` 导入中移除 `EffectScatterChart`
- [x] 1.2 从 `echarts.use()` 中移除 `EffectScatterChart`
- [x] 1.3 移除 `visitedCities` 变量
- [x] 1.4 从 `series` 中移除 effectScatter 系列

## 2. 验证

- [x] 2.1 运行 `pnpm build` 验证编译通过
- [x] 2.2 在省份下钻地图中确认点击城市无黄色波纹动画