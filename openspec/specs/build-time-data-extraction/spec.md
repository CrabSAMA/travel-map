# build-time-data-extraction Specification

## Purpose
TBD - created by archiving change fix-data-source. Update Purpose after archive.
## Requirements
### Requirement: 构建时数据提取
系统 SHALL 在 `pnpm build` 之前自动运行 `scripts/extract-data.mjs`，从 `china-division` 提取省份/城市数据为 `src/data/chinaData.json`。

#### Scenario: 构建前自动提取
- **WHEN** 运行 `pnpm build`
- **THEN** `scripts/extract-data.mjs` 先执行，生成最新的 `chinaData.json`

#### Scenario: 提取脚本可独立运行
- **WHEN** 运行 `node scripts/extract-data.mjs`
- **THEN** 从 `china-division` 读取数据并写入 `src/data/chinaData.json`，格式包含 `provinces` 和 `cities` 数组

### Requirement: 构建产物不提交到仓库
系统 SHALL 将生成的 `src/data/chinaData.json` 加入 `.gitignore`，避免自动生成文件污染版本控制。

#### Scenario: JSON 文件被 git 忽略
- **WHEN** 运行 `git status`
- **THEN** `src/data/chinaData.json` 不出现在未跟踪文件列表中

