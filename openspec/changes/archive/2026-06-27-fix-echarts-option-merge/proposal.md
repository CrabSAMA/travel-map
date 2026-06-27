## Why

省份下钻地图中点击城市后出现黄色，刷新后恢复正常。用户反馈复现规律：黄色总是出现在最后一次点击的城市上，点击新城市后旧城市恢复正确颜色。这表明问题不是数据或颜色配置错误，而是 ECharts option 合并机制导致的状态残留。

`ReactEChartsCore` 默认 `notMerge: false`，每次 `visitedData` 变化时新 option 与旧 option 合并而非替换。旧 option 中的 emphasis/选中状态残留，与新 option 的颜色配置冲突产生黄色。

同时修复两个附属问题：
1. `getCityCodeByName` 名称匹配不完整，缺少反向匹配
2. series 中的 `data` 数组不必要（geo regions 已处理颜色），且会触发 ECharts 隐式 visualMap

## What Changes

- 在 `ReactEChartsCore` 上设置 `notMerge: true`，每次渲染完全替换 option（**核心修复**）
- 从 `ProvinceMap.tsx` 的 series 中移除 `data` 数组
- 修复 `getCityCodeByName` 的名称匹配，增加 `c.name + '市' === cityName` 反向匹配