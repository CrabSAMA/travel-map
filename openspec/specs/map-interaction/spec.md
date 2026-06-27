# map-interaction Specification

## Purpose
TBD - created by archiving change china-map. Update Purpose after archive.
## Requirements
### Requirement: 省份高亮显示
系统 SHALL 根据城市推导的省份状态，以三种颜色显示：全部去过为绿色（#10b981），部分去过为琥珀色（#f59e0b），未去过为灰色（#374151）。

#### Scenario: 三态颜色显示
- **WHEN** 广东省全部城市去过、湖南省部分城市去过、湖北省无城市去过
- **THEN** 广东省为绿色、湖南省为琥珀色、湖北省为灰色

### Requirement: 点击省份标记
系统 SHALL 在全国视图下点击省份时**仅触发下钻**切换到省份视图，不再同时标记省份状态。省份状态完全由城市去过状态推导。

#### Scenario: 点击省份下钻
- **WHEN** 用户点击"四川省"
- **THEN** 视图切换到四川省地图，四川省不改变任何标记状态

### Requirement: 脉冲动画效果
系统 SHALL 为已去过省份添加呼吸灯式脉冲动画，通过 ECharts 的 `emphasis` 或自定义 `effect` 实现。

#### Scenario: 脉流动效可见
- **WHEN** 地图上存在已去过省份
- **THEN** 已去过省份区域呈现周期性明暗变化或光晕效果

### Requirement: 悬停提示
系统 SHALL 在用户鼠标悬停省份时显示 tooltip，包含省份名称和"已去过"/"未去过"状态。

#### Scenario: 悬停显示名称
- **WHEN** 用户鼠标悬停在"浙江省"上
- **THEN** tooltip 显示"浙江省"及当前访问状态

### Requirement: 点击城市标记
系统 SHALL 在省份视图下支持点击城市区域来切换该城市的"去过"状态，点击后调用 `toggleCity`。

#### Scenario: 标记未去过城市
- **WHEN** 用户在广东省地图上点击"深圳市"
- **THEN** 深圳市变为高亮色，`visitedData.visitedCities["44"]` 包含深圳代码

#### Scenario: 取消已标记城市
- **WHEN** 用户在广东省地图上点击已标记的"深圳市"
- **THEN** 深圳市恢复默认色，`visitedData.visitedCities["44"]` 不再包含深圳代码

