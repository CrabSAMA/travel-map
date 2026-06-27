import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import type { VisitedData, ProvinceStatus } from '../hooks/useVisitedPlaces'
import { loadVisitedData, saveVisitedData, getProvinceStatus } from '../hooks/useVisitedPlaces'
import { getCitiesByProvince } from '../data/chinaData'

interface VisitedContextValue {
  visitedData: VisitedData
  toggleCity: (provinceCode: string, cityCode: string) => void
  getProvinceStatus: (provinceCode: string) => ProvinceStatus
  isCityVisited: (provinceCode: string, cityCode: string) => boolean
}

type Action = {
  type: 'TOGGLE_CITY'
  provinceCode: string
  cityCode: string
}

function reducer(state: VisitedData, action: Action): VisitedData {
  switch (action.type) {
    case 'TOGGLE_CITY': {
      const cityList = state.visitedCities[action.provinceCode] ?? []
      const isVisited = cityList.includes(action.cityCode)
      const newCityList = isVisited
        ? cityList.filter((c) => c !== action.cityCode)
        : [...cityList, action.cityCode]

      return {
        visitedCities: {
          ...state.visitedCities,
          [action.provinceCode]: newCityList,
        },
      }
    }
    default:
      return state
  }
}

const VisitedContext = createContext<VisitedContextValue | null>(null)

export function VisitedProvider({ children }: { children: React.ReactNode }) {
  const [visitedData, dispatch] = useReducer(reducer, null, loadVisitedData)

  useEffect(() => {
    saveVisitedData(visitedData)
  }, [visitedData])

  const toggleCity = useCallback((provinceCode: string, cityCode: string) => {
    dispatch({ type: 'TOGGLE_CITY', provinceCode, cityCode })
  }, [])

  const checkProvinceStatus = useCallback(
    (provinceCode: string): ProvinceStatus => {
      const totalCities = getCitiesByProvince(provinceCode).length
      return getProvinceStatus(visitedData, provinceCode, totalCities)
    },
    [visitedData]
  )

  const checkCity = useCallback(
    (provinceCode: string, cityCode: string) =>
      visitedData.visitedCities[provinceCode]?.includes(cityCode) ?? false,
    [visitedData]
  )

  return (
    <VisitedContext.Provider
      value={{
        visitedData,
        toggleCity,
        getProvinceStatus: checkProvinceStatus,
        isCityVisited: checkCity,
      }}
    >
      {children}
    </VisitedContext.Provider>
  )
}

export function useVisited(): VisitedContextValue {
  const ctx = useContext(VisitedContext)
  if (!ctx) {
    throw new Error('useVisited must be used within VisitedProvider')
  }
  return ctx
}