import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

// Real corrections, taken from the site's commit history. Each entry says what
// was wrong, what it is now, and the date it was fixed. Add new entries at the
// top; never edit an old one except to fix a typo.
const ENTRIES = [
  { date: '2026-12-06', page: '/guides/how-much-redundancy-pay-uk/', what: 'Worked example: a 45-year-old with 10 years\' service was said to get 15 weeks\' pay (£11,265). Only the years aged 41 to 44 count at 1.5 weeks, so it is 12 weeks: £9,012.' },
  { date: '2026-12-06', page: '/pension-credit/', what: 'The severe disability addition was £76.40 a week and was doubled for every couple. GOV.UK gives £86.05, per qualifying person. The carer addition was £46.00; it is £48.15. Savings over £10,000 were not counted at all; they now add £1 a week per £500.' },
  { date: '2026-12-06', page: '/guides/do-i-pay-tax-on-a-bonus-uk/', what: 'The article said the tax on a bonus month "evens out" over the year. That is true of income tax on a normal code but not of National Insurance or student loan repayments, which are worked out per pay period.' },
  { date: '2026-12-01', page: '/student-loan/', what: 'Repayment thresholds and interest rates were last year\'s. Now Plan 1 £26,900, Plan 2 £29,385, Plan 4 £33,795, Plan 5 £25,000, Postgraduate £21,000, with Plan 2 interest varying with income up to 6%. The "years to repay" figure ignored interest falling as the balance falls and was replaced with a month-by-month projection.' },
  { date: '2026-12-01', page: '/dividend/', what: 'UK dividends were taxed at 0%. They are now taxed at 10.75%, 35.75% and 39.35% above the £500 allowance.' },
  { date: '2026-12-01', page: '/capital-gains/', what: 'The remaining basic rate band was worked out from £50,270 instead of £37,700 of taxable income, so too much of a gain was taxed at 18%. On £40,000 of income, a £20,000 gain showed about £3,060; the correct figure is £3,464.' },
  { date: '2026-12-01', page: '/self-employed/', what: 'The basic rate band widened as the personal allowance tapered, so a £120,000 profit showed £37,432 of income tax instead of £39,432. Class 4 NI was also worked out after pension contributions, which do not reduce it.' },
  { date: '2026-12-01', page: '/inheritance-tax/', what: 'Gifts made in the seven years before death were taken off the estate instead of using up the nil-rate band first, understating the bill by up to £80,000 on a £1,000,000 estate. The 36% charity rate test also used the wrong base.' },
  { date: '2026-12-01', page: '/buy-vs-rent/', what: 'The verdict compared what a buyer owns with what a renter has paid, which favoured renting far too often, and the mortgage balance fell in a straight line. It now compares cost with cost and amortises the loan month by month.' },
  { date: '2026-12-01', page: '/roth-ira/', what: 'IRA contribution limits and income phase-outs were 2025 figures. Now 2026: $7,500, $8,600 at 50 and over, Roth phase-out $153,000 to $168,000 single.' },
]

export default function Corrections() {
  return (
    <div className="max-w-[700px]">
      <Helmet>
        <title>Corrections | JoinCalc</title>
        <meta name="description" content="Every correction made to JoinCalc's articles and calculators, with the date and what was wrong." />
        <link rel="canonical" href="https://joincalc.com/corrections/" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <h1 className="font-display text-3xl font-extrabold text-gray-900 mb-3">Corrections</h1>
      <p className="text-gray-700 leading-relaxed mb-6">
        When a figure on this site turns out to be wrong, it is fixed and listed here with the date. Most of
        these were found by checking each calculator and article against GOV.UK, HMRC and IRS sources line by
        line. If you spot one, <Link to="/contact" className="text-indigo-700 underline underline-offset-2">please say</Link>.
      </p>
      <ol className="space-y-5">
        {ENTRIES.map((e, i) => (
          <li key={i} className="border-l-4 border-indigo-200 pl-4">
            <p className="text-xs text-gray-500 mb-1">{e.date} · <Link to={e.page} className="underline underline-offset-2">{e.page}</Link></p>
            <p className="text-gray-800 leading-relaxed">{e.what}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
