declare module 'china-geojson' {
  interface GeoJSONFeature {
    type: 'Feature'
    properties: {
      name: string
      cp?: [number, number]
      childNum?: number
    }
    geometry: {
      type: string
      coordinates: number[][][][]
    }
  }

  interface GeoJSONFeatureCollection {
    type: 'FeatureCollection'
    features: GeoJSONFeature[]
  }

  export const China: GeoJSONFeatureCollection
  export const 安徽: GeoJSONFeatureCollection
  export const 澳门: GeoJSONFeatureCollection
  export const 北京: GeoJSONFeatureCollection
  export const 重庆: GeoJSONFeatureCollection
  export const 福建: GeoJSONFeatureCollection
  export const 甘肃: GeoJSONFeatureCollection
  export const 广东: GeoJSONFeatureCollection
  export const 广西: GeoJSONFeatureCollection
  export const 贵州: GeoJSONFeatureCollection
  export const 海南: GeoJSONFeatureCollection
  export const 河北: GeoJSONFeatureCollection
  export const 河南: GeoJSONFeatureCollection
  export const 黑龙江: GeoJSONFeatureCollection
  export const 湖北: GeoJSONFeatureCollection
  export const 湖南: GeoJSONFeatureCollection
  export const 吉林: GeoJSONFeatureCollection
  export const 江苏: GeoJSONFeatureCollection
  export const 江西: GeoJSONFeatureCollection
  export const 辽宁: GeoJSONFeatureCollection
  export const 内蒙古: GeoJSONFeatureCollection
  export const 宁夏: GeoJSONFeatureCollection
  export const 青海: GeoJSONFeatureCollection
  export const 山东: GeoJSONFeatureCollection
  export const 陕西: GeoJSONFeatureCollection
  export const 山西: GeoJSONFeatureCollection
  export const 上海: GeoJSONFeatureCollection
  export const 四川: GeoJSONFeatureCollection
  export const 台湾: GeoJSONFeatureCollection
  export const 天津: GeoJSONFeatureCollection
  export const 西藏: GeoJSONFeatureCollection
  export const 香港: GeoJSONFeatureCollection
  export const 新疆: GeoJSONFeatureCollection
  export const 云南: GeoJSONFeatureCollection
  export const 浙江: GeoJSONFeatureCollection
}