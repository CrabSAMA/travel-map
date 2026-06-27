## MODIFIED Requirements

### Requirement: 已去过城市高亮

系统 SHALL 在省份地图中，仅通过 geo 组件的 `regions` 配置来控制城市颜色。series 中 SHALL NOT 包含 `data` 数组。`ReactEChartsCore` SHALL 设置 `notMerge: true`，确保每次渲染完全替换 option 而非合并，防止 ECharts 内部 emphasis/选中状态残留导致颜色异常。

#### Scenario: 已去过城市高亮

**WHEN** 用户已标记"深圳市"为去过，进入广东省地图
**THEN** 深圳市区域以绿色渲染，其他所有未标记城市以默认灰色渲染，不出现黄色或其他异常颜色

#### Scenario: 点击切换城市状态

**WHEN** 用户在省份地图中点击某城市
**THEN** 该城市在绿色（已去过）和默认灰色（未去过）之间切换，颜色变化即时生效

#### Scenario: 连续点击无残留

**WHEN** 用户连续点击多个城市切换状态
**THEN** 每次点击后城市颜色立即正确显示，上一次点击的城市不受影响，不出现黄色