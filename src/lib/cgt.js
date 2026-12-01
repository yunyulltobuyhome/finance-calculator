// Capital gains engines, extracted from the calculator so they can be tested.
const US_LT_SINGLE = [
  { max: 49450,    rate: 0 },
  { max: 545500,   rate: 0.15 },
  { max: Infinity, rate: 0.20 },
]
const US_LT_MFJ = [
  { max: 98900,    rate: 0 },
  { max: 613700,   rate: 0.15 },
  { max: Infinity, rate: 0.20 },
]
const US_ST_SINGLE = [
  { max: 12400,    rate: 0.10 },
  { max: 50400,    rate: 0.12 },
  { max: 105700,   rate: 0.22 },
  { max: 201775,   rate: 0.24 },
  { max: 256225,   rate: 0.32 },
  { max: 640600,   rate: 0.35 },
  { max: Infinity, rate: 0.37 },
]
const US_ST_MFJ = [
  { max: 24800,    rate: 0.10 },
  { max: 100800,   rate: 0.12 },
  { max: 211400,   rate: 0.22 },
  { max: 403550,   rate: 0.24 },
  { max: 512450,   rate: 0.32 },
  { max: 768700,   rate: 0.35 },
  { max: Infinity, rate: 0.37 },
]

// The basic-rate band is £37,700 of TAXABLE income (50,270 - 12,570), not 50,270.
const UK_BASIC_BAND = 37700
const UK_PERSONAL_ALLOWANCE = 12570
const UK_AEA = 3000
const UK_BASIC_RATE = 0.18
const UK_HIGHER_RATE = 0.24

export function calcUSCGT(gain, income, holdingType, filingStatus, totalIncome = income) {
  const isLong = holdingType === 'long'
  const brackets = isLong
    ? (filingStatus === 'single' ? US_LT_SINGLE : US_LT_MFJ)
    : (filingStatus === 'single' ? US_ST_SINGLE : US_ST_MFJ)

  if (isLong) {
    const stackedIncome = income + gain
    let tax = 0
    let prevMax = 0
    for (const bracket of brackets) {
      const bandStart = Math.max(prevMax, income)
      const bandEnd = bracket.max
      if (bandStart >= bandEnd) { prevMax = bracket.max; continue }
      const taxableInBand = Math.max(0, Math.min(stackedIncome, bandEnd) - bandStart)
      tax += taxableInBand * bracket.rate
      prevMax = bracket.max
      if (stackedIncome <= bracket.max) break
    }
    const niitThreshold = filingStatus === 'single' ? 200000 : 250000
    const niitBase = Math.max(0, Math.min(gain, totalIncome + gain - niitThreshold))
    const niit = niitBase > 0 ? niitBase * 0.038 : 0
    return { tax, niit, total: tax + niit }
  } else {
    let totalTax = 0, incomeTax = 0
    let prevMax = 0
    for (const bracket of brackets) {
      const taxable = Math.min(income + gain, bracket.max) - Math.max(prevMax, 0)
      if (taxable > 0) totalTax += taxable * bracket.rate
      prevMax = bracket.max
      if (income + gain <= bracket.max) break
    }
    prevMax = 0
    for (const bracket of brackets) {
      const taxable = Math.min(income, bracket.max) - Math.max(prevMax, 0)
      if (taxable > 0) incomeTax += taxable * bracket.rate
      prevMax = bracket.max
      if (income <= bracket.max) break
    }
    const tax = totalTax - incomeTax
    return { tax, niit: 0, total: tax }
  }
}

export function calcUKCGT(gain, income) {
  const taxableIncome = Math.max(0, income - UK_PERSONAL_ALLOWANCE)
  const taxableGain = Math.max(0, gain - UK_AEA)
  if (taxableGain <= 0) return { tax: 0, basicPart: 0, higherPart: 0 }
  const remainingBasic = Math.max(0, UK_BASIC_BAND - taxableIncome)
  const basicPart = Math.min(taxableGain, remainingBasic)
  const higherPart = Math.max(0, taxableGain - remainingBasic)
  const tax = basicPart * UK_BASIC_RATE + higherPart * UK_HIGHER_RATE
  return { tax, basicPart, higherPart }
}

// Bracket thresholds apply to taxable income, so the standard deduction comes
// off the income typed in before the gain is stacked on top.
export const US_STANDARD_DEDUCTION = { single: 16100, mfj: 32200 }
