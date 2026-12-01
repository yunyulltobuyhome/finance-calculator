// UK inheritance tax on an estate. Extracted so the rules can be tested.
export const UK_NRB = 325000
export const UK_RNRB = 175000
export const UK_IHT_RATE = 0.4
export const UK_CHARITY_RATE = 0.36

// gifts: chargeable lifetime gifts made in the last 7 years. They use up the
// nil-rate band first, oldest first, so what is left for the estate is smaller.
// Tax on any gift amount above the whole band, and taper relief for gifts made
// more than three years before death, are not modelled.
export function ukIHT({ estate, debt = 0, charity = 0, gifts = 0, spouseUnusedNRB = false, rnrbEligible = false }) {
  const netEstate = Math.max(0, estate - debt)
  const totalNRB = UK_NRB * (spouseUnusedNRB ? 2 : 1)
  const nrbLeft = Math.max(0, totalNRB - gifts)

  let rnrb = 0
  if (rnrbEligible) {
    rnrb = UK_RNRB * (spouseUnusedNRB ? 2 : 1)
    // withdrawn at £1 for every £2 the estate exceeds £2m
    if (netEstate > 2000000) rnrb = Math.max(0, rnrb - Math.floor((netEstate - 2000000) / 2))
  }

  // Baseline amount: what would be taxable before the charity gift comes off.
  // The 36% rate applies when the gift is at least 10% of it, not of the estate.
  const baseline = Math.max(0, netEstate - nrbLeft - rnrb)
  const charityDeductible = Math.min(charity, netEstate)
  const charityPercent = baseline > 0 ? charityDeductible / baseline : 0
  const rate = baseline > 0 && charityPercent >= 0.1 ? UK_CHARITY_RATE : UK_IHT_RATE
  const taxableEstate = Math.max(0, baseline - charityDeductible)
  const tax = taxableEstate * rate

  return { netEstate, totalNRB, nrbLeft, rnrb, baseline, charityDeductible, charityPercent, taxableEstate, rate, tax }
}
