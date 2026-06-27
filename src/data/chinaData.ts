import rawData from './chinaData.json'

export interface Province {
  code: string
  name: string
}

export interface City {
  code: string
  name: string
  provinceCode: string
}

export interface ProvinceTreeNode {
  code: string
  name: string
  cities: City[]
}

const provinces: Province[] = rawData.provinces
const cities: City[] = rawData.cities

export function getAllProvinces(): Province[] {
  return provinces
}

export function getCitiesByProvince(provinceCode: string): City[] {
  return cities.filter((c) => c.provinceCode === provinceCode)
}

export function getProvinceTree(): ProvinceTreeNode[] {
  return provinces.map((p) => ({
    code: p.code,
    name: p.name,
    cities: getCitiesByProvince(p.code),
  }))
}