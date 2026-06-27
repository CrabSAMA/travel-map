# china-data-source Specification

## Purpose
TBD - created by archiving change data-layer. Update Purpose after archive.
## Requirements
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

### Requirement: 省份-城市树形结构
系统 SHALL 提供 `getProvinceTree()` 函数，返回完整的省份-城市树形结构，便于侧边栏直接渲染。

#### Scenario: 获取树形数据
- **WHEN** 调用 `getProvinceTree()`
- **THEN** 返回 31 个节点，每个节点包含 `code`、`name`、`cities` 数组，其中台湾省等无下属城市的节点 `cities` 为空数组

### Requirement: TypeScript 类型定义
系统 SHALL 导出 `Province`、`City`、`ProvinceTreeNode` 等 TypeScript 类型，确保所有消费方获得类型安全的数据。

#### Scenario: 类型导入
- **WHEN** 组件 `import { Province, City } from '@/data/chinaData'`
- **THEN** 类型解析成功，编辑器提供智能提示

### Requirement: 城市名称双向匹配

`getCityCodeByName` 函数 SHALL 支持双向名称匹配：当 geoJSON 城市名与 chinaData 城市名因"市"字后缀差异导致不匹配时，函数 SHALL 同时尝试 `c.name === cityName`、`c.name === cityName + '市'`、以及 `c.name + '市' === cityName` 三种匹配方式。

#### Scenario: geoJSON 名称带"市"后缀

**WHEN** geoJSON 中城市名称为"广州市"（带"市"），chinaData 中为"广州"（不带"市"）
**THEN** `getCityCodeByName` 返回该城市的正确 code

#### Scenario: geoJSON 名称不带"市"后缀

**WHEN** geoJSON 中城市名称为"广州"（不带"市"），chinaData 中为"广州市"（带"市"）
**THEN** `getCityCodeByName` 返回该城市的正确 code

