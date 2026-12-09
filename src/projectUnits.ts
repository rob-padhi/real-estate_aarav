export type ProjectUnit = { id: string; bhk: number; area: number; facing: string; price: number | null }

// Illustrative INR prices, shared by Dimensions and the 3D unit catalogue.
// Replace this demo source with published CMS units when API integration is enabled.
export const demoUnitSets: ProjectUnit[][] = [
  [
    { id: '501', bhk: 2, area: 1250, facing: 'East', price: 9500000 },
    { id: '502', bhk: 3, area: 1650, facing: 'North', price: 12000000 },
    { id: '503', bhk: 3, area: 1850, facing: 'West', price: 13500000 },
  ],
  [
    { id: '501', bhk: 3, area: 1750, facing: 'East', price: 14500000 },
    { id: '502', bhk: 3, area: 2100, facing: 'North', price: 17500000 },
    { id: '503', bhk: 4, area: 2600, facing: 'West', price: 22000000 },
  ],
  [
    { id: '501', bhk: 2, area: 1180, facing: 'East', price: 8200000 },
    { id: '502', bhk: 2, area: 1450, facing: 'North', price: 9900000 },
    { id: '503', bhk: 3, area: 1750, facing: 'West', price: 12000000 },
  ],
]

export function formatINR(value: number | null | undefined) {
  if (value == null || !Number.isFinite(value) || value < 0) return 'Price on request'
  if (value >= 10000000) return `₹ ${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(value / 10000000)} Cr`
  if (value >= 100000) return `₹ ${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(value / 100000)} Lakhs`
  return `₹ ${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value)}`
}

export function getDimensionRows(units: ProjectUnit[]) {
  return [...new Set(units.map(unit => unit.bhk))].sort((a, b) => a - b).map(bhk => {
    const matches = units.filter(unit => unit.bhk === bhk)
    const areas = matches.map(unit => unit.area)
    const prices = matches.map(unit => unit.price).filter((price): price is number => price != null && Number.isFinite(price) && price >= 0)
    return { bhk, areaMin: Math.min(...areas), areaMax: Math.max(...areas), startingPrice: prices.length ? Math.min(...prices) : null }
  })
}
