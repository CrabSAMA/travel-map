## 背景

从空项目目录开始。OpenSpec 已初始化在 `openspec/` 目录。在开始任何功能开发之前，需要先搭建前端工具链。

## 目标 / 非目标

**目标：**
- 使用 pnpm 启动一个可运行的 Vite + React + TypeScript 项目
- 配置 TailwindCSS v4 用于样式
- 安装 echarts、echarts-for-react、china-division 作为依赖
- 验证工具链可用（开发服务器启动、构建成功）

**非目标：**
- 任何功能组件或业务逻辑
- 路由配置
- 状态管理配置
- 地图渲染或数据可视化

## 决策

- **pnpm 而非 npm**：用户偏好，性能更好，磁盘效率更高
- **Vite 而非 CRA**：CRA 已废弃；Vite 是新建 React 项目的标准选择
- **TailwindCSS v4**：最新主版本，性能改进，CSS-first 配置方式
- **暂不引入路由**：首个功能不需要；当导航变得必要时再添加

## 风险 / 取舍

- china-division npm 包可能数据过时 → 备用方案：使用 china-area-data 或维护静态 JSON