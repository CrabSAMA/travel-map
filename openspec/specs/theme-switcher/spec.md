# theme-switcher Specification

## Purpose
TBD - created by archiving change fix-polish-issues. Update Purpose after archive.
## Requirements
### Requirement: 系统主题检测
系统 SHALL 在首次加载时通过 `matchMedia('(prefers-color-scheme: dark)')` 检测用户系统主题偏好，自动设置为深色或浅色模式。

#### Scenario: 系统偏好深色
- **WHEN** 用户系统设置为深色模式，首次打开应用
- **THEN** 应用以深色主题渲染

#### Scenario: 系统偏好浅色
- **WHEN** 用户系统设置为浅色模式，首次打开应用
- **THEN** 应用以浅色主题渲染

### Requirement: 手动主题切换
系统 SHALL 在 Header 中提供主题切换按钮，用户点击可在深色/浅色之间切换，选择覆盖系统偏好。

#### Scenario: 手动切换主题
- **WHEN** 用户在深色模式下点击主题切换按钮
- **THEN** 应用切换为浅色模式，按钮图标更新为太阳图标

### Requirement: 主题持久化
系统 SHALL 将用户手动选择的主题偏好存储到 localStorage，下次访问时优先使用存储的偏好。

#### Scenario: 主题偏好持久化
- **WHEN** 用户手动切换到浅色模式后刷新页面
- **THEN** 应用仍以浅色模式渲染

