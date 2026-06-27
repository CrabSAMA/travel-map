## Why

侧边栏省份列表中，省份名称在浅色模式下使用了 `text-gray-200`（浅灰色），在白色/浅灰背景上几乎不可见，需要修复为在浅色模式下显示深色文字。

## What Changes

- 修改 `ProvinceList.tsx` 中省份名称的 CSS class，从 `text-gray-200` 改为 `text-gray-700 dark:text-gray-200`，确保浅色和深色模式下都清晰可见。