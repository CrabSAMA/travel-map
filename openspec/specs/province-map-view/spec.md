# province-map-view Specification

## Purpose
TBD - created by archiving change province-drilldown. Update Purpose after archive.
## Requirements
### Requirement: 省份地图渲染
系统 SHALL 在用户点击全国地图上的省份后，切换到该省份的详细地图，使用该省份的 GeoJSON 数据渲染城市级行政区划。

#### Scenario: 点击省份后显示省份地图
- **WHEN** 用户在全国地图上点击"广东省"
- **THEN** 地图切换为广东省详细地图，显示广东省下所有城市轮廓

#### Scenario: 省份地图城市标注
- **WHEN** 省份地图渲染完成
- **THEN** 每个城市区域显示城市名称标签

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

### Requirement: 省份地图动效

省份下钻地图（ProvinceMap）中，已访问城市的标记 SHALL 仅使用绿色填充（`#10b981`）表示，不添加波纹脉冲动效（effectScatter）。城市状态为二元：已去过显示绿色，未去过显示默认灰色。

#### Scenario: 城市无脉冲动效

**WHEN** 省份地图中存在已去过城市
**THEN** 已去过城市区域以绿色填充渲染，无脉冲波纹动画

### Requirement: 响应式省份地图
系统 SHALL 使省份地图自适应容器尺寸，支持窗口缩放。

#### Scenario: 窗口缩放
- **WHEN** 用户在省份地图视图下调整浏览器窗口大小
- **THEN** 省份地图自动适应新尺寸

