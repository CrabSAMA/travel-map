## ADDED Requirements

### Requirement: 省份高亮显示
系统 SHALL 根据 `VisitedContext` 中的已选数据，将已去过省份以高亮色（如绿色/蓝色）显示，未去过省份以浅色显示。

#### Scenario: 已去过省份高亮
- **WHEN** 用户已标记"广东省"为去过
- **THEN** 地图上广东省区域以高亮色渲染，与其他未标记省份有明显视觉区分

#### Scenario: 所有省份未标记
- **WHEN** 用户未标记任何省份
- **THEN** 所有省份以默认浅色渲染

### Requirement: 点击省份标记
系统 SHALL 支持点击地图上的省份来切换该省份的"去过"状态，点击后调用 `toggleProvince`。

#### Scenario: 标记未去过省份
- **WHEN** 用户点击未标记的"四川省"
- **THEN** 四川省变为高亮色，`visitedData.visitedProvinces` 包含对应代码

#### Scenario: 取消已标记省份
- **WHEN** 用户点击已标记的"四川省"
- **THEN** 四川省恢复默认浅色，`visitedData.visitedProvinces` 不再包含对应代码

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