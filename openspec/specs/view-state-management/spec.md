# view-state-management Specification

## Purpose
TBD - created by archiving change province-drilldown. Update Purpose after archive.
## Requirements
### Requirement: 视图状态管理
系统 SHALL 在 `App.tsx` 中管理当前视图状态，支持 `national`（全国）和 `province`（省份）两种视图，保存当前选中的省份代码和名称。**新增：** 下钻时通知侧边栏展开对应省份。

#### Scenario: 默认视图
- **WHEN** 用户首次打开应用
- **THEN** 显示全国地图视图，侧边栏省份列表处于折叠状态

#### Scenario: 切换到省份视图并联动侧边栏
- **WHEN** 用户在全国地图上点击"广东省"
- **THEN** 视图切换为省份视图，侧边栏自动展开广东省并高亮

#### Scenario: 返回全国视图
- **WHEN** 用户点击面包屑中的"全国"
- **THEN** 视图切换为全国视图，侧边栏保持当前展开状态

### Requirement: 视图切换时地图组件切换
系统 SHALL 根据当前视图状态，渲染 `ChinaMap`（全国视图）或 `ProvinceMap`（省份视图）。

#### Scenario: 全国视图渲染 ChinaMap
- **WHEN** 视图状态为 `national`
- **THEN** 渲染 ChinaMap 组件

#### Scenario: 省份视图渲染 ProvinceMap
- **WHEN** 视图状态为 `province`
- **THEN** 渲染 ProvinceMap 组件，传入省份代码和名称

