## 1. 构建脚本

- [x] 1.1 创建 `scripts/extract-data.mjs`，从 china-division 提取数据生成 JSON
- [x] 1.2 在 `package.json` 添加 `prebuild` 脚本

## 2. 数据源改造

- [x] 2.1 修改 `src/data/chinaData.ts`，从 JSON 文件导入
- [x] 2.2 将 china-division 从 dependencies 移至 devDependencies
- [x] 2.3 将 `src/data/chinaData.json` 加入 `.gitignore`

## 3. 清理

- [x] 3.1 删除 `src/types/china-division.d.ts`

## 4. 验证

- [x] 4.1 运行 `pnpm build` 验证完整构建流程
- [x] 4.2 浏览器中验证地图正常渲染