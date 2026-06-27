import { useState } from 'react'
import ProvinceList from './ProvinceList'

interface SidebarProps {
  expandedProvince: string | null
  onToggleProvince: (code: string) => void
}

export default function Sidebar({
  expandedProvince,
  onToggleProvince,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* PC 侧边栏 */}
      <aside className="hidden md:flex md:flex-col w-80 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shrink-0">
        <div className="px-3 py-3 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            省份列表
          </h2>
        </div>
        <ProvinceList
          expandedProvince={expandedProvince}
          onToggleProvince={onToggleProvince}
        />
      </aside>

      {/* 移动端抽屉 */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        {!mobileOpen && (
          <button
            onClick={() => setMobileOpen(true)}
            className="w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-3 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            展开列表
          </button>
        )}
        {mobileOpen && (
          <div className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 rounded-t-xl max-h-[50vh] flex flex-col shadow-2xl">
            <div className="flex items-center px-3 py-2 border-b border-gray-200 dark:border-gray-800">
              <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                省份列表
              </h2>
              <button
                onClick={() => setMobileOpen(false)}
                className="ml-auto text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 text-sm"
              >
                收起
              </button>
            </div>
            <ProvinceList
              expandedProvince={expandedProvince}
              onToggleProvince={onToggleProvince}
            />
          </div>
        )}
      </div>
    </>
  )
}