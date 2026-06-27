## 1. 数据映射

- [x] 1.1 在 `mapData.ts` 中新增 `getCityCodeByName(provinceCode, cityName)` 函数
- [x] 1.2 新增 `getProvinceGeoJSON(provinceName)` 函数，按省份名称获取 GeoJSON

## 2. 视图状态管理

- [x] 2.1 在 `App.tsx` 中定义 `ViewState` 类型和 `useState` 状态管理
- [x] 2.2 根据视图状态条件渲染 `ChinaMap` 或 `ProvinceMap`

## 3. 面包屑导航

- [x] 3.1 创建 `src/components/BreadcrumbNav.tsx`
- [x] 3.2 在省份视图下显示面包屑，点击返回全国视图

## 4. 省份地图组件

- [x] 4.1 创建 `src/components/ProvinceMap.tsx`，渲染省份地图
- [x] 4.2 实现城市高亮和脉冲动效
- [x] 4.3 实现点击城市标记/取消标记

## 5. 修改全国地图点击行为

- [x] 5.1 修改 `ChinaMap` 点击事件，触发视图切换 + 标记

## 6. 验证

- [x] 6.1 运行 `pnpm build` 验证编译通过
- [x] 6.2 浏览器验证：点击省份下钻、点击城市标记、面包屑返回