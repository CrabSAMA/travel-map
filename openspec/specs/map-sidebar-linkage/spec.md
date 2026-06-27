# map-sidebar-linkage Specification

## Purpose
TBD - created by archiving change sidebar-responsive. Update Purpose after archive.
## Requirements
### Requirement: 地图点击联动侧边栏
系统 SHALL 在全国地图或省份地图点击区域时，通知侧边栏展开对应省份或滚动到对应城市。

#### Scenario: 全国地图点击联动
- **WHEN** 用户在全国地图上点击"广东省"
- **THEN** 侧边栏自动展开广东省城市列表

#### Scenario: 省份地图点击联动
- **WHEN** 用户在广东省地图上点击"深圳市"
- **THEN** 侧边栏滚动到深圳市条目并短暂高亮

### Requirement: 侧边栏勾选联动地图
系统 SHALL 在侧边栏中勾选/取消城市时，地图实时更新高亮状态。

#### Scenario: 侧边栏勾选联动
- **WHEN** 用户在侧边栏中勾选"广州市"
- **THEN** 如果当前在广东省地图视图，广州市区域变为高亮色

