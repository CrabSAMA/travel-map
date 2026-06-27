# responsive-layout Specification

## Purpose
TBD - created by archiving change sidebar-responsive. Update Purpose after archive.
## Requirements
### Requirement: PC 布局
系统 SHALL 在视口宽度 ≥ 768px 时使用左右分栏布局：左侧 320px 侧边栏 + 右侧弹性地图区域。

#### Scenario: PC 分栏
- **WHEN** 视口宽度 1024px
- **THEN** 页面显示为左右两栏，侧边栏和地图同时可见

### Requirement: 移动端布局
系统 SHALL 在视口宽度 < 768px 时使用上下布局：地图全屏 + 底部抽屉面板。

#### Scenario: 移动端全屏地图
- **WHEN** 视口宽度 375px
- **THEN** 地图占据主要区域，底部显示面板触发按钮

### Requirement: 布局切换
系统 SHALL 在窗口大小变化跨越 768px 断点时，自动切换布局模式，无需页面刷新。

#### Scenario: 窗口缩放切换
- **WHEN** 用户将浏览器窗口从 800px 缩小到 600px
- **THEN** 布局自动从 PC 左右分栏切换为移动端上下布局

