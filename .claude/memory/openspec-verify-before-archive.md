---
name: openspec-verify-before-archive
description: OpenSpec 变更必须在用户验证通过后才能归档，否则会污染 spec
metadata:
  type: feedback
---

OpenSpec 变更必须先由用户验证通过，确认修复有效后，才能执行 `openspec archive`。

**Why:** 在 `fix-province-map-yellow` 变更中，两次变更（`fix-province-map-effect`、`fix-province-map-yellow`）在未验证的情况下归档，结果都没有真正解决问题，却将错误的 requirement 写入了 spec。后续 `fix-echarts-option-merge` 虽然覆盖了错误，但 archive 中留下了无效变更记录。

**How to apply:** 任何 OpenSpec 变更实施后，先让用户验证功能是否正常。只有用户确认后，才能更新 tasks.md 并执行 `openspec archive`。如果用户说"不要急着归档"，就等待验证结果。