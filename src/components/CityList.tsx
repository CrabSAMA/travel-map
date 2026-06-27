import { useVisited } from '../context/VisitedContext'
import type { City } from '../data/chinaData'

interface CityListProps {
  provinceCode: string
  cities: City[]
}

export default function CityList({ provinceCode, cities }: CityListProps) {
  const { isCityVisited, toggleCity } = useVisited()

  return (
    <div className="pl-5 pr-2 pb-2">
      {cities.map((city) => {
        const visited = isCityVisited(provinceCode, city.code)
        return (
          <label
            key={city.code}
            className="flex items-center gap-2 py-1 px-1 rounded cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors"
          >
            <input
              type="checkbox"
              checked={visited}
              onChange={() => toggleCity(provinceCode, city.code)}
              className="w-3.5 h-3.5 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-emerald-500 focus:ring-emerald-500 focus:ring-1 cursor-pointer"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300 select-none">{city.name}</span>
          </label>
        )
      })}
    </div>
  )
}