import { useState, useCallback, useMemo } from 'react'
import { VisitedProvider, useVisited } from './context/VisitedContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { getProvinceTree } from './data/chinaData'
import ChinaMap from './components/ChinaMap'
import ProvinceMap from './components/ProvinceMap'
import BreadcrumbNav from './components/BreadcrumbNav'
import Sidebar from './components/Sidebar'

type ViewState =
  | { view: 'national' }
  | { view: 'province'; provinceCode: string; provinceName: string }

function AppContent() {
  const [viewState, setViewState] = useState<ViewState>({ view: 'national' })
  const [expandedProvince, setExpandedProvince] = useState<string | null>(null)
  const { visitedData } = useVisited()
  const { theme, toggleTheme } = useTheme()

  const stats = useMemo(() => {
    const tree = getProvinceTree()
    let totalCities = 0
    let visitedCities = 0
    for (const p of tree) {
      totalCities += p.cities.length
      visitedCities += visitedData.visitedCities[p.code]?.length ?? 0
    }
    return { totalCities, visitedCities }
  }, [visitedData])

  const handleProvinceClick = useCallback(
    (code: string, name: string) => {
      setViewState({ view: 'province', provinceCode: code, provinceName: name })
      setExpandedProvince(code)
    },
    []
  )

  const handleBackToNational = useCallback(() => {
    setViewState({ view: 'national' })
  }, [])

  const handleToggleProvince = useCallback((code: string) => {
    setExpandedProvince((prev) => (prev === code ? null : code))
  }, [])

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-950 transition-colors">
      <header className="h-14 flex items-center px-4 border-b border-gray-200 dark:border-gray-800 shrink-0">
        <h1 className="text-lg font-bold text-gray-900 dark:text-white">
          Travel Map
        </h1>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            已去过 {stats.visitedCities}/{stats.totalCities} 个城市
          </span>
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title={theme === 'dark' ? '切换浅色模式' : '切换深色模式'}
          >
            {theme === 'dark' ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </header>
      {viewState.view === 'province' && (
        <BreadcrumbNav
          provinceName={viewState.provinceName}
          onBack={handleBackToNational}
        />
      )}
      <div className="flex-1 flex min-h-0">
        <Sidebar
          expandedProvince={expandedProvince}
          onToggleProvince={handleToggleProvince}
        />
        <main className="flex-1 relative">
          {viewState.view === 'national' ? (
            <ChinaMap onProvinceClick={handleProvinceClick} />
          ) : (
            <ProvinceMap
              provinceName={viewState.provinceName}
              provinceCode={viewState.provinceCode}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <VisitedProvider>
        <AppContent />
      </VisitedProvider>
    </ThemeProvider>
  )
}