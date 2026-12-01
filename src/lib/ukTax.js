import { SALARY_TAX_DATA } from '../data/salaryTaxRates.js'

// UK take-home engine, extracted from SalaryCalc so it can be tested directly
// against published HMRC figures. `contribution` is an annual salary-sacrifice
// pension amount: it reduces the base for income tax, NI and student loan alike,
// which is also what lets it restore the personal allowance tapered above £100k.
export const UK = SALARY_TAX_DATA.UK

export function ukTakeHome(gross, contribution = 0, planName = 'None') {
  const incomeBase = Math.max(0, gross - contribution)

  // Personal allowance is withdrawn £1 for every £2 over £100,000.
  const taper = Math.max(0, (incomeBase - UK.taperThreshold) / 2)
  const allowance = Math.max(0, UK.personalAllowance - taper)
  const taxable = Math.max(0, incomeBase - allowance)

  // 20% on the first £37,700 of taxable income, 40% to £125,140, 45% above.
  const basicBand = UK.nationalInsuranceCap - UK.personalAllowance
  const additionalFrom = 125140
  const incomeTax =
    Math.min(taxable, basicBand) * 0.2 +
    Math.max(0, Math.min(taxable, additionalFrom) - basicBand) * 0.4 +
    Math.max(0, taxable - additionalFrom) * 0.45

  // Class 1 NI: 8% between the thresholds, 2% above the upper limit.
  const niMain = Math.max(0, Math.min(incomeBase, UK.nationalInsuranceCap) - UK.nationalInsuranceThreshold)
  const niUpper = Math.max(0, incomeBase - UK.nationalInsuranceCap)
  const nationalInsurance = niMain * UK.nationalInsurance + niUpper * UK.nationalInsuranceUpperRate

  const plan = UK.studentLoanPlans.find(p => p.name === planName) || UK.studentLoanPlans[0]
  const studentLoan = plan.rate > 0 ? Math.max(0, incomeBase - plan.threshold) * plan.rate : 0

  const deductions = {
    incomeTax: Math.round(incomeTax),
    nationalInsurance: Math.round(nationalInsurance),
  }
  if (plan.rate > 0) deductions.studentLoan = Math.round(studentLoan)
  return deductions
}
