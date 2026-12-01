// UK dividend tax: the first £500 a year is tax-free, then the rate depends on
// which income-tax band your dividends fall into (2026/27).
export const UK_DIVIDEND_ALLOWANCE = 500
export const UK_DIVIDEND_RATES = { basic: 0.1075, higher: 0.3575, additional: 0.3935 }

export function ukDividendTax(annualDividends, band = 'basic') {
  return Math.max(0, annualDividends - UK_DIVIDEND_ALLOWANCE) * UK_DIVIDEND_RATES[band]
}
