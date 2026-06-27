## 1. 修复

- [x] 1.1 在 `ReactEChartsCore` 上设置 `notMerge: true`（核心修复）
- [x] 1.2 从 `ProvinceMap.tsx` 的 series 中移除 `data` 数组
- [x] 1.3 修复 `mapData.ts` 中 `getCityCodeByName` 的名称匹配，增加反向匹配

## 2. 验证

- [x] 2.1 运行 `pnpm build` 验证编译通过
- [x] 2.2 用户验证省份下钻地图中点击无黄色残留