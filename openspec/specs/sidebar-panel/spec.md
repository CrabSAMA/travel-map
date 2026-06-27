# sidebar-panel Specification

## Purpose
TBD - created by archiving change sidebar-responsive. Update Purpose after archive.
## Requirements
### Requirement: PC 端侧边栏
系统 SHALL 在 PC 端（≥768px）显示左侧固定侧边栏，宽度 320px，高度自适应父容器，不溢出。侧边栏滚动条 SHALL 使用自定义样式，与页面深色主题协调。

#### Scenario: 侧边栏高度自适应
- **WHEN** 面包屑导航可见（省份视图）或不可见（全国视图）
- **THEN** 侧边栏高度始终填满可用空间，不产生页面级滚动条

#### Scenario: 自定义滚动条
- **WHEN** 侧边栏内容超出可视区域
- **THEN** 滚动条显示为深色细条样式，与深色主题协调

### Requirement: 移动端底部抽屉
系统 SHALL 在移动端（<768px）将侧边栏改为底部抽屉式面板，支持点击触发按钮展开/收起。

#### Scenario: 移动端默认收起
- **WHEN** 视口宽度 < 768px
- **THEN** 地图全屏显示，底部显示"展开列表"按钮

#### Scenario: 移动端展开
- **WHEN** 用户点击"展开列表"按钮
- **THEN** 底部面板向上滑出，显示省份和城市列表，地图上方可见

### Requirement: 侧边栏内容滚动
系统 SHALL 使侧边栏内容区域可滚动，省份列表过长时不影响地图交互。

#### Scenario: 列表滚动
- **WHEN** 省份列表超过侧边栏高度
- **THEN** 侧边栏内部可垂直滚动，地图区域不受影响

### Requirement: 侧边栏省份名称文字颜色

侧边栏省份列表中的省份名称 SHALL 在浅色模式下使用深色文字（`text-gray-700`），在深色模式下使用浅色文字（`text-gray-200`），确保在两种主题下都清晰可读。

#### Scenario: 浅色模式下省份名称可见

**WHEN** 用户处于浅色模式
**THEN** 省份名称文字颜色为深灰色 `text-gray-700`，在浅色背景上清晰可见

#### Scenario: 深色模式下省份名称可见

**WHEN** 用户处于深色模式
**THEN** 省份名称文字颜色为浅灰色 `text-gray-200`，在深色背景上清晰可见

