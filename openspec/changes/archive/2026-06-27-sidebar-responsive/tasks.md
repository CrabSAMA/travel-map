## 1. 侧边栏组件

- [x] 1.1 创建 `src/components/Sidebar.tsx`，PC 侧边栏 + 移动端抽屉容器
- [x] 1.2 创建 `src/components/ProvinceList.tsx`，省份列表（三态进度 + 展开/折叠）
- [x] 1.3 创建 `src/components/CityList.tsx`，城市列表（勾选框）

## 2. 联动逻辑

- [x] 2.1 在 `App.tsx` 中管理 `expandedProvince` 状态
- [x] 2.2 `ChinaMap` 点击省份时回调给 App 更新 `expandedProvince`
- [x] 2.3 `ProvinceMap` 点击城市时回调给 App 更新 `expandedProvince`
- [x] 2.4 侧边栏勾选城市联动地图（通过 Context 自动同步）

## 3. 响应式布局

- [x] 3.1 重构 `App.tsx` 布局，PC 端左右分栏
- [x] 3.2 移动端底部抽屉面板实现
- [x] 3.3 添加展开/收起过渡动画

## 4. 统计和优化

- [x] 4.1 Header 中显示已去过城市统计
- [x] 4.2 省份列表按去过城市数量排序

## 5. 验证

- [x] 5.1 运行 `pnpm build` 验证编译通过
- [x] 5.2 PC 端验证：侧边栏、联动、三态进度
- [x] 5.3 移动端验证：抽屉面板、联动、响应式切换