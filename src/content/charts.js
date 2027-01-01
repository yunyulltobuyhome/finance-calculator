// Charts shown in articles. Every value here also appears in the article's own
// table or text, worked out with the engines in src/lib; `after` is the index
// of the section the chart sits in, above that section's table.
const gbp = v => '£' + Math.round(v).toLocaleString('en-GB')
const pct = v => v + '%'

export const CHARTS = {
  'how-much-is-a-tv-licence-uk': {
    after: 2, format: gbp, title: 'TV Licence cost for a shared house on separate tenancies, by number of people',
    bars: [
      { label: '2 people', value: 360 }, { label: '3 people', value: 540 },
      { label: '4 people', value: 720, highlight: true }, { label: '5 people', value: 900 },
      { label: '6 people', value: 1080 },
    ],
  },
  'do-i-pay-tax-on-uk-savings-if-i-live-abroad': {
    after: 2, format: gbp, title: 'UK tax on £6,000 of savings interest for someone abroad, by other UK income',
    bars: [
      { label: 'No other UK income', value: 0 }, { label: '£15,000 other income', value: 486 },
      { label: '£30,000 other income', value: 1000, highlight: true },
    ],
  },
  'how-much-is-the-national-minimum-wage-uk': {
    after: 1, format: gbp, title: 'Take-home pay a year at £12.71 an hour, by hours a week',
    bars: [
      { label: '16 hours', value: 10574.72 }, { label: '30 hours', value: 17794.60 },
      { label: '37.5 hours', value: 21364.50, highlight: true }, { label: '40 hours', value: 22554.80 },
    ],
  },
  'is-it-worth-deferring-the-state-pension-uk': {
    after: 0, format: v => '£' + v.toFixed(2), title: 'Extra State Pension a week, full new State Pension, by weeks deferred',
    bars: [
      { label: '9 weeks', value: 2.41 }, { label: '26 weeks', value: 6.97 },
      { label: '52 weeks', value: 13.94, highlight: true }, { label: '104 weeks', value: 27.88 },
      { label: '156 weeks', value: 41.83 }, { label: '260 weeks', value: 69.71 },
    ],
  },
  'how-much-is-shared-parental-pay-uk': {
    after: 1, format: gbp, title: 'Household statutory pay, mother on £600 a week, by weeks of maternity pay before switching to ShPP',
    bars: [
      { label: '2 weeks', value: 8269.84 }, { label: '6 weeks', value: 9652.56, highlight: true },
      { label: '22 weeks', value: 9652.56 }, { label: '39 weeks', value: 9652.56 },
    ],
  },
  'how-much-is-the-cold-weather-payment-uk': {
    after: 1, format: gbp, title: 'Cold Weather Payments in a winter, by number of cold spells',
    bars: [
      { label: '1 spell', value: 25 }, { label: '2 spells', value: 50 },
      { label: '4 spells', value: 100 }, { label: '6 spells', value: 150 },
      { label: '8 spells', value: 200, highlight: true },
    ],
  },
  'can-i-get-tax-free-childcare-uk': {
    after: 1, format: gbp, title: 'Tax-Free Childcare top-up a year, one child, by monthly childcare bill',
    bars: [
      { label: '£300 a month', value: 720 }, { label: '£500 a month', value: 1200 },
      { label: '£800 a month', value: 1920 }, { label: '£833 a month', value: 2000, highlight: true },
      { label: '£1,200 a month', value: 2000 },
    ],
  },
  'can-i-get-pension-credit-with-full-state-pension-uk': {
    after: 1, format: gbp, title: 'Pension Credit a week with the severe disability amount, single pensioner, by other weekly income',
    bars: [
      { label: '£200.00', value: 124.05 }, { label: '£220.00', value: 104.05 },
      { label: '£238.00', value: 86.05 }, { label: '£241.30', value: 82.75, highlight: true },
    ],
  },
  'do-i-pay-tax-on-my-uk-pension-if-i-live-abroad': {
    after: 1, format: gbp, title: 'Yearly gap between a frozen and a 2.5%-rising full new State Pension',
    bars: [
      { label: 'After 5 years', value: 1648.86 }, { label: 'After 10 years', value: 3514.39 },
      { label: 'After 15 years', value: 5625.07, highlight: true },
    ],
  },
  'can-i-transfer-my-isa-to-another-provider-uk': {
    after: 1, format: gbp, title: 'Yearly tax at 40% after withdrawing an ISA instead of transferring it',
    bars: [
      { label: '£30,000 withdrawn', value: 0 }, { label: '£50,000 withdrawn', value: 280 },
      { label: '£100,000 withdrawn', value: 1080, highlight: true },
    ],
  },
  'do-i-pay-tax-on-a-car-allowance-uk': {
    after: 1, format: gbp, title: 'Income tax at 20% on a £6,000 car allowance, by business miles',
    bars: [
      { label: '0 miles', value: 1200, highlight: true }, { label: '4,000 miles', value: 760 },
      { label: '8,000 miles', value: 320 }, { label: '12,000 miles', value: 0 },
    ],
  },
  'do-i-pay-tax-on-premium-bonds-uk': {
    after: 3, format: v => v.toFixed(2) + '%', title: 'Net return on £40,000 in a 4% account, by tax band',
    bars: [
      { label: 'Basic rate', value: 3.7 }, { label: 'Higher rate', value: 2.9 },
      { label: 'Additional rate', value: 2.2, highlight: true },
    ],
  },
  'do-i-pay-tax-on-lottery-or-gambling-winnings-uk': {
    after: 1, format: gbp, title: 'Yearly tax on interest from a win at 4%, with a £30,000 salary',
    bars: [
      { label: '£50,000 win', value: 200 }, { label: '£100,000 win', value: 600 },
      { label: '£250,000 win', value: 1800 }, { label: '£500,000 win', value: 3800 },
      { label: '£1,000,000 win', value: 11846, highlight: true },
    ],
  },
  'is-pip-taxable-and-means-tested-uk': {
    after: 0, format: gbp, title: 'PIP a year by combination of rates, 2026/27',
    bars: [
      { label: 'Mobility lower only', value: 1575.6 }, { label: 'Daily living lower only', value: 3988.4 },
      { label: 'Mobility higher only', value: 4160 }, { label: 'Both lower', value: 5564 },
      { label: 'Daily higher only', value: 5959.2 }, { label: 'Daily higher, mobility lower', value: 7534.8 },
      { label: 'Daily lower, mobility higher', value: 8148.4 }, { label: 'Both higher', value: 10119.2, highlight: true },
    ],
  },
  'attendance-allowance-rates-uk': {
    after: 2, format: gbp, title: 'Yearly gain from lower-rate Attendance Allowance with Pension Credit, single pensioner, by other weekly income',
    bars: [
      { label: '£180.00', value: 8463 }, { label: '£241.30', value: 8291.4, highlight: true },
      { label: '£280.00', value: 6279 }, { label: '£324.05', value: 3988.4 },
    ],
  },
  'do-i-need-to-file-a-self-assessment-tax-return-uk': {
    after: 2, format: gbp, title: 'Late filing penalties on a return with £10,000 of tax due',
    bars: [
      { label: 'Up to 3 months', value: 100 }, { label: '6 months, before charge', value: 1000 },
      { label: 'Just over 6 months', value: 1500 }, { label: 'Just over 12 months', value: 2000, highlight: true },
    ],
  },
  'how-much-tax-on-dividends-from-shares-uk': {
    after: 1, format: gbp, title: 'Tax on £5,000 of dividends, by salary',
    bars: [
      { label: '£30,000 salary', value: 483.75 }, { label: '£45,000 salary', value: 483.75 },
      { label: '£60,000 salary', value: 1608.75, highlight: true },
    ],
  },
  'how-much-tax-do-i-pay-on-a-company-car-uk': {
    after: 1, format: gbp, title: 'Yearly tax at 40% on a £35,000 company car, by type',
    bars: [
      { label: 'Electric', value: 560 }, { label: 'Hybrid 40-69 mi', value: 1400 },
      { label: 'Hybrid under 30 mi', value: 2240 }, { label: 'Petrol 100g', value: 3640 },
      { label: 'Petrol 120g', value: 4200 }, { label: 'Petrol 150g', value: 5040 },
      { label: 'Petrol 170g+', value: 5180, highlight: true },
    ],
  },
  'is-universal-credit-taxable-and-means-tested-uk': {
    after: 1, format: gbp, title: 'Universal Credit a month for a single parent with one child, by earnings',
    bars: [
      { label: '£0', value: 728.84, highlight: true }, { label: '£500', value: 728.84 },
      { label: '£1,000', value: 569.34 }, { label: '£1,500', value: 294.34 },
      { label: '£2,000', value: 19.34 },
    ],
  },
  'how-much-is-the-state-pension-uk': {
    after: 2, format: gbp, title: 'Extra new State Pension a year from deferring, by weeks deferred',
    bars: [
      { label: '26 weeks', value: 363.48 }, { label: '52 weeks', value: 727.48 },
      { label: '104 weeks', value: 1455.48 }, { label: '156 weeks', value: 2182.96, highlight: true },
    ],
  },
  'how-much-tax-on-a-pension-lump-sum-uk': {
    after: 1, format: gbp, title: 'Tax on cashing in a whole pension pot in one year, with a full State Pension',
    bars: [
      { label: '£20,000 pot', value: 2995.52 }, { label: '£50,000 pot', value: 7495.52 },
      { label: '£100,000 pot', value: 22451.04 }, { label: '£200,000 pot', value: 59349.42, highlight: true },
    ],
  },
  'can-i-claim-tax-back-for-travelling-to-work-uk': {
    after: 2, format: gbp, title: 'Tax relief at 20% on 60-mile round trips to a temporary workplace, by days a week',
    bars: [
      { label: '1 day', value: 303.6 }, { label: '2 days', value: 607.2 },
      { label: '3 days', value: 910.8 }, { label: '5 days', value: 1290, highlight: true },
    ],
  },
  'how-much-capital-gains-tax-on-shares-uk': {
    after: 1, format: gbp, title: 'Capital Gains Tax on selling pooled shares at £20, £60,000 salary',
    bars: [
      { label: '500 shares', value: 240 }, { label: '1,000 shares', value: 1200 },
      { label: '1,500 shares', value: 2160 }, { label: '2,000 shares', value: 3120, highlight: true },
    ],
  },
  'is-salary-sacrifice-for-an-electric-car-worth-it-uk': {
    after: 1, format: gbp, title: 'Real yearly cost of giving up £6,000 for a £40,000 electric car, by salary',
    bars: [
      { label: '£30,000', value: 4640 }, { label: '£40,000', value: 4640 },
      { label: '£70,000', value: 4120 }, { label: '£110,000', value: 3240, highlight: true },
    ],
  },
  'do-i-pay-tax-on-a-gift-of-money-from-parents-uk': {
    after: 2, format: gbp, title: 'Inheritance Tax on a £425,000 gift, by years between gift and death',
    bars: [
      { label: 'Under 3', value: 37600, highlight: true }, { label: '3 to 4', value: 30080 },
      { label: '4 to 5', value: 22560 }, { label: '5 to 6', value: 15040 },
      { label: '6 to 7', value: 7520 }, { label: '7 or more', value: 0 },
    ],
  },
  'do-pensioners-pay-council-tax-uk': {
    after: 0, format: gbp, title: 'Average Band D Council Tax in England, 2026/27, after each discount',
    bars: [
      { label: 'No discount', value: 2392, highlight: true }, { label: 'Living alone, 25%', value: 1794 },
      { label: 'All disregarded, 50%', value: 1196 }, { label: 'SMI living alone, 100%', value: 0 },
    ],
  },
  'how-much-tax-is-on-a-litre-of-petrol-uk': {
    after: 0, format: v => v.toFixed(2) + 'p', title: 'Tax in a litre of petrol at four pump prices',
    bars: [
      { label: '130p', value: 74.62 }, { label: '140p', value: 76.28 },
      { label: '150p', value: 77.95 }, { label: '160p', value: 79.62, highlight: true },
    ],
  },
  'can-i-pay-into-someone-elses-pension-uk': {
    after: 2, format: gbp, title: 'In a child\'s pension from £2,880 a year with 20% relief, before growth',
    bars: [
      { label: '5 years', value: 18000 }, { label: '10 years', value: 36000 },
      { label: '18 years', value: 64800, highlight: true },
    ],
  },
  'how-long-does-a-tax-refund-take-uk': {
    after: 2, format: gbp, title: 'Income tax refund after leaving a £30,000 job, by months worked',
    bars: [
      { label: '3 months', value: 871.5 }, { label: '6 months', value: 1257, highlight: true },
      { label: '9 months', value: 628.5 },
    ],
  },
  'is-a-lifetime-isa-worth-it-uk': {
    after: 2, format: gbp, title: 'Total Lifetime ISA bonus paying £4,000 a year until 50, by age at opening',
    bars: [
      { label: 'Opened at 18', value: 32000, highlight: true }, { label: 'Opened at 25', value: 25000 },
      { label: 'Opened at 30', value: 20000 }, { label: 'Opened at 35', value: 15000 },
      { label: 'Opened at 39', value: 11000 },
    ],
  },
  'how-much-can-i-earn-before-paying-national-insurance-uk': {
    after: 1, format: gbp, title: 'Employee National Insurance a year at the same weekly pay, category A',
    bars: [
      { label: '£242 a week', value: 0 }, { label: '£300 a week', value: 241.28 },
      { label: '£500 a week', value: 1073.28 }, { label: '£1,000 a week', value: 3050.32, highlight: true },
    ],
  },
  'can-i-claim-tax-back-on-work-expenses-uk': {
    after: 1, format: gbp, title: 'Yearly tax relief from a flat rate expense at 20%, by job',
    bars: [
      { label: 'Not listed (£60)', value: 12 }, { label: 'Agriculture (£100)', value: 20 },
      { label: 'Health roles (£125)', value: 25 }, { label: 'Joiners (£140)', value: 28 },
      { label: 'Ambulance (£185)', value: 37 }, { label: 'Cabin crew (£720)', value: 144 },
      { label: 'Pilots (£1,022)', value: 204.4, highlight: true },
    ],
  },
  'how-much-inheritance-tax-on-a-house-uk': {
    after: 1, format: gbp, title: 'Inheritance Tax on a home plus £50,000, single person leaving it to children',
    bars: [
      { label: '£250,000 home', value: 0 }, { label: '£350,000 home', value: 0 },
      { label: '£450,000 home', value: 0 }, { label: '£600,000 home', value: 60000 },
      { label: '£800,000 home', value: 140000 }, { label: '£1,150,000 home', value: 280000, highlight: true },
    ],
  },
  'high-income-child-benefit-charge-explained-uk': {
    after: 1, format: gbp, title: 'Child Benefit charge with two children, by adjusted net income',
    bars: [
      { label: '£60,000', value: 0 }, { label: '£62,000', value: 233.74 },
      { label: '£65,000', value: 584.35 }, { label: '£70,000', value: 1168.7 },
      { label: '£75,000', value: 1753.05 }, { label: '£80,000+', value: 2337.4, highlight: true },
    ],
  },
  'do-i-pay-tax-on-my-state-pension-uk': {
    after: 1, format: gbp, title: 'Income tax a year with the full State Pension plus a private pension',
    bars: [
      { label: '£5,000 private', value: 995.52 }, { label: '£10,000 private', value: 1995.52 },
      { label: '£15,000 private', value: 2995.52 }, { label: '£20,000 private', value: 3995.52 },
      { label: '£40,000 private', value: 8451.04, highlight: true },
    ],
  },
  'do-i-pay-capital-gains-tax-when-selling-a-house-uk': {
    after: 1, format: gbp, title: 'Tax on a £120,000 gain from a house owned 15 years, by years lived in, £40,000 salary',
    bars: [
      { label: '15 years', value: 0 }, { label: '10 years', value: 6823.8 },
      { label: '7.5 years', value: 11623.8 }, { label: '5 years', value: 16423.8 },
      { label: '2 years', value: 22183.8 }, { label: 'Never', value: 27463.8, highlight: true },
    ],
  },
  'do-i-pay-tax-on-crypto-uk': {
    after: 2, format: gbp, title: 'Capital Gains Tax on a £20,000 crypto gain, by salary',
    bars: [
      { label: '£25,000 salary', value: 3060 }, { label: '£45,000 salary', value: 3763.8 },
      { label: '£60,000 salary', value: 4080, highlight: true },
    ],
  },
  'self-assessment-payments-on-account-explained-uk': {
    after: 1, format: gbp, title: 'Due on 31 January in the first year of Self Assessment, by profit',
    bars: [
      { label: '£15,000', value: 632 }, { label: '£20,000', value: 2898 },
      { label: '£30,000', value: 6798 }, { label: '£40,000', value: 10698 },
      { label: '£60,000', value: 20833.5, highlight: true },
    ],
  },
  'is-statutory-sick-pay-and-maternity-pay-taxed-uk': {
    after: 2, format: gbp, title: 'Total Statutory Maternity Pay over 39 weeks, by salary',
    bars: [
      { label: '£25,000', value: 9008.7 }, { label: '£35,000', value: 10047.18 },
      { label: '£50,000', value: 11604.84 }, { label: '£70,000', value: 13681.8, highlight: true },
    ],
  },
  'do-i-pay-tax-and-ni-on-redundancy-pay-uk': {
    after: 1, format: gbp, title: 'Income tax on £10,000 of redundancy pay above £30,000, by other income in the year',
    bars: [
      { label: '£20,000', value: 2000 }, { label: '£35,000', value: 2000 },
      { label: '£45,000', value: 2946 }, { label: '£60,000', value: 4000 },
      { label: '£95,000', value: 5000, highlight: true },
    ],
  },
  'how-is-rental-income-taxed-uk': {
    after: 1, format: gbp, title: 'Tax on a £12,000 buy-to-let profit with £6,000 of mortgage interest, by salary',
    bars: [
      { label: '£30,000 salary', value: 1200 }, { label: '£45,000 salary', value: 2546 },
      { label: '£60,000 salary', value: 3600 }, { label: '£130,000 salary', value: 4200, highlight: true },
    ],
  },
  'do-i-pay-tax-on-side-hustle-income-uk': {
    after: 2, format: gbp, title: 'Income tax on side income for a £30,000 employee, cheaper method',
    bars: [
      { label: '£800 takings', value: 0 }, { label: '£2,500 takings', value: 300 },
      { label: '£6,000 takings', value: 700 }, { label: '£15,000 takings', value: 2700, highlight: true },
    ],
  },
  'do-i-pay-tax-on-savings-interest-uk': {
    after: 2, format: gbp, title: 'Tax on £1,800 of savings interest, by other income',
    bars: [
      { label: '£14,000 wages', value: 0 }, { label: '£35,000 wages', value: 160 },
      { label: '£60,000 wages', value: 520 }, { label: '£130,000 wages', value: 810, highlight: true },
    ],
  },
  'how-much-tax-on-a-second-job-uk': {
    after: 1, format: gbp, title: 'Income tax due on £10,000 from a second job, by main salary',
    bars: [
      { label: 'Main job £30,000', value: 2000 }, { label: 'Main job £45,000', value: 2946, highlight: true },
      { label: 'Main job £55,000', value: 4000 },
    ],
  },
  'uk-marginal-tax-rate-by-income-2026': {
    after: 0, format: pct, title: 'Tax and NI on the next £1,000 you earn, 2026/27 (no student loan)',
    bars: [
      { label: 'Up to £12,570', value: 0 },
      { label: '£12,570-£50,270', value: 28 },
      { label: '£50,270-£100,000', value: 42 },
      { label: '£100,000-£125,140', value: 62, highlight: true },
      { label: 'Over £125,140', value: 47 },
    ],
  },
  'take-home-pay-on-30k-40k-50k-60k-uk-2026': {
    after: 0, format: v => v.toFixed(1) + '%', title: 'Share of salary you keep after income tax and NI, 2026/27',
    bars: [
      { label: '£25,000', value: 86.1 }, { label: '£30,000', value: 83.7 }, { label: '£40,000', value: 80.8 },
      { label: '£50,000', value: 79.0 }, { label: '£60,000', value: 75.6 }, { label: '£80,000', value: 71.2 },
      { label: '£100,000', value: 68.6 },
    ],
  },
  'student-loan-repayments-explained': {
    after: 2, format: gbp, title: 'Total repaid on a £50,000 Plan 2 loan, by starting salary',
    note: 'Projection: 3% pay rises, thresholds up 2% a year, 2026/27 interest rules held constant.',
    bars: [
      { label: '£25,000', value: 4000 }, { label: '£30,000', value: 21000 }, { label: '£35,000', value: 43000 },
      { label: '£40,000', value: 64000 }, { label: '£50,000', value: 107000, highlight: true },
      { label: '£60,000', value: 104000 }, { label: '£75,000', value: 79000 },
    ],
  },
  'how-compound-interest-works': {
    after: 1, format: gbp, title: '£200 a month at 6%: what the pot is worth',
    bars: [
      { label: 'After 10 years', value: 32776 }, { label: 'After 20 years', value: 92408 },
      { label: 'After 30 years', value: 200903 }, { label: 'After 40 years', value: 398298, highlight: true },
    ],
  },
  'stamp-duty-on-every-house-price-uk-2026': {
    after: 0, format: gbp, title: 'Stamp duty for a home mover, England and Northern Ireland',
    bars: [
      { label: '£200,000', value: 1500 }, { label: '£250,000', value: 2500 }, { label: '£300,000', value: 5000 },
      { label: '£350,000', value: 7500 }, { label: '£400,000', value: 10000 }, { label: '£500,000', value: 15000 },
      { label: '£750,000', value: 27500 }, { label: '£1,000,000', value: 43750 },
    ],
  },
  'how-much-capital-gains-tax-uk': {
    after: 1, format: gbp, title: 'CGT on a £20,000 gain in 2026/27, by income',
    bars: [
      { label: '£25,000 income', value: 3060 }, { label: '£40,000 income', value: 3464 },
      { label: '£50,000 income', value: 4064 }, { label: '£60,000 income', value: 4080 },
    ],
  },
  'what-does-1000-in-your-pension-really-cost-uk': {
    after: 1, format: gbp, title: 'Take-home pay given up for £1,000 into a pension (salary sacrifice)',
    bars: [
      { label: '£25,000-£50,000', value: 720 }, { label: '£60,000-£100,000', value: 580 },
      { label: '£105,000-£120,000', value: 380, highlight: true },
    ],
  },
  'is-marriage-allowance-worth-it-uk': {
    after: 1, format: gbp, title: 'Couple\'s yearly saving, by the lower earner\'s income',
    bars: [
      { label: 'Up to £11,310', value: 252, highlight: true }, { label: '£11,500', value: 214 },
      { label: '£11,800', value: 154 }, { label: '£12,000', value: 114 }, { label: '£12,300', value: 54 },
      { label: '£12,570+', value: 0 },
    ],
  },
  'why-is-my-tax-code-br-0t-or-lower-than-1257l': {
    after: 0, format: v => '£' + v.toFixed(2), title: 'Income tax a month on a £30,000 job, by tax code',
    bars: [
      { label: '1383M', value: 269.5 }, { label: '1257L', value: 290.5, highlight: true }, { label: '1100L', value: 316.67 },
      { label: 'BR or 0T', value: 500 }, { label: 'K475', value: 579.17 }, { label: 'D0', value: 1000 },
    ],
  },
}
