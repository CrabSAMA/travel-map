## ADDED Requirements

### Requirement: 城市名称双向匹配

`getCityCodeByName` 函数 SHALL 支持双向名称匹配：当 geoJSON 城市名与 chinaData 城市名因"市"字后缀差异导致不匹配时，函数 SHALL 同时尝试 `c.name === cityName`、`c.name === cityName + '市'`、以及 `c.name + '市' === cityName` 三种匹配方式。

#### Scenario: geoJSON 名称带"市"后缀

**WHEN** geoJSON 中城市名称为"广州市"（带"市"），chinaData 中为"广州"（不带"市"）
**THEN** `getCityCodeByName` 返回该城市的正确 code

#### Scenario: geoJSON 名称不带"市"后缀

**WHEN** geoJSON 中城市名称为"广州"（不带"市"），chinaData 中为"广州市"（带"市"）
**THEN** `getCityCodeByName` 返回该城市的正确 code