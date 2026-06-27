## MODIFIED Requirements

### Requirement: 省份数据查询
系统 SHALL 提供 `getAllProvinces()` 函数，从构建时生成的 `chinaData.json` 读取数据，返回中国全部 31 个省/自治区/直辖市的列表，每项包含 `code` 和 `name` 字段。

#### Scenario: 获取全部省份
- **WHEN** 调用 `getAllProvinces()`
- **THEN** 返回 31 个省份对象，包含 `{ code: "11", name: "北京市" }` 等

### Requirement: 城市数据查询
系统 SHALL 提供 `getCitiesByProvince(provinceCode)` 函数，从构建时生成的 `chinaData.json` 读取数据，根据省份代码返回该省下所有城市列表。

#### Scenario: 按省份获取城市
- **WHEN** 调用 `getCitiesByProvince("11")`
- **THEN** 返回北京市下所有城市列表，每项包含 `code`、`name`、`provinceCode`

#### Scenario: 无效省份代码
- **WHEN** 调用 `getCitiesByProvince("invalid")`
- **THEN** 返回空数组 `[]`