import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)
const data = require('china-division')

const output = {
  provinces: data.provinces,
  cities: data.cities,
}

const outPath = resolve(__dirname, '../src/data/chinaData.json')
writeFileSync(outPath, JSON.stringify(output, null, 2))
console.log(`Extracted ${data.provinces.length} provinces, ${data.cities.length} cities to ${outPath}`)