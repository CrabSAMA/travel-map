## Why

这是 Travel Map 应用的基础变更。在任何功能开发之前，需要先建立项目骨架，使用已确认的技术栈（React 18 + TypeScript + Vite + TailwindCSS）。OpenSpec 已初始化，现在需要实际的工程脚手架。

## What Changes

- 使用 pnpm 初始化 Vite + React + TypeScript 项目
- 安装并配置 TailwindCSS v4
- 安装核心依赖：echarts、echarts-for-react、china-division
- 创建最小化的 App.tsx 入口，验证工程链路可用
- 配置 Vite 开发服务器

## Capabilities

### New Capabilities

- `project-scaffold`：Vite + React + TypeScript 工程骨架，包含 TailwindCSS 和所有核心依赖的安装与配置

### Modified Capabilities

<!-- 无 - 这是第一个变更 -->

## Impact

- 整个项目根目录：package.json、vite.config.ts、tailwind.config.ts、tsconfig.json、index.html
- 新建 `src/` 目录，包含最小化入口文件
- 所有后续变更依赖此基础