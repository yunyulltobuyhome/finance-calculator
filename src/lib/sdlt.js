// England & Northern Ireland SDLT bands (from 1 April 2025), extracted so they can be tested.
export const RATES = {
  uk_standard: [
    { min: 0,       max: 125000,  rate: 0 },
    { min: 125000,  max: 250000,  rate: 0.02 },
    { min: 250000,  max: 925000,  rate: 0.05 },
    { min: 925000,  max: 1500000, rate: 0.10 },
    { min: 1500000, max: Infinity,rate: 0.12 },
  ],
  uk_first_time: [
    { min: 0,       max: 300000,  rate: 0 },
    { min: 300000,  max: 500000,  rate: 0.05 },
  ],
  uk_additional: [
    { min: 0,       max: 125000,  rate: 0.05 },
    { min: 125000,  max: 250000,  rate: 0.07 },
    { min: 250000,  max: 925000,  rate: 0.10 },
    { min: 925000,  max: 1500000, rate: 0.15 },
    { min: 1500000, max: Infinity,rate: 0.17 },
  ],
}

export function calcSDLT(price, buyerType) {
  let bands = []
  if (buyerType === 'first_time') {
    if (price <= 300000) return { tax: 0, bands: [{ label: '£0 – £300,000 (0%)', tax: 0 }] }
    else if (price <= 500000) bands = RATES.uk_first_time
    else bands = RATES.uk_standard
  } else if (buyerType === 'additional') {
    bands = RATES.uk_additional
  } else {
    bands = RATES.uk_standard
  }

  let total = 0
  const breakdown = []
  for (const band of bands) {
    if (price <= band.min) break
    const taxable = Math.min(price, band.max) - band.min
    const tax = taxable * band.rate
    if (taxable > 0) {
      breakdown.push({
        label: `£${band.min.toLocaleString()} – ${band.max === Infinity ? 'above' : '£' + band.max.toLocaleString()} (${band.rate * 100}%)`,
        taxable, tax,
      })
    }
    total += tax
  }
  return { tax: total, bands: breakdown }
}

