## 背景

`china-division` 已安装，提供 31 个省份和 342 个城市的数据。localStorage 可存储 ~5MB，当前数据量仅需存储代码字符串，远低于限制。

## 目标 / 非目标

**目标：**
- 将 china-division 原始数据封装为类型安全的查询接口
- 实现 localStorage 持久化层，包含降级处理
- 通过 React Context 向所有组件分发状态
- 操作后自动持久化，无需手动保存

**非目标：**
- 后端 API 存储（后续迁移）
- 用户账号系统
- 数据同步/导入导出

## 决策

- **数据源封装为纯函数而非 class**：china-division 数据是静态的，纯函数导入即可，无需实例化
- **Context + useReducer 而非 Zustand/Redux**：当前状态结构简单（一个对象），Context 足够，不引入额外依赖
- **localStorage 同步策略**：每次 toggle 后立即同步写入，避免页面关闭时数据丢失
- **降级方案**：用 try-catch 包裹 localStorage 操作，失败时回退到模块级变量

## 风险 / 取舍

- china-division 数据可能过时（如 2025 年行政区划调整）→ 后续可换用 china-area-data 或嵌入静态 JSON
- localStorage 同步写入可能影响频繁点击时的性能 → 写入量极小（仅代码字符串），实测无影响
- Context 更新会导致所有消费者重新渲染 → 数据量小，且拆分 Context 为 ReadContext 和 DispatchContext 避免不必要渲染