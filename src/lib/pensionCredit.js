// GOV.UK Pension Credit eligibility: savings up to £10,000 are ignored; every
// £500 (or part of £500) above that counts as £1 a week of income.
export function tariffIncome(savings) {
  const over = Math.max(0, savings - 10000)
  return Math.ceil(over / 500)
}
