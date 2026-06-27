export interface VisitedData {
  visitedCities: Record<string, string[]>
}

const STORAGE_KEY = 'travel-map-visited'

let memoryFallback: VisitedData = { visitedCities: {} }
let storageAvailable = true

function migrateData(raw: Record<string, unknown>): VisitedData {
  return {
    visitedCities: (raw.visitedCities as Record<string, string[]>) ?? {},
  }
}

function getStorage(): VisitedData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return migrateData(JSON.parse(raw) as Record<string, unknown>)
    }
  } catch {
    if (storageAvailable) {
      console.warn('localStorage 不可用，数据将仅在当前会话中保留')
      storageAvailable = false
    }
  }
  return { visitedCities: {} }
}

function setStorage(data: VisitedData): void {
  if (storageAvailable) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      console.warn('localStorage 写入失败，切换到内存存储')
      storageAvailable = false
      memoryFallback = data
    }
  } else {
    memoryFallback = data
  }
}

export function loadVisitedData(): VisitedData {
  if (storageAvailable) {
    return getStorage()
  }
  return memoryFallback
}

export function saveVisitedData(data: VisitedData): void {
  setStorage(data)
}

export function isCityVisited(
  data: VisitedData,
  provinceCode: string,
  cityCode: string
): boolean {
  return data.visitedCities[provinceCode]?.includes(cityCode) ?? false
}

export type ProvinceStatus = 'none' | 'partial' | 'all'

export function getProvinceStatus(
  data: VisitedData,
  provinceCode: string,
  totalCities: number
): ProvinceStatus {
  if (totalCities === 0) return 'none'
  const visited = data.visitedCities[provinceCode]?.length ?? 0
  if (visited === 0) return 'none'
  if (visited >= totalCities) return 'all'
  return 'partial'
}