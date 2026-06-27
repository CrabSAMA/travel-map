# visited-persistence Specification

## Purpose
TBD - created by archiving change data-layer. Update Purpose after archive.
## Requirements
### Requirement: 已选数据存储结构
系统 SHALL 使用 `VisitedData` 接口定义存储结构，包含 `visitedCities`（`Record<string, string[]>`，省份代码到城市代码数组的映射）。`visitedProvinces` 字段不再存储，改为从 `visitedCities` 实时派生。

#### Scenario: 数据结构正确
- **WHEN** 用户标记北京市和广东省广州市为"去过"
- **THEN** 存储数据为 `{ visitedCities: { "11": ["1101"], "44": ["4401"] } }`，省份状态由城市数据推导

### Requirement: localStorage 读写
系统 SHALL 通过 `useVisitedPlaces` hook 提供 `loadVisitedData()` 和 `saveVisitedData(data)` 函数，将数据持久化到 localStorage 的 `travel-map-visited` 键下。

#### Scenario: 首次加载
- **WHEN** 首次调用 `loadVisitedData()` 且 localStorage 中无数据
- **THEN** 返回 `{ visitedProvinces: [], visitedCities: {} }`

#### Scenario: 保存后加载
- **WHEN** 调用 `saveVisitedData(data)` 保存数据后，再调用 `loadVisitedData()`
- **THEN** 返回与保存数据一致的结果

### Requirement: localStorage 不可用降级
系统 SHALL 在 localStorage 不可用时（如浏览器无痕模式）降级为内存存储，并通过 console.warn 提示用户数据不会持久化。

#### Scenario: localStorage 被禁用
- **WHEN** 浏览器不支持 localStorage 或抛出 QuotaExceededError
- **THEN** 数据仍然可以正常读写，但页面刷新后丢失，控制台输出警告

### Requirement: React Context 全局状态
系统 SHALL 通过 `VisitedContext` 和 `VisitedProvider` 向所有子组件提供 `visitedData`、`toggleProvince`、`toggleCity`、`isProvinceVisited`、`isCityVisited` 等状态和操作方法。

#### Scenario: 切换省份标记
- **WHEN** 调用 `toggleProvince("11")` 且该省份未被标记
- **THEN** `visitedData.visitedProvinces` 包含 "11"，所有消费该 Context 的组件自动更新

#### Scenario: 切换城市标记
- **WHEN** 调用 `toggleCity("11", "1101")` 且该城市未被标记
- **THEN** `visitedData.visitedCities["11"]` 包含 "1101"

#### Scenario: 取消标记
- **WHEN** 调用 `toggleCity("11", "1101")` 且该城市已被标记
- **THEN** `visitedData.visitedCities["11"]` 不再包含 "1101"

### Requirement: 状态变更自动持久化
系统 SHALL 在每次调用 `toggleCity` 后自动将新状态保存到 localStorage。

#### Scenario: 自动保存
- **WHEN** 调用 `toggleCity("11", "1101")`
- **THEN** localStorage 中的 `travel-map-visited` 键值同步更新

