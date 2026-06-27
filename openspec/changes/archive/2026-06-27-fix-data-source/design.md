## 背景

`china-division` 是为 Node.js 环境设计的包，使用了 `path` 模块和 `__dirname`，无法在浏览器 Vite 构建中运行。需要将数据提取为静态 JSON，在构建时由 Node.js 脚本完成。

## 目标 / 非目标

**目标：**
- 浏览器代码不依赖 Node.js 专用模块
- 保留 `china-division` 作为数据来源，更新包即可获取最新数据
- 构建流程自动化，开发者无需手动操作

**非目标：**
- 更换数据源
- 自动检测 china-division 更新

## 决策

- **prebuild 脚本而非 Vite 插件**：更简单，Node.js 脚本直接读写文件，Vite 无需感知
- **china-division 移至 devDependencies**：浏览器代码不再直接依赖，仅构建时需要
- **JSON 文件 gitignore**：自动生成的文件不应提交，CI 构建时自动生成

## 风险 / 取舍

- 首次 clone 后需要 `pnpm install && pnpm build` 才能生成数据文件 → 在 README 中说明（如果有的话）
- `pnpm dev` 不会触发 prebuild → 需要确保数据文件已存在（可添加 `predev` 脚本或手动运行一次）