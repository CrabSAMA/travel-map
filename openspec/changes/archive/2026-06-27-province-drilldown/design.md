## 背景

`china-geojson` 为每个省份提供独立的城市级 GeoJSON（如 `import { 广东 } from 'china-geojson'`）。`china-division` 的 `getCitiesByProvince` 提供该省的城市代码列表。需要将两者结合，在省份地图中渲染城市并支持标记。

## 目标 / 非目标

**目标：**
- 点击省份后切换到该省的城市级地图
- 省份地图中城市高亮和脉冲动效
- 面包屑导航返回全国视图
- 城市名称→代码映射，联动 VisitedContext

**非目标：**
- 侧边栏联动（下一个变更）
- 移动端适配（下一个变更）

## 决策

- **视图状态用 `useState` 而非 Context**：视图状态仅 App 层级需要，不需要全局分发，用 prop drilling 传递即可
- **省份 GeoJSON 按需注册**：首次点击某省份时注册其 GeoJSON，避免启动时注册所有 34 个省份
- **城市名称匹配**：GeoJSON 城市名（如"广州市"）和 china-division 城市名（如"广州市"）格式一致，直接匹配。新增 `getCityCodeByName` 函数
- **ProvinceMap 复用 ChinaMap 的 ECharts 模式**：相同的 geo + series 结构，仅数据源和事件处理不同

## 风险 / 取舍

- 部分省份 GeoJSON 城市名称和 china-division 城市名称可能不一致（如北京"宣武区"已撤销）→ 匹配失败时城市无法标记，但不影响渲染
- 省份 GeoJSON 注册后缓存，切换省份时无需重新注册 → 内存占用可控