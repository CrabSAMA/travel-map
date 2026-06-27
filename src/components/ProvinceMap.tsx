import { useMemo } from 'react'
import ReactEChartsCore from 'echarts-for-react'
import * as echarts from 'echarts/core'
import { MapChart } from 'echarts/charts'
import { TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { EChartsOption } from 'echarts'
import { getProvinceGeoJSON, getCityCodeByName } from '../data/mapData'
import { getCitiesByProvince } from '../data/chinaData'
import { useVisited } from '../context/VisitedContext'
import { useTheme } from '../context/ThemeContext'

echarts.use([MapChart, TooltipComponent, CanvasRenderer])

const VISITED_COLOR = '#10b981'

interface ProvinceMapProps {
  provinceName: string
  provinceCode: string
}

export default function ProvinceMap({
  provinceName,
  provinceCode,
}: ProvinceMapProps) {
  const { visitedData, toggleCity } = useVisited()
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const DEFAULT_COLOR = isDark ? '#374151' : '#e5e7eb'
  const BORDER_COLOR = isDark ? '#1f2937' : '#d1d5db'
  const EMPHASIS_COLOR = isDark ? '#4b5563' : '#d1d5db'

  const option: EChartsOption = useMemo(() => {
    const geoJSON = getProvinceGeoJSON(provinceName)
    if (!geoJSON) return {}

    const mapName = `province-${provinceCode}`

    // Register map before rendering
    if (!echarts.getMap(mapName)) {
      echarts.registerMap(mapName, geoJSON as never)
    }

    const cities = getCitiesByProvince(provinceCode)

    return {
      tooltip: {
        trigger: 'item',
        formatter: (params: unknown) => {
          const p = params as { name: string }
          const code = getCityCodeByName(provinceCode, p.name)
          const isVisited = code
            ? visitedData.visitedCities[provinceCode]?.includes(code)
            : false
          return `${p.name}<br/>${isVisited ? '已去过' : '未去过'}`
        },
      },
      geo: {
        map: mapName,
        roam: false,
        itemStyle: {
          areaColor: DEFAULT_COLOR,
          borderColor: BORDER_COLOR,
          borderWidth: 0.5,
        },
        emphasis: {
          label: { show: true, color: '#fff', fontSize: 10 },
          itemStyle: { areaColor: EMPHASIS_COLOR },
        },
        regions: geoJSON.features
          .filter((f) => {
            const code = getCityCodeByName(provinceCode, f.properties.name)
            return code && visitedData.visitedCities[provinceCode]?.includes(code)
          })
          .map((f) => ({
            name: f.properties.name,
            itemStyle: { areaColor: VISITED_COLOR },
            emphasis: { itemStyle: { areaColor: '#34d399' } },
          })),
      },
      series: [
        {
          type: 'map',
          map: mapName,
          geoIndex: 0,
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
        },
      ],
    }
  }, [provinceName, provinceCode, visitedData, isDark])

  const onEvents = useMemo(
    () => ({
      click: (params: { name: string }) => {
        const code = getCityCodeByName(provinceCode, params.name)
        if (code) {
          toggleCity(provinceCode, code)
        }
      },
    }),
    [provinceCode, toggleCity]
  )

  const geoJSON = getProvinceGeoJSON(provinceName)
  if (!geoJSON) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        该省份地图数据暂不可用
      </div>
    )
  }

  return (
    <div className="w-full h-full">
      <ReactEChartsCore
        echarts={echarts}
        option={option}
        style={{ width: '100%', height: '100%' }}
        onEvents={onEvents}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  )
}