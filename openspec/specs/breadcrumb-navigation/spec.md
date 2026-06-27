# breadcrumb-navigation Specification

## Purpose
TBD - created by archiving change province-drilldown. Update Purpose after archive.
## Requirements
### Requirement: 面包屑导航显示
系统 SHALL 在省份视图下显示面包屑导航，格式为"全国 > 省份名"，点击"全国"返回全国地图。

#### Scenario: 面包屑显示
- **WHEN** 用户进入广东省地图
- **THEN** 页面顶部显示"全国 > 广东省"面包屑导航

#### Scenario: 点击返回全国
- **WHEN** 用户点击面包屑中的"全国"
- **THEN** 地图切换回全国视图，面包屑导航消失

### Requirement: 面包屑样式
系统 SHALL 使面包屑导航在视觉上清晰可辨，"全国"链接为可点击样式（下划线或不同颜色），当前省份为普通文本。

#### Scenario: 可点击样式
- **WHEN** 面包屑导航显示
- **THEN** "全国"文字为可点击链接样式，省份名称为普通文本

