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
