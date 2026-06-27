## Why

`china-division` npm 包使用了 Node.js 的 `path` 模块和 `__dirname`，无法在浏览器中运行。启动 dev server 后访问页面会报错：`Module "path" has been externalized for browser compatibility`。需要将数据源从运行时导入改为构建时提取，同时保留数据可更新性。

## What Changes

- 创建 `scripts/extract-data.mjs` 构建脚本，从 `china-division` 提取数据为 JSON
- 将 `china-division` 从 `dependencies` 移至 `devDependencies`
- 修改 `src/data/chinaData.ts`，从静态 JSON 导入而非 npm 包导入
- 在 `package.json` 添加 `prebuild` 脚本，构建前自动提取最新数据
- 将生成的 JSON 文件加入 `.gitignore`
- 删除不再需要的 `src/types/china-division.d.ts`

## Capabilities

### New Capabilities

- `build-time-data-extraction`：构建时从 china-division 自动提取数据为浏览器可用的 JSON 格式

### Modified Capabilities

- `china-data-source`：数据导入方式从 npm 包运行时导入改为静态 JSON 构建时导入，保持对外 API 不变

## Impact

- 修改：`src/data/chinaData.ts`、`package.json`、`.gitignore`
- 新增：`scripts/extract-data.mjs`、`src/data/chinaData.json`
- 删除：`src/types/china-division.d.ts`