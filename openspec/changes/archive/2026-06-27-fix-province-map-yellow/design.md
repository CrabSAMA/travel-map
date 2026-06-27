在 `ProvinceMap.tsx` 的 series data 中，为每个数据项显式添加 `itemStyle`：

```tsx
data: cities.map((c) => {
  const isVisited = visitedData.visitedCities[provinceCode]?.includes(c.code)
  return {
    name: c.name,
    value: isVisited ? 1 : 0,
    itemStyle: {
      areaColor: isVisited ? VISITED_COLOR : DEFAULT_COLOR,
    },
  }
}),
```

这样 ECharts 直接使用显式颜色，不再依赖默认调色板进行视觉映射。