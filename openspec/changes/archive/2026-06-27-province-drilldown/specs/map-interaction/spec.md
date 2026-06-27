## MODIFIED Requirements

### Requirement: 点击省份标记
系统 SHALL 支持点击地图上的省份来切换该省份的"去过"状态，点击后调用 `toggleProvince`。**新增：** 在全国视图下，点击省份时同时触发下钻切换到省份视图。

#### Scenario: 标记未去过省份并下钻
- **WHEN** 用户点击未标记的"四川省"
- **THEN** 四川省变为高亮色，且视图切换到四川省地图

#### Scenario: 取消已标记省份
- **WHEN** 用户点击已标记的"四川省"
- **THEN** 四川省恢复默认浅色，视图切换到四川省地图

## ADDED Requirements

### Requirement: 点击城市标记
系统 SHALL 在省份视图下支持点击城市区域来切换该城市的"去过"状态，点击后调用 `toggleCity`。

#### Scenario: 标记未去过城市
- **WHEN** 用户在广东省地图上点击"深圳市"
- **THEN** 深圳市变为高亮色，`visitedData.visitedCities["44"]` 包含深圳代码

#### Scenario: 取消已标记城市
- **WHEN** 用户在广东省地图上点击已标记的"深圳市"
- **THEN** 深圳市恢复默认色，`visitedData.visitedCities["44"]` 不再包含深圳代码