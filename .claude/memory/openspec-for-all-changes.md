---
name: openspec-for-all-changes
description: 所有代码变更（包括 Bug 修复）都必须走 OpenSpec SDD 流程
metadata:
  type: feedback
---

任何代码变更，包括 Bug 修复、架构调整、配置变更，都必须走完整的 OpenSpec SDD 流程：`new change → proposal → specs → design → tasks → validate → implement → archive`。

**Why:** 用户明确要求 SDD 编程，所有变更需要可追溯。Bug 修复本质上也是"设计层面的变更"，跳过流程会导致规格文档和代码不一致，后续维护时无法从规格文件中了解变更历史。

**How to apply:** 遇到任何需要修改代码的问题时，先创建 OpenSpec change，再按流程执行。紧急修复可以先快速改代码让页面可用，但之后必须补上 OpenSpec 变更记录。

**关联：** [[openspec-english-headers]]