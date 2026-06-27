interface BreadcrumbNavProps {
  provinceName: string
  onBack: () => void
}

export default function BreadcrumbNav({ provinceName, onBack }: BreadcrumbNavProps) {
  return (
    <nav className="flex items-center gap-2 px-4 py-2 text-sm">
      <button
        onClick={onBack}
        className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 hover:underline transition-colors"
      >
        全国
      </button>
      <span className="text-gray-500">&gt;</span>
      <span className="text-gray-600 dark:text-gray-300">{provinceName}</span>
    </nav>
  )
}