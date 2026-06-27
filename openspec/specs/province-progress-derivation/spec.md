# province-progress-derivation Specification

## Purpose
TBD - created by archiving change fix-province-toggle. Update Purpose after archive.
## Requirements
### Requirement: 省份去过状态由城市推导
系统 SHALL 根据该省份下已去过城市数量，自动计算省份状态。对于无城市数据的地区（如台湾、香港、澳门、南海诸岛），始终返回"未去过"状态，不参与三态计算。

#### Scenario: 无数据省份始终未去过
- **WHEN** 渲染台湾、香港、澳门、南海诸岛等无城市数据的地区
- **THEN** 这些地区始终显示为灰色（未去过），不显示琥珀色或绿色

#### Scenario: 全部去过
- **WHEN** 广东省有 21 个城市，用户在 `visitedCities["44"]` 中标记了全部 21 个
- **THEN** 该省份状态为"全部去过"，地图上显示绿色

#### Scenario: 部分去过
- **WHEN** 广东省有 21 个城市，用户标记了 3 个
- **THEN** 该省份状态为"部分去过"，地图上显示琥珀色

#### Scenario: 未去过
- **WHEN** 广东省有 21 个城市，用户未标记任何城市
- **THEN** 该省份状态为"未去过"，地图上显示灰色

### Requirement: 省份状态实时更新
系统 SHALL 在每次 toggle 城市后，自动重新计算对应省份的状态，无需手动刷新。

#### Scenario: 标记城市后省份状态变化
- **WHEN** 用户在广东省地图上标记第一个城市
- **THEN** 返回全国视图后，广东省颜色从灰色变为琥珀色

