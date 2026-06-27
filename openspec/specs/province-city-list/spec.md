# province-city-list Specification

## Purpose
TBD - created by archiving change sidebar-responsive. Update Purpose after archive.
## Requirements
### Requirement: 省份列表展示
系统 SHALL 在侧边栏中展示所有省份列表，每个省份显示名称、三态进度指示器（绿/琥珀/灰圆点）和已去过城市数/总数。

#### Scenario: 省份列表渲染
- **WHEN** 侧边栏渲染
- **THEN** 显示 31 个省份条目，每个条目包含名称、进度圆点和计数

#### Scenario: 省份进度显示
- **WHEN** 广东省有 21 个城市，用户标记了 5 个
- **THEN** 广东省条目显示琥珀色圆点，文字"5/21"

### Requirement: 省份展开/折叠
系统 SHALL 支持点击省份条目展开该省的城市列表，再次点击折叠。

#### Scenario: 展开省份
- **WHEN** 用户点击"广东省"
- **THEN** 广东省下方展开城市列表，显示所有 21 个城市

### Requirement: 城市列表勾选
系统 SHALL 在城市列表中为每个城市显示勾选框，已去过城市为勾选状态，点击切换。

#### Scenario: 勾选城市
- **WHEN** 用户点击"深圳市"旁的勾选框
- **THEN** 深圳市被标记为已去过，勾选框变为选中状态，省份进度更新

#### Scenario: 取消勾选
- **WHEN** 用户点击已勾选的"深圳市"
- **THEN** 深圳市取消标记，勾选框取消选中，省份进度更新

### Requirement: 下钻时自动展开
系统 SHALL 在用户点击地图省份下钻时，自动在侧边栏中展开对应省份。

#### Scenario: 下钻联动展开
- **WHEN** 用户在全国地图上点击"广东省"
- **THEN** 侧边栏自动展开广东省城市列表，并滚动到可见位置

