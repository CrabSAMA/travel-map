## ADDED Requirements

### Requirement: 视图状态管理
系统 SHALL 在 `App.tsx` 中管理当前视图状态，支持 `national`（全国）和 `province`（省份）两种视图，保存当前选中的省份代码和名称。

#### Scenario: 默认视图
- **WHEN** 用户首次打开应用
- **THEN** 显示全国地图视图

#### Scenario: 切换到省份视图
- **WHEN** 用户在全国地图上点击"广东省"
- **THEN** 视图状态切换为 `{ view: "province", provinceCode: "44", provinceName: "广东省" }`

#### Scenario: 返回全国视图
- **WHEN** 用户点击面包屑中的"全国"
- **THEN** 视图状态切换为 `{ view: "national" }`

### Requirement: 视图切换时地图组件切换
系统 SHALL 根据当前视图状态，渲染 `ChinaMap`（全国视图）或 `ProvinceMap`（省份视图）。

#### Scenario: 全国视图渲染 ChinaMap
- **WHEN** 视图状态为 `national`
- **THEN** 渲染 ChinaMap 组件

#### Scenario: 省份视图渲染 ProvinceMap
- **WHEN** 视图状态为 `province`
- **THEN** 渲染 ProvinceMap 组件，传入省份代码和名称