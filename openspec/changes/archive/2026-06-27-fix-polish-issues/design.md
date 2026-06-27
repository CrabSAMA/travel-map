## 背景

4 个问题分别是：主题缺失、边界数据异常、UI 协调性、布局溢出。均为独立问题，可并行修复。

## 目标 / 非目标

**目标：**
- 深色/浅色主题切换，支持自动检测和手动切换
- 无数据省份始终显示灰色
- 侧边栏滚动条自定义样式
- 省份下钻后无页面级滚动条

**非目标：**
- 更多主题色
- 自定义主题配置

## 决策

- **主题方案**：Tailwind `class` 策略 + `ThemeContext`，在 `<html>` 上切换 `dark` class
- **无数据省份**：在 `getProvinceStatus` 中增加 `totalCities === 0` 的判断，直接返回 'none'
- **滚动条**：用 CSS `::-webkit-scrollbar` 伪元素自定义，Firefox 用 `scrollbar-width: thin`
- **高度溢出**：移除 Sidebar 的固定 `h-[calc()]`，改用 flex 布局自动填充

## 风险 / 取舍

- 主题切换时 ECharts 实例需要手动更新 → 用 `key` prop 强制重新渲染
- 浅色主题下的地图配色需要适配 → 在 ThemeContext 中提供颜色变量