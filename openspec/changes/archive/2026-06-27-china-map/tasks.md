## 1. 数据准备

- [x] 1.1 创建 `src/types/china-geojson.d.ts` 类型声明
- [x] 1.2 创建 `src/data/mapData.ts`，封装 GeoJSON 导入和省份名称→代码映射

## 2. 地图组件

- [x] 2.1 创建 `src/components/ChinaMap.tsx`，实现 ECharts 地图基础渲染
- [x] 2.2 接入 VisitedContext，实现省份高亮/默认色切换
- [x] 2.3 配置 tooltip 显示省份名称和访问状态

## 3. 交互和动效

- [x] 3.1 实现点击省份切换标记状态
- [x] 3.2 添加已去过省份的脉冲动效

## 4. 集成验证

- [x] 4.1 在 App.tsx 中引入 ChinaMap 组件
- [x] 4.2 运行 `pnpm build` 验证编译通过
- [x] 4.3 浏览器中验证地图渲染、点击标记、动效正常