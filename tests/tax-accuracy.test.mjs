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
  assert.equal(ukTakeHome(40000, 0, 'Plan 1').studentLoan, Math.round((40000 - 26900) * 0.09))
  assert.equal(ukTakeHome(40000, 0, 'Plan 2').studentLoan, Math.round((40000 - 29385) * 0.09))
  assert.equal(ukTakeHome(40000, 0, 'Postgraduate').studentLoan, Math.round((40000 - 21000) * 0.06))
  assert.equal('studentLoan' in ukTakeHome(40000), false)
})

test('US: federal brackets after the $16,100 standard deduction', () => {
  // $75,000 -> taxable 58,900 = 12,400 x 10% + 38,000 x 12% + 8,500 x 22% = 1,240 + 4,560 + 1,870
  const t = usTakeHome(75000, 'Texas')
  assert.equal(t.federal, 7670)
  assert.equal(t.fica, 5738)
  assert.equal(usTakeHome(45000, 'Texas').federal, 3220)   // 1,240 + 16,500 x 12%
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

import { calcSDLT } from '../src/lib/sdlt.js'
test('SDLT: standard bands worked by hand', () => {
  assert.equal(calcSDLT(125000, 'standard').tax, 0)
  assert.equal(calcSDLT(350000, 'standard').tax, 7500)       // 2,500 + 5,000
  assert.equal(calcSDLT(600000, 'standard').tax, 20000)      // 2,500 + 17,500
  assert.equal(calcSDLT(1100000, 'standard').tax, 53750)     // 2,500 + 33,750 + 17,500
  assert.equal(calcSDLT(2000000, 'standard').tax, 2500 + 33750 + 57500 + 60000)
})
test('SDLT: first-time buyer relief and the £500,000 cliff', () => {
  assert.equal(calcSDLT(300000, 'first_time').tax, 0)
  assert.equal(calcSDLT(450000, 'first_time').tax, 7500)     // 5% of 150,000
  assert.equal(calcSDLT(500000, 'first_time').tax, 10000)
  assert.equal(calcSDLT(500001, 'first_time').tax, calcSDLT(500001, 'standard').tax)
  assert.ok(Math.abs(calcSDLT(500001, 'first_time').tax - 15000.05) < 0.01)
})
test('SDLT: additional property is standard plus 5% of the whole price', () => {
  for (const p of [200000, 350000, 1000000]) {
    assert.ok(Math.abs(calcSDLT(p, 'additional').tax - (calcSDLT(p, 'standard').tax + p * 0.05)) < 0.01)
  }
  assert.equal(calcSDLT(350000, 'additional').tax, 25000)
})

import { projectLoan } from '../src/lib/studentLoan.js'
test('student loan: payoff time matches the closed-form annuity solution', () => {
  // repayment P = (40,000-29,385) x 9% / 12; n = ln(P / (P - iB)) / ln(1+i), i = 7.5%/12
  const P = (40000 - 29385) * 0.09 / 12, i = 0.075 / 12, B = 10000
  const n = Math.log(P / (P - i * B)) / Math.log(1 + i)
  const r = projectLoan({ balance: B, salary: 40000, threshold: 29385, rate: 0.09, interestRate: 0.075, writeOffYears: 30 })
  assert.equal(r.cleared, true)
  assert.ok(Math.abs(r.months - n) <= 1, `${r.months} vs ${n.toFixed(1)}`)
})
test('student loan: repayment below monthly interest never clears and is written off', () => {
  const r = projectLoan({ balance: 60000, salary: 40000, threshold: 29385, rate: 0.09, interestRate: 0.075, writeOffYears: 30 })
  assert.equal(r.cleared, false)
  assert.equal(r.months, 360)
  assert.ok(r.writtenOff > 60000)
})
test('student loan: no repayment at or below the threshold', () => {
  assert.equal(projectLoan({ balance: 5000, salary: 29385, threshold: 29385, rate: 0.09, interestRate: 0.075, writeOffYears: 30 }).totalPaid, 0)
})

import { calcUKCGT, calcUSCGT } from '../src/lib/cgt.js'
test('UK CGT: gain stacks on income, 18% inside the basic band and 24% above', () => {
  // income 40,000 -> taxable 27,430 -> 10,270 of the 37,700 band left
  // gain 20,000 - 3,000 allowance = 17,000: 10,270 x 18% + 6,730 x 24%
  assert.ok(Math.abs(calcUKCGT(20000, 40000).tax - (10270 * 0.18 + 6730 * 0.24)) < 0.01)
  // higher-rate taxpayer pays 24% on everything above the allowance
  assert.ok(Math.abs(calcUKCGT(20000, 80000).tax - 17000 * 0.24) < 0.01)
  // gain inside the allowance is untaxed
  assert.equal(calcUKCGT(3000, 40000).tax, 0)
})
test('US CGT: 0% band, then 15%, using taxable income', () => {
  // taxable income 40,000, gain 20,000: first 9,450 at 0%, remaining 10,550 at 15%
  assert.ok(Math.abs(calcUSCGT(20000, 40000, 'long', 'single').tax - 10550 * 0.15) < 0.01)
  // taxable income 60,000: whole gain at 15%
  assert.ok(Math.abs(calcUSCGT(20000, 60000, 'long', 'single').tax - 3000) < 0.01)
})

test('US CGT: 3.8% NIIT applies to the part of the gain above the threshold, once', () => {
  // single, total income 190,000 + gain 50,000 = 240,000; NIIT on 40,000 above 200,000
  const r = calcUSCGT(50000, 190000 - 16100, 'long', 'single', 190000)
  assert.ok(Math.abs(r.niit - 40000 * 0.038) < 0.01, `niit ${r.niit}`)
  // below the threshold there is none
  assert.equal(calcUSCGT(10000, 100000, 'long', 'single', 116100).niit, 0)
})

import { ukIHT } from '../src/lib/iht.js'
test('IHT: nil-rate band, residence band and 40%', () => {
  assert.equal(ukIHT({ estate: 1000000 }).tax, 270000)                       // (1m - 325k) x 40%
  assert.equal(ukIHT({ estate: 1000000, rnrbEligible: true }).tax, 200000)   // (1m - 500k) x 40%
  assert.equal(ukIHT({ estate: 1000000, rnrbEligible: true, spouseUnusedNRB: true }).tax, 0.4 * (1000000 - 1000000))
  assert.equal(ukIHT({ estate: 300000 }).tax, 0)
})
test('IHT: residence band is withdrawn £1 for every £2 over £2m', () => {
  assert.equal(ukIHT({ estate: 2200000, rnrbEligible: true }).rnrb, 75000)
  assert.equal(ukIHT({ estate: 2350000, rnrbEligible: true }).rnrb, 0)
})
test('IHT: lifetime gifts use up the nil-rate band rather than reducing the estate', () => {
  // 1m estate, 100k gifted: only 225k band left -> (1m - 225k) x 40%
  assert.equal(ukIHT({ estate: 1000000, gifts: 100000 }).tax, 310000)
})
test('IHT: 36% rate needs charity of 10% of the baseline amount, not of the estate', () => {
  // baseline = 1m - 500k = 500k; 50k is exactly 10% of it though only 5% of the estate
  const r = ukIHT({ estate: 1000000, rnrbEligible: true, charity: 50000 })
  assert.equal(r.rate, 0.36)
  assert.equal(r.tax, 0.36 * 450000)
  const under = ukIHT({ estate: 1000000, rnrbEligible: true, charity: 49000 })
  assert.equal(under.rate, 0.4)
  assert.equal(under.tax, 0.4 * 451000)
})

import { ukDividendTax } from '../src/lib/dividendTax.js'
test('UK dividends: £500 allowance, then 10.75 / 35.75 / 39.35%', () => {
  assert.equal(ukDividendTax(500, 'basic'), 0)
  assert.equal(ukDividendTax(10500, 'basic'), 1075)      // 10,000 x 10.75%
  assert.equal(ukDividendTax(10500, 'higher'), 3575)
  assert.ok(Math.abs(ukDividendTax(10500, 'additional') - 3935) < 0.01)
})

import { usMaxHome } from '../src/lib/mortgage.js'
test('US affordability: tax and insurance come out of the housing budget', () => {
  // 300,000 at 6.5% over 30y costs 1,896.20/mo; 1.5% of a 400,000 price adds 500/mo
  const r = usMaxHome({ maxPayment: 1896.2 + 500, down: 100000, ratePct: 6.5, termYears: 30, taxInsPct: 1.5 })
  assert.ok(Math.abs(r.home - 400000) < 50, `home ${r.home}`)
  assert.ok(Math.abs(r.loan - 300000) < 50)
  // with no tax/insurance the whole budget is loan
  const r0 = usMaxHome({ maxPayment: 1896.2, down: 100000, ratePct: 6.5, termYears: 30, taxInsPct: 0 })
  assert.ok(Math.abs(r0.loan - 300000) < 50)
  // zero-rate loans do not divide by zero
  assert.equal(usMaxHome({ maxPayment: 1000, down: 0, ratePct: 0, termYears: 10, taxInsPct: 0 }).home, 120000)
})

test('SDLT: first-time relief is worth a flat £5,000 between £300k and £500k', () => {
  for (const p of [300000, 350000, 400000, 450000, 500000]) {
    assert.ok(Math.abs(calcSDLT(p, 'standard').tax - calcSDLT(p, 'first_time').tax - 5000) < 0.01, `price ${p}`)
  }
})

import { plan2Interest } from '../src/lib/studentLoan.js'
test('student loan Plan 2 interest follows gov.uk: 4.1% to £29,385, 6% from £52,885', () => {
  assert.equal(plan2Interest(25000), 0.041)
  assert.equal(plan2Interest(29385), 0.041)
  assert.equal(plan2Interest(52885), 0.06)
  assert.equal(plan2Interest(90000), 0.06)
  const mid = plan2Interest(41135)   // halfway between the thresholds
  assert.ok(Math.abs(mid - 0.0505) < 1e-9)
})

test('US 2026 brackets match the IRS release (single, top of each band)', () => {
  const edges = US.brackets.map(b => b.max).slice(0, -1)
  assert.deepEqual(edges, [12400, 50400, 105700, 201775, 256225, 640600])
  assert.equal(US.standardDeduction, 16100)
  assert.equal(US.socialSecurityCap, 184500)   // SSA page not reachable from this environment; unverified
})
test('UK 2026/27 constants match gov.uk', async () => {
  const { UK } = await import('../src/lib/ukTax.js')
  assert.equal(UK.personalAllowance, 12570)
  assert.deepEqual(UK.studentLoanPlans.map(p => [p.name, p.threshold]).filter(x => x[0] !== 'None'),
    [['Plan 1', 26900], ['Plan 2', 29385], ['Plan 4 (Scotland)', 33795], ['Plan 5', 25000], ['Postgraduate', 21000]])
})

test('Pension Credit savings: GOV.UK example, £11,000 counts as £2 a week', async () => {
  const { tariffIncome } = await import('../src/lib/pensionCredit.js')
  assert.equal(tariffIncome(11000), 2)
  assert.equal(tariffIncome(10000), 0)
  assert.equal(tariffIncome(10001), 1)
})

test('CGT: matches the GOV.UK worked example (taxable income £20,000, gains £12,600 → £1,728)', async () => {
  const { calcUKCGT } = await import('../src/lib/cgt.js')
  assert.equal(calcUKCGT(12600, 20000 + 12570).tax, 1728)
})
