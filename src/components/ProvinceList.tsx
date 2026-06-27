import { useMemo } from 'react'
import { getProvinceTree } from '../data/chinaData'
import { useVisited } from '../context/VisitedContext'
import type { ProvinceStatus } from '../hooks/useVisitedPlaces'
import CityList from './CityList'

const STATUS_DOT: Record<ProvinceStatus, string> = {
  all: 'bg-emerald-500',
  partial: 'bg-amber-500',
  none: 'bg-gray-300 dark:bg-gray-600',
}

interface ProvinceListProps {
  expandedProvince: string | null
  onToggleProvince: (code: string) => void
}

export default function ProvinceList({
  expandedProvince,
  onToggleProvince,
}: ProvinceListProps) {
  const { visitedData, getProvinceStatus } = useVisited()

  const sortedProvinces = useMemo(() => {
    const tree = getProvinceTree()
    return tree
      .map((p) => {
        const status = getProvinceStatus(p.code)
        const visitedCount = visitedData.visitedCities[p.code]?.length ?? 0
        return { ...p, status, visitedCount, totalCities: p.cities.length }
      })
      .sort((a, b) => {
        if (b.visitedCount !== a.visitedCount) return b.visitedCount - a.visitedCount
        return a.name.localeCompare(b.name, 'zh')
      })
  }, [visitedData, getProvinceStatus])

  return (
    <div className="flex-1 overflow-y-auto">
      {sortedProvinces.map((p) => {
        const isExpanded = expandedProvince === p.code

        return (
          <div key={p.code}>
            <button
              onClick={() => onToggleProvince(p.code)}
              className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors text-left ${
                isExpanded ? 'bg-gray-100 dark:bg-gray-800/30' : ''
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${STATUS_DOT[p.status]}`}
              />
              <span className="text-sm text-gray-700 dark:text-gray-200 flex-1 truncate">
                {p.name}
              </span>
              <span className="text-xs text-gray-500">
                {p.visitedCount}/{p.totalCities}
              </span>
              <svg
                className={`w-3.5 h-3.5 text-gray-500 transition-transform ${
                  isExpanded ? 'rotate-90' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
            {isExpanded && (
              <CityList provinceCode={p.code} cities={p.cities} />
            )}
          </div>
        )
      })}
    </div>
  )
}