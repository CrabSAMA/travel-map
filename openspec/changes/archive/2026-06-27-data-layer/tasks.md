## 1. 数据源模块

- [x] 1.1 创建 `src/data/chinaData.ts`，封装 china-division 数据查询函数
- [x] 1.2 导出 TypeScript 类型：Province、City、ProvinceTreeNode

## 2. 持久化层

- [x] 2.1 创建 `src/hooks/useVisitedPlaces.ts`，实现 localStorage 读写和降级处理
- [x] 2.2 定义 VisitedData 接口和工具函数（isProvinceVisited、isCityVisited）

## 3. 全局状态

- [x] 3.1 创建 `src/context/VisitedContext.tsx`，实现 VisitedProvider + useVisited hook
- [x] 3.2 在 App.tsx 中包裹 VisitedProvider

## 4. 验证

- [x] 4.1 运行 `pnpm build` 验证 TypeScript 编译通过
- [x] 4.2 在浏览器 console 中验证 localStorage 读写正常