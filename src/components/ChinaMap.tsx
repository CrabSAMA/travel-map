import { useMemo } from 'react'
import ReactEChartsCore from 'echarts-for-react'
import * as echarts from 'echarts/core'
import { MapChart, EffectScatterChart } from 'echarts/charts'
import { TooltipComponent, VisualMapComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { EChartsOption } from 'echarts'
import { China, getProvinceCodeByName } from '../data/mapData'
import { useVisited } from '../context/VisitedContext'
import { useTheme } from '../context/ThemeContext'
import type { ProvinceStatus } from '../hooks/useVisitedPlaces'

echarts.use([
  MapChart,
  TooltipComponent,
  VisualMapComponent,
  EffectScatterChart,
  CanvasRenderer,
])

echarts.registerMap('china', China as never)

const COLOR_ALL = '#10b981'
const COLOR_PARTIAL = '#f59e0b'

const STATUS_LABEL: Record<ProvinceStatus, string> = {
  all: '全部去过',
  partial: '部分去过',
  none: '未去过',
}

interface ChinaMapProps {
  onProvinceClick: (code: string, name: string) => void
}

export default function ChinaMap({ onProvinceClick }: ChinaMapProps) {
  const { getProvinceStatus } = useVisited()
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const COLOR_NONE = isDark ? '#374151' : '#e5e7eb'
  const BORDER_COLOR = isDark ? '#1f2937' : '#d1d5db'
  const EMPHASIS_COLOR = isDark ? '#4b5563' : '#d1d5db'

  const option: EChartsOption = useMemo(() => {
    const provinces = China.features.map((f) => {
      const name = f.properties.name
      const code = getProvinceCodeByName(name)
      const status: ProvinceStatus = code ? getProvinceStatus(code) : 'none'
      const color =
        status === 'all'
          ? COLOR_ALL
          : status === 'partial'
            ? COLOR_PARTIAL
            : COLOR_NONE
      return { name, code, status, color }
    })

    const allVisited = provinces.filter((p) => p.status === 'all')
    const partialVisited = provinces.filter((p) => p.status === 'partial')

    return {
      tooltip: {
        trigger: 'item',
        formatter: (params: unknown) => {
          const p = params as { name: string }
          const prov = provinces.find((pr) => pr.name === p.name)
          const label = prov ? STATUS_LABEL[prov.status] : '未去过'
          return `${p.name}<br/>${label}`
        },
      },
      geo: {
        map: 'china',
        roam: false,
        zoom: 1.2,
        center: [104.5, 36],
        itemStyle: {
          areaColor: COLOR_NONE,
          borderColor: BORDER_COLOR,
          borderWidth: 0.5,
        },
        emphasis: {
          label: { show: true, color: '#fff' },
          itemStyle: { areaColor: EMPHASIS_COLOR },
        },
        regions: provinces
          .filter((p) => p.status !== 'none')
          .map((p) => ({
            name: p.name,
            itemStyle: { areaColor: p.color },
            emphasis: {
              itemStyle: {
                areaColor:
                  p.status === 'all' ? '#34d399' : '#fbbf24',
              },
            },
          })),
      },
      series: [
        {
          type: 'map',
          map: 'china',
          geoIndex: 0,
          data: provinces.map((p) => ({
            name: p.name,
            value: p.status === 'all' ? 2 : p.status === 'partial' ? 1 : 0,
          })),
        },
        {
          type: 'effectScatter',
          coordinateSystem: 'geo',
          data: allVisited
            .map((p) => {
              const feature = China.features.find(
                (f) => f.properties.name === p.name
              )
              return {
                name: p.name,
                value: feature?.properties.cp
                  ? [...feature.properties.cp]
                  : [0, 0],
              }
            })
            .filter((d) => d.value[0] !== 0 || d.value[1] !== 0),
          symbolSize: 8,
          showEffectOn: 'render',
          rippleEffect: {
            brushType: 'stroke',
            scale: 3,
            period: 4,
          },
          itemStyle: { color: '#34d399' },
          zlevel: 1,
        },
        {
          type: 'effectScatter',
          coordinateSystem: 'geo',
          data: partialVisited
            .map((p) => {
              const feature = China.features.find(
                (f) => f.properties.name === p.name
              )
              return {
                name: p.name,
                value: feature?.properties.cp
                  ? [...feature.properties.cp]
                  : [0, 0],
              }
            })
            .filter((d) => d.value[0] !== 0 || d.value[1] !== 0),
          symbolSize: 5,
          showEffectOn: 'render',
          rippleEffect: {
            brushType: 'stroke',
            scale: 2,
            period: 5,
          },
          itemStyle: { color: '#fbbf24' },
          zlevel: 1,
        },
      ],
    }
  }, [getProvinceStatus, isDark])

  const onEvents = useMemo(
    () => ({
      click: (params: { name: string }) => {
        const code = getProvinceCodeByName(params.name)
        if (code) {
          onProvinceClick(code, params.name)
        }
      },
    }),
    [onProvinceClick]
  )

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