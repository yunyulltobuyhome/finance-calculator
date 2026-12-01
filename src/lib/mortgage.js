// Largest home price a monthly housing budget supports in the US.
//
// The 28% / 36% rules cap total housing cost: principal and interest plus
// property tax and insurance. So the budget cannot all go to the loan. With
//   payment = k * (H - down) + h * H / 12
// where k is the payment per dollar borrowed and h the annual tax-and-insurance
// rate on the price H, solving for H gives the expression below.
export function usMaxHome({ maxPayment, down, ratePct, termYears, taxInsPct }) {
  const r = ratePct / 100 / 12
  const n = termYears * 12
  const k = r === 0 ? 1 / n : (r * (1 + r) ** n) / ((1 + r) ** n - 1)
  const h = taxInsPct / 100 / 12
  const price = (maxPayment + k * down) / (k + h)
  const home = Math.max(price, down)
  return { home, loan: Math.max(0, home - down), k }
}
