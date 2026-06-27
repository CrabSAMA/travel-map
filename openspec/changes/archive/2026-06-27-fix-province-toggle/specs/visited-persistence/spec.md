## MODIFIED Requirements

### Requirement: 已选数据存储结构
系统 SHALL 使用 `VisitedData` 接口定义存储结构，包含 `visitedCities`（`Record<string, string[]>`，省份代码到城市代码数组的映射）。`visitedProvinces` 字段不再存储，改为从 `visitedCities` 实时派生。

#### Scenario: 数据结构正确
- **WHEN** 用户标记北京市和广东省广州市为"去过"
- **THEN** 存储数据为 `{ visitedCities: { "11": ["1101"], "44": ["4401"] } }`，省份状态由城市数据推导

### Requirement: 状态变更自动持久化
系统 SHALL 在每次调用 `toggleCity` 后自动将新状态保存到 localStorage。

#### Scenario: 自动保存
- **WHEN** 调用 `toggleCity("11", "1101")`
- **THEN** localStorage 中的 `travel-map-visited` 键值同步更新