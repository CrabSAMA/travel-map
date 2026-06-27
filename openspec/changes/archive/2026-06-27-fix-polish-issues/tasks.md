## 1. 主题切换

- [x] 1.1 创建 `src/context/ThemeContext.tsx`，实现系统检测 + 手动切换 + localStorage 持久化
- [x] 1.2 在 `App.tsx` 中包裹 ThemeProvider，在 `<html>` 上切换 `dark` class
- [x] 1.3 Header 中添加主题切换按钮
- [x] 1.4 适配所有组件的浅色/深色样式

## 2. 无数据省份修复

- [x] 2.1 在 `getProvinceStatus` 中增加 `totalCities === 0` 判断，直接返回 'none'
- [x] 2.2 在 `ChinaMap` 中为无数据省份禁用点击事件

## 3. 滚动条样式

- [x] 3.1 在 `index.css` 中添加自定义滚动条 CSS

## 4. 高度溢出修复

- [x] 4.1 移除 Sidebar 固定高度，改用 flex 自适应
- [x] 4.2 确保地图容器高度正确

## 5. 验证

- [x] 5.1 运行 `pnpm build` 验证编译通过
- [x] 5.2 验证主题切换、无数据省份灰色、滚动条样式、无溢出