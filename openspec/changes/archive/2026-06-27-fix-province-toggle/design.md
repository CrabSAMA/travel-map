## 背景

当前 `toggleProvince` 和 `onProvinceClick` 在点击事件中耦合，导致交互冲突。设计上，省份应该是"只读"的展示层，城市才是真正的"标记"层。

## 目标 / 非目标

**目标：**
- 点击省份仅下钻，不标记
- 省份颜色由城市自动推导，三态展示
- 移除 `toggleProvince` API

**非目标：**
- 不修改存储结构（`visitedCities` 字段不变）
- 不修改 `ProvinceMap` 组件

## 决策

- **三色方案**：绿（全部）/ 琥珀（部分）/ 灰（未去过），比二态更能传达"进度"概念
- **派生而非存储**：`visitedProvinces` 不再存入 localStorage，每次从 `visitedCities` 实时计算。旧数据中如有 `visitedProvinces` 字段，迁移时忽略
- **EffectScatter 区分**：全部去过绿色脉冲，部分去过琥珀色脉冲（symbolSize 更小），未去过无脉冲

## 风险 / 取舍

- 旧 localStorage 数据中的 `visitedProvinces` 字段将被忽略 → 数据迁移透明，无破坏性
- 部分省份（如北京、上海）城市数量少，"全部去过"门槛低 → 这是合理的 UX，直辖市更容易达成"全部去过"