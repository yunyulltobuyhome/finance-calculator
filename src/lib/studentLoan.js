// Month-by-month student loan projection at a constant salary.
// Repayments are 9% (6% postgraduate) of income above the threshold, taken
// monthly; interest accrues on the outstanding balance, so as the balance falls
// the interest falls with it. A loan is written off at the end of its term.
//
// The interest rate is an input because it changes each year and, for some
// plans, depends on income; callers should present it as an assumption.
export function projectLoan({ balance, salary, threshold, rate, interestRate, writeOffYears }) {
  const monthlyRepay = Math.max(0, salary - threshold) * rate / 12
  let bal = balance
  let paid = 0
  let months = 0
  const limit = writeOffYears * 12
  while (bal > 0.005 && months < limit) {
    bal += bal * interestRate / 12
    const pay = Math.min(monthlyRepay, bal)
    bal -= pay
    paid += pay
    months++
  }
  const cleared = bal <= 0.005
  return {
    cleared,
    months,
    years: months / 12,
    totalPaid: paid,
    writtenOff: cleared ? 0 : bal,
    monthlyRepay,
  }
}

// Plan 2 charges 4.1% at or below £29,385, 6% at £52,885 and above, and a rate
// that rises with income in between (gov.uk, 2026/27, "RPI plus up to 3%" with a
// 6% cap). Between the two thresholds the rate is taken as rising in a straight
// line; gov.uk states the endpoints, not the interpolation.
export function plan2Interest(salary) {
  const low = 29385, high = 52885
  const t = Math.min(1, Math.max(0, (salary - low) / (high - low)))
  return 0.041 + t * (0.06 - 0.041)
}
