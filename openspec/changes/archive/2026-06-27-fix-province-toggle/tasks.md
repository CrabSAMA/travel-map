## 1. Context 改造

- [x] 1.1 移除 `VisitedContext` 中的 `toggleProvince` 和 `visitedProvinces` 状态
- [x] 1.2 新增 `getProvinceStatus(provinceCode)` 返回三态：'none' | 'partial' | 'all'
- [x] 1.3 更新 `VisitedData` 接口，移除 `visitedProvinces` 字段

## 2. 地图组件改造

- [x] 2.1 修改 `ChinaMap` 点击事件，移除 `toggleProvince` 调用，仅保留 `onProvinceClick`
- [x] 2.2 修改 `ChinaMap` 颜色逻辑，使用三态方案
- [x] 2.3 修改 EffectScatter，区分全部/部分去过的脉冲效果

## 3. 验证

- [x] 3.1 运行 `pnpm build` 验证编译通过
- [x] 3.2 浏览器验证：点击省份仅下钻不标记、三态颜色正确