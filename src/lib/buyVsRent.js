// Buy vs rent, compared on like-for-like terms: what each option has cost you
// by year N once you net off what you own.
//
//   buying net cost = everything paid out (deposit, mortgage payments, property
//                     tax, maintenance, insurance) minus your equity
//                     (home value minus the loan still outstanding)
//   renting cost    = rent paid, growing each year
//
// The loan balance is amortised month by month. Early repayments are mostly
// interest, so a straight-line balance would overstate equity in the first
// years, which is exactly when the answer is closest.
//
// Buying costs (closing costs, stamp duty) are paid up front; selling costs
// (agent and legal fees) come off the equity, since you only realise it by
// selling. Without them buying looks ahead almost from day one.
//
// Not modelled: what the deposit would have earned if invested instead. That
// favours renting, so treat a close result as a tie.
export function buyVsRent(p) {
  const loan = Math.max(0, p.homePrice - p.downPayment)
  const r = p.interestRate / 100 / 12
  const n = p.loanTerm * 12
  const payment = loan === 0 ? 0 : r === 0 ? loan / n : (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1)

  let balance = loan
  let paidMortgage = 0
  let rentCost = 0
  let rent = p.monthlyRent
  let breakEvenYear = null
  const years = []

  for (let y = 1; y <= p.years; y++) {
    for (let m = 0; m < 12; m++) {
      if (balance > 0.005) {
        const interest = balance * r
        const pay = Math.min(payment, balance + interest)
        balance = balance + interest - pay
        paidMortgage += pay
      }
      rentCost += rent
    }
    rent *= 1 + p.rentIncrease / 100

    const homeValue = p.homePrice * (1 + p.homeAppreciation / 100) ** y
    const running = p.homePrice * ((p.propertyTax + p.maintenance) / 100) * y + p.insurance * 12 * y
    const paidOut = p.downPayment + p.homePrice * ((p.buyingCosts || 0) / 100) + paidMortgage + running
    const equity = homeValue * (1 - (p.sellingCosts || 0) / 100) - Math.max(0, balance)
    const buyNetCost = paidOut - equity

    if (breakEvenYear === null && buyNetCost < rentCost) breakEvenYear = y
    years.push({
      year: y,
      buyNetCost: Math.round(buyNetCost),
      rentCost: Math.round(rentCost),
      equity: Math.round(equity),
    })
  }

  const last = years[years.length - 1]
  return {
    years,
    breakEvenYear,
    buyNetCost: last.buyNetCost,
    rentCost: last.rentCost,
    // positive = buying leaves you better off by this much
    difference: last.rentCost - last.buyNetCost,
  }
}
