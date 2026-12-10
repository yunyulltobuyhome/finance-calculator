// First-publication date of each article (first commit that added its slug)
// and the topic it is filed under. Update dates come from PAGE_DATES, which is
// generated from git history, so neither date is typed in by hand.
export const PUBLISHED = {
  'how-is-rental-income-taxed-uk': '2026-12-10',
  'do-i-pay-tax-on-side-hustle-income-uk': '2026-12-10',
  'do-i-pay-tax-on-savings-interest-uk': '2026-12-09',
  'how-much-tax-on-a-second-job-uk': '2026-12-09',
  'why-is-my-tax-code-br-0t-or-lower-than-1257l': '2026-12-08',
  'is-marriage-allowance-worth-it-uk': '2026-12-08',
  'stamp-duty-on-every-house-price-uk-2026': '2026-12-06',
  'uk-marginal-tax-rate-by-income-2026': '2026-12-02',
  'what-does-1000-in-your-pension-really-cost-uk': '2026-12-02',
  'take-home-pay-on-30k-40k-50k-60k-uk-2026': '2026-12-02',
  'how-is-stamp-duty-calculated-uk': '2026-06-30',
  'how-much-capital-gains-tax-uk': '2026-06-30',
  'how-is-national-insurance-calculated-uk': '2026-06-30',
  'how-much-redundancy-pay-uk': '2026-06-30',
  'how-to-calculate-take-home-pay-uk': '2026-06-30',
  'uk-vat-rates-explained': '2026-06-30',
  'how-compound-interest-works': '2026-06-30',
  'student-loan-repayments-explained': '2026-06-30',
  'how-much-can-i-borrow-for-a-mortgage': '2026-06-30',
  'what-is-a-fire-number': '2026-06-30',
  'how-to-pay-off-credit-card-debt-fast': '2026-06-30',
  'avalanche-vs-snowball-debt-payoff': '2026-06-30',
  'how-much-car-can-i-afford': '2026-06-30',
  'should-i-refinance-my-mortgage': '2026-06-30',
  'do-i-pay-tax-on-a-bonus-uk': '2026-07-13',
  'do-i-pay-national-insurance-on-my-pension': '2026-07-13',
  'is-redundancy-pay-taxed-if-i-get-a-new-job': '2026-07-13',
  'how-much-can-i-earn-before-40-percent-tax-uk': '2026-07-13',
  'do-i-pay-tax-on-dividends-from-my-own-company': '2026-07-13',
  'does-a-pay-rise-affect-my-student-loan-repayment': '2026-07-13',
}

export const TOPICS = [
  { name: 'Income tax and National Insurance', slugs: ['is-marriage-allowance-worth-it-uk', 'uk-marginal-tax-rate-by-income-2026', 'how-much-can-i-earn-before-40-percent-tax-uk', 'how-is-national-insurance-calculated-uk', 'do-i-pay-tax-on-a-bonus-uk', 'do-i-pay-national-insurance-on-my-pension'] },
  { name: 'Pay, jobs and student loans', slugs: ['do-i-pay-tax-on-side-hustle-income-uk', 'how-much-tax-on-a-second-job-uk', 'why-is-my-tax-code-br-0t-or-lower-than-1257l', 'take-home-pay-on-30k-40k-50k-60k-uk-2026', 'how-to-calculate-take-home-pay-uk', 'student-loan-repayments-explained', 'does-a-pay-rise-affect-my-student-loan-repayment', 'how-much-redundancy-pay-uk', 'is-redundancy-pay-taxed-if-i-get-a-new-job'] },
  { name: 'Property and mortgages', slugs: ['how-is-rental-income-taxed-uk', 'stamp-duty-on-every-house-price-uk-2026', 'how-is-stamp-duty-calculated-uk', 'how-much-can-i-borrow-for-a-mortgage', 'should-i-refinance-my-mortgage'] },
  { name: 'Investing, pensions and business', slugs: ['do-i-pay-tax-on-savings-interest-uk', 'what-does-1000-in-your-pension-really-cost-uk', 'how-much-capital-gains-tax-uk', 'do-i-pay-tax-on-dividends-from-my-own-company', 'uk-vat-rates-explained', 'how-compound-interest-works', 'what-is-a-fire-number'] },
  { name: 'Debt and borrowing', slugs: ['how-to-pay-off-credit-card-debt-fast', 'avalanche-vs-snowball-debt-payoff', 'how-much-car-can-i-afford'] },
]

export function fmtDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${d} ${months[m - 1]} ${y}`
}
