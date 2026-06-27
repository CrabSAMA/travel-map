## 背景

`china-geojson` 已安装，提供 `China`（全国 FeatureCollection，34 个省级 feature）和各省份城市级 GeoJSON。ECharts 通过 `echarts.registerMap` 注册 GeoJSON 后即可使用 Map 图表渲染。

## 目标 / 非目标

**目标：**
- 渲染中国地图，34 个省级行政区可正确显示
- 从 VisitedContext 读取数据，高亮已去过省份
- 已去过省份添加脉冲动画
- 点击省份切换标记状态
- 悬停显示 tooltip

**非目标：**
- 省份下钻（下一个变更）
- 城市级别标记（下一个变更）
- 侧边栏联动（下一个变更）

## 决策

- **echarts-for-react 而非直接使用 echarts**：提供 React 组件封装，自动处理 resize 和生命周期
- **省份名称映射用正则去后缀**：GeoJSON 名称不统一（"北京"/"广东"），china-division 名称带后缀（"北京市"/"广东省"），用 `replace(/[省市自治区壮族回族维吾尔特别行政区]/g, '')` 归一化后匹配
- **地图色系**：已去过用翠绿色（#10b981），未去过用浅灰（#374151），符合"探索/完成"语义
- **脉冲动画**：用 ECharts series 的 `effectScatter` 叠加在已去过省份中心，实现呼吸灯效果

## 风险 / 取舍

- 南海诸岛在 GeoJSON 中作为独立 feature 渲染，可能影响视觉 → 保留，不额外处理
- ECharts 地图在移动端点击事件可能和触摸滚动冲突 → 暂不处理，下一个变更统一适配