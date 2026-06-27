# china-map-render Specification

## Purpose
TBD - created by archiving change china-map. Update Purpose after archive.
## Requirements
### Requirement: 中国地图渲染
系统 SHALL 使用 ECharts 的 Map 图表类型，以中国 GeoJSON 数据渲染中国地图，所有 34 个省级行政区正确显示。

#### Scenario: 地图正常渲染
- **WHEN** 用户打开应用
- **THEN** 页面中显示中国地图，包含所有省份轮廓

### Requirement: 省份名称到代码映射
系统 SHALL 提供 `getProvinceCodeByName(name)` 函数，将 GeoJSON 中的省份名称（如"广东"）映射为 china-division 的省份代码（如"44"），支持去除"省""市""自治区"等后缀的模糊匹配。

#### Scenario: 名称匹配成功
- **WHEN** 调用 `getProvinceCodeByName("广东")`
- **THEN** 返回 `"44"`

#### Scenario: 带后缀名称匹配
- **WHEN** 调用 `getProvinceCodeByName("广东省")`
- **THEN** 返回 `"44"`

### Requirement: 响应式地图尺寸
系统 SHALL 使地图容器自适应父容器尺寸，在窗口大小变化时自动调整。

#### Scenario: 窗口缩放
- **WHEN** 用户调整浏览器窗口大小
- **THEN** 地图自动适应新尺寸，无明显变形或溢出

