# project-scaffold Specification

## Purpose
TBD - created by archiving change init-project. Update Purpose after archive.
## Requirements
### Requirement: 项目使用 Vite + React + TypeScript
项目 SHALL 使用 Vite 构建工具，基于 React + TypeScript 模板初始化，使用 pnpm 作为包管理器。

#### Scenario: 开发服务器启动成功
- **WHEN** 用户运行 `pnpm dev`
- **THEN** Vite 开发服务器在 localhost 启动，显示默认 React 页面

#### Scenario: TypeScript 编译通过
- **WHEN** 用户运行 `pnpm build`
- **THEN** 项目成功编译，TypeScript 类型检查通过

### Requirement: TailwindCSS 已配置
项目 SHALL 安装并配置 TailwindCSS v4 作为 CSS 框架，默认主题可用。

#### Scenario: Tailwind 类名正确渲染
- **WHEN** 组件使用 Tailwind 工具类（如 `bg-blue-500`、`text-white`）
- **THEN** 浏览器中样式正确应用

### Requirement: 核心依赖已安装
项目 SHALL 包含 echarts、echarts-for-react、china-division 作为生产依赖。

#### Scenario: ECharts 可导入
- **WHEN** 组件导入 `echarts` 和 `echarts-for-react`
- **THEN** 导入解析成功，无报错

#### Scenario: 中国行政区划数据可导入
- **WHEN** 组件从 `china-division` 导入省市数据
- **THEN** 数据可访问，包含有效的中国省市层级结构

### Requirement: 最小化 App 入口存在
项目 SHALL 包含最小化的 `src/App.tsx` 和 `src/main.tsx`，渲染占位页面以验证端到端工具链可用。

#### Scenario: App 渲染占位内容
- **WHEN** 用户在浏览器中打开应用
- **THEN** 显示 "Travel Map" 占位标题

