## ADDED Requirements

### Requirement: 侧边栏省份名称文字颜色

侧边栏省份列表中的省份名称 SHALL 在浅色模式下使用深色文字（`text-gray-700`），在深色模式下使用浅色文字（`text-gray-200`），确保在两种主题下都清晰可读。

#### Scenario: 浅色模式下省份名称可见

**WHEN** 用户处于浅色模式
**THEN** 省份名称文字颜色为深灰色 `text-gray-700`，在浅色背景上清晰可见

#### Scenario: 深色模式下省份名称可见

**WHEN** 用户处于深色模式
**THEN** 省份名称文字颜色为浅灰色 `text-gray-200`，在深色背景上清晰可见