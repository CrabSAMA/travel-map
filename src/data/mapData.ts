import { China, 安徽, 澳门, 北京, 重庆, 福建, 甘肃, 广东, 广西, 贵州, 海南, 河北, 河南, 黑龙江, 湖北, 湖南, 吉林, 江苏, 江西, 辽宁, 内蒙古, 宁夏, 青海, 山东, 陕西, 山西, 上海, 四川, 台湾, 天津, 西藏, 香港, 新疆, 云南, 浙江 } from 'china-geojson'
import type { GeoJSONFeatureCollection } from 'china-geojson'
import { getAllProvinces, getCitiesByProvince } from './chinaData'

export { China }
export type { GeoJSONFeatureCollection }

const provinceGeoJSONMap: Record<string, GeoJSONFeatureCollection> = {
  '安徽': 安徽, '澳门': 澳门, '北京': 北京, '重庆': 重庆,
  '福建': 福建, '甘肃': 甘肃, '广东': 广东, '广西': 广西,
  '贵州': 贵州, '海南': 海南, '河北': 河北, '河南': 河南,
  '黑龙江': 黑龙江, '湖北': 湖北, '湖南': 湖南, '吉林': 吉林,
  '江苏': 江苏, '江西': 江西, '辽宁': 辽宁, '内蒙古': 内蒙古,
  '宁夏': 宁夏, '青海': 青海, '山东': 山东, '陕西': 陕西,
  '山西': 山西, '上海': 上海, '四川': 四川, '台湾': 台湾,
  '天津': 天津, '西藏': 西藏, '香港': 香港, '新疆': 新疆,
  '云南': 云南, '浙江': 浙江,
}

export function getProvinceGeoJSON(name: string): GeoJSONFeatureCollection | null {
  return provinceGeoJSONMap[name] ?? null
}

const nameCodeMap = new Map<string, string>()

function normalizeName(name: string): string {
  return name.replace(/[省市自治区壮族回族维吾尔特别行政区]/g, '')
}

function buildNameCodeMap(): void {
  if (nameCodeMap.size > 0) return
  const provinces = getAllProvinces()
  for (const p of provinces) {
    const normalized = normalizeName(p.name)
    nameCodeMap.set(normalized, p.code)
    nameCodeMap.set(p.name, p.code)
  }
}

export function getProvinceCodeByName(name: string): string | undefined {
  buildNameCodeMap()
  if (nameCodeMap.has(name)) return nameCodeMap.get(name)
  const normalized = normalizeName(name)
  return nameCodeMap.get(normalized)
}

export function getCityCodeByName(
  provinceCode: string,
  cityName: string
): string | undefined {
  const cities = getCitiesByProvince(provinceCode)
  const city = cities.find(
    (c) =>
      c.name === cityName ||
      c.name === cityName + '市' ||
      c.name + '市' === cityName
  )
  return city?.code
}