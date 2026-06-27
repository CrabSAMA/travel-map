---
name: openspec-english-headers
description: OpenSpec 工具要求使用英文 header 进行解析和校验，内容可以使用中文
metadata:
  type: project
---

OpenSpec CLI 工具（`openspec validate`、`openspec archive`）在解析规格文件时，依赖特定的英文 header 来进行 delta 解析和校验。

**必须使用的英文 header：**

| 文件 | 必须使用的英文 header | 说明 |
|------|----------------------|------|
| proposal.md | `## Why`、`## What Changes`、`## Capabilities`、`## Impact` | 提案文件的核心结构 |
| spec.md | `## ADDED Requirements` / `## MODIFIED Requirements` / `## REMOVED Requirements` | Delta 操作标识 |
| spec.md | `### Requirement: <name>` | 需求标题格式 |
| spec.md | `#### Scenario: <name>` | 场景标题（必须 4 个 `#`） |
| spec.md | `**WHEN**` / `**THEN**` | 场景描述格式 |
| spec.md | `SHALL` / `MUST` | 需求描述中必须包含规范性关键词 |

**Why:** OpenSpec 的 `archive` 命令在归档时会解析 spec.md 中的 delta header（ADDED/MODIFIED/REMOVED），然后将变更合并到 `openspec/specs/` 主规格中。如果 header 不是英文，解析会失败，归档也会中止。

**How to apply:** 编写 OpenSpec 规格文件时，header 和结构关键词必须使用英文，但描述内容（标题、说明文字）可以使用中文。例如：`### Requirement: 用户登录功能` 是合法的，但 `### 需求：用户登录功能` 会导致解析失败。