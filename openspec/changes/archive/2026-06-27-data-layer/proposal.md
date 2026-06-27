## Why

Travel Map 需要中国省份和城市数据来渲染地图和列表，同时需要将用户"去过"的标记持久化到浏览器存储中。这是所有 UI 功能的基础数据层，必须在渲染地图和侧边栏之前完成。

## What Changes

- 从 `china-division` npm 包导入省份/城市数据，封装为统一的数据源模块
- 创建 `useVisitedPlaces` hook，封装 localStorage 读写逻辑
- 创建 `VisitedContext`，向所有组件分发已选城市状态
- 定义 `VisitedData` TypeScript 类型
- 处理 localStorage 不可用的降级场景

## Capabilities

### New Capabilities

- `china-data-source`：统一的中国省份/城市数据源模块，提供类型安全的数据查询接口
- `visited-persistence`：localStorage 持久化层，支持读写用户已去过的省份/城市，包含降级处理

### Modified Capabilities

<!-- 无 - 不修改已有规格 -->

## Impact

- 新建 `src/data/`、`src/hooks/`、`src/context/` 目录
- `package.json` 已有 `china-division` 依赖，无需额外安装
- 后续 `china-map`、`sidebar-responsive` 变更依赖此数据层