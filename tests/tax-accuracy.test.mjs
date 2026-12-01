// Accuracy tests. Expected values are derived by hand from the published rules
// (HMRC 2026/27, IRS 2026) and from the figures printed on /uk-tax-rates-2026/
// and /us-tax-rates-2026/ — NOT from the engine's own output — so a change to a
// rate or a formula that drifts from the published numbers fails here.
import test from 'node:test'
import assert from 'node:assert/strict'
import { ukTakeHome } from '../src/lib/ukTax.js'
import { usTakeHome, bracketTax, US, usStateTax, findState } from '../src/lib/usTax.js'

const sum = d => Object.values(d).reduce((a, b) => a + b, 0)

test('UK: income tax + NI at published salaries', () => {
  // £30,000: tax 20% x (30,000-12,570)=3,486; NI 8% x 17,430=1,394
  assert.deepEqual(ukTakeHome(30000), { incomeTax: 3486, nationalInsurance: 1394 })
  // £55,000: tax 7,540 + 40% x 4,730 = 9,432; NI 3,016 + 2% x 4,730 = 3,111
  assert.deepEqual(ukTakeHome(55000), { incomeTax: 9432, nationalInsurance: 3111 })
  // £110,000: allowance tapers to 7,570 -> tax 33,432; NI 4,211
  assert.deepEqual(ukTakeHome(110000), { incomeTax: 33432, nationalInsurance: 4211 })
})

test('UK: personal allowance is fully withdrawn at £125,140', () => {
  const a = ukTakeHome(125140)
  // £125,140 taxable = whole salary: 37,700*20% + 87,440*40% = 42,516
  assert.equal(a.incomeTax, 42516)
})

test('UK: the 60% band — £1,000 more income costs £600 in income tax', () => {
  const at100 = ukTakeHome(100000).incomeTax
  const at101 = ukTakeHome(101000).incomeTax
  assert.equal(at101 - at100, 600)
})

test('UK: NI drops to 2% above £50,270', () => {
  const d = ukTakeHome(61000).nationalInsurance - ukTakeHome(60000).nationalInsurance
  assert.equal(d, 20)
})

test('UK: Plan 2 loan makes the £101,000 marginal deduction 71%', () => {
  const x = sum(ukTakeHome(101000, 0, 'Plan 2')), y = sum(ukTakeHome(102000, 0, 'Plan 2'))
  assert.equal(y - x, 710)
})

test('UK: pension sacrifice back under £100k costs £380 per £1,000 at £105,000', () => {
  const net = (c) => 105000 - sum(ukTakeHome(105000, c)) - c
  assert.equal(Math.round(net(0) - net(1000)), 380)
})

test('UK: student loan plan thresholds match the published table', () => {
  assert.equal(ukTakeHome(40000, 0, 'Plan 1').studentLoan, Math.round((40000 - 24990) * 0.09))
  assert.equal(ukTakeHome(40000, 0, 'Plan 2').studentLoan, Math.round((40000 - 29385) * 0.09))
  assert.equal(ukTakeHome(40000, 0, 'Postgraduate').studentLoan, Math.round((40000 - 21000) * 0.06))
  assert.equal('studentLoan' in ukTakeHome(40000), false)
})

test('US: federal brackets after the $16,100 standard deduction', () => {
  // $75,000 -> taxable 58,900 = 1,192.50 + 4,386 + 2,293.50
  const t = usTakeHome(75000, 'Texas')
  assert.equal(t.federal, 7872)
  assert.equal(t.fica, 5738)
  assert.equal(usTakeHome(45000, 'Texas').federal, 3230)
  assert.equal(usTakeHome(16100, 'Texas').federal, 0)
})

test('US: Social Security stops at the $184,500 wage cap', () => {
  assert.equal(US.socialSecurityCap, 184500)
  const lo = usTakeHome(180000, 'Texas').fica, lo2 = usTakeHome(181000, 'Texas').fica
  const hi = usTakeHome(190000, 'Texas').fica, hi2 = usTakeHome(191000, 'Texas').fica
  assert.equal(lo2 - lo, 77)   // 7.65% of 1,000 (rounded)
  assert.equal(hi2 - hi, 15)   // Medicare 1.45% only
})

test('US: state tax schedules', () => {
  const st = (g, n) => Math.round(usStateTax(g, findState(n)))
  assert.equal(st(100000, 'California'), 5327)
  assert.equal(st(100000, 'New York'), 4952)
  assert.equal(st(100000, 'Illinois'), 4813)
  for (const n of ['Texas', 'Florida', 'Nevada', 'Washington']) assert.equal(st(100000, n), 0)
})

test('US: California overtakes flat-rate Illinois at $88,180', () => {
  const ca = g => usStateTax(g, findState('California')), il = g => usStateTax(g, findState('Illinois'))
  assert.ok(ca(88170) <= il(88170))
  assert.ok(ca(88190) > il(88190))
})

test('bracketTax is continuous across every bracket edge', () => {
  for (const b of US.brackets.slice(0, -1)) {
    const d = bracketTax(b.max + 1, US.brackets) - bracketTax(b.max, US.brackets)
    assert.ok(d > 0 && d < 1, `jump at ${b.max}`)
  }
})

import { buyVsRent } from '../src/lib/buyVsRent.js'
const base = { homePrice: 400000, downPayment: 80000, interestRate: 6.5, loanTerm: 30, monthlyRent: 2000,
  rentIncrease: 3, homeAppreciation: 3, propertyTax: 1.2, maintenance: 1, insurance: 100, years: 30 }

test('buy vs rent: amortised balance reaches zero at end of term', () => {
  // standard payment on 320,000 @ 6.5% / 30y is 2,022.62; equity at year 30 = full home value
  const r = buyVsRent(base)
  const hv30 = Math.round(400000 * 1.03 ** 30)
  assert.equal(r.years[29].equity, hv30)
})

test('buy vs rent: year-1 equity reflects real amortisation, not straight-line', () => {
  // after 12 payments of 2,022.62 on 320,000 @ 6.5%, principal repaid is ~3,577
  const eq1 = buyVsRent(base).years[0].equity
  const expected = Math.round(400000 * 1.03 - (320000 - 3577))
  assert.ok(Math.abs(eq1 - expected) < 50, `equity ${eq1} vs ~${expected}`)
})

test('buy vs rent: 0% rent increase does not break', () => {
  const r = buyVsRent({ ...base, rentIncrease: 0, years: 5 })
  assert.equal(r.rentCost, 2000 * 12 * 5)
})

test('buy vs rent: verdict compares cost with cost', () => {
  const r = buyVsRent(base)
  assert.equal(r.difference, r.rentCost - r.buyNetCost)
  assert.ok(r.breakEvenYear === null || r.years[r.breakEvenYear - 1].buyNetCost < r.years[r.breakEvenYear - 1].rentCost)
})

test('buy vs rent: transaction costs push the break-even year later', () => {
  const none = buyVsRent({ ...base, buyingCosts: 0, sellingCosts: 0 }).breakEvenYear
  const real = buyVsRent({ ...base, buyingCosts: 3, sellingCosts: 5 }).breakEvenYear
  assert.ok(real > none, `${real} should be later than ${none}`)
})
