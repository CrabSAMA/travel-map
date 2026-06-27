## Why

4 个体验问题需要修复：缺少主题切换、无数据省份异常变色、滚动条风格不协调、省份下钻后页面溢出。

## What Changes

- 新增深色/浅色主题切换，自动检测系统偏好，支持手动切换
- 修复台湾、香港、澳门、南海诸岛等无数据省份在三态计算中的异常
- 自定义滚动条样式适配深色主题
- 修复省份下钻后面包屑导航导致的高度溢出

## Capabilities

### New Capabilities

- `theme-switcher`：深色/浅色主题切换，支持系统偏好检测和手动切换

### Modified Capabilities

- `province-progress-derivation`：无数据省份始终返回 'none' 状态
- `sidebar-panel`：修复高度溢出，自定义滚动条

## Impact

- 修改：`App.tsx`、`ChinaMap.tsx`、`Sidebar.tsx`、`index.css`
- 新增：`src/context/ThemeContext.tsx`