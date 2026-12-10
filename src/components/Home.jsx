import { Link } from 'react-router-dom'
import { GUIDES, getGuide } from '../content/guides'
import { TOPICS, PUBLISHED, fmtDate } from '../content/guideMeta'
import { PAGE_DATES } from '../data/pageDates'

const TOOLS = [
  { label: 'Salary & take-home pay', path: '/salary' },
  { label: 'Stamp duty', path: '/stamp-duty' },
  { label: 'National Insurance', path: '/national-insurance' },
  { label: 'Capital gains tax', path: '/capital-gains' },
  { label: 'Student loan', path: '/student-loan' },
  { label: 'Pay rise', path: '/pay-rise' },
  { label: 'Mortgage affordability', path: '/mortgage' },
  { label: 'Redundancy pay', path: '/redundancy' },
]

const updated = g => PAGE_DATES[`/guides/${g.slug}/`] || PUBLISHED[g.slug]

function Byline({ g }) {
  return (
    <p className="text-xs text-gray-500">
      Updated {fmtDate(updated(g))} · {g.readMins} min read
    </p>
  )
}

export default function Home() {
  // Most recently published first; the rest of the archive is grouped by topic
  // below so the home page reads as a contents page, not a copy of /guides/.
  const latest = [...GUIDES].sort((x, y) => PUBLISHED[y.slug].localeCompare(PUBLISHED[x.slug])).slice(0, 3)
  const [lead, ...next] = latest
  return (
    <div>
      <section className="mb-10 pb-8 border-b border-gray-200">
        <h1 className="font-display text-3xl md:text-4xl text-gray-800 leading-tight mb-3">
          UK tax and money rules, explained with the arithmetic shown
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Short articles on how UK tax, pay and borrowing actually work, checked against HMRC and GOV.UK.
          Each one comes with a calculator so you can run your own figures. Written and maintained by{' '}
          <Link to="/about" className="text-indigo-600 underline underline-offset-2">Yunsung Nam</Link>,
          who is not a qualified adviser; <Link to="/methodology" className="text-indigo-600 underline underline-offset-2">here is how the numbers are made</Link>.
        </p>
      </section>

      <section className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Newest</p>
        <Link to={`/guides/${lead.slug}`} className="block group mb-6">
          <h2 className="font-display text-2xl text-gray-800 group-hover:text-indigo-600 leading-snug mb-2">{lead.h1}</h2>
          <p className="text-gray-600 leading-relaxed mb-2">{lead.description}</p>
          <Byline g={lead} />
        </Link>
        <div className="grid sm:grid-cols-2 gap-6 border-t border-gray-200 pt-5">
          {next.map(g => (
            <Link key={g.slug} to={`/guides/${g.slug}`} className="block group">
              <h3 className="font-display text-lg text-gray-800 group-hover:text-indigo-600 leading-snug mb-1">{g.h1}</h3>
              <Byline g={g} />
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-xl text-gray-800">By topic</h2>
          <Link to="/guides" className="text-sm text-indigo-600 hover:underline">Archive by date →</Link>
        </div>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
          {TOPICS.map(t => (
            <div key={t.name}>
              <h3 className="text-sm font-semibold text-gray-800 border-b border-gray-200 pb-1.5 mb-2"><Link to={`/topics/${t.slug}`} className="hover:text-indigo-700">{t.name} →</Link></h3>
              <ul className="space-y-1.5 text-sm">
                {t.slugs.map(getGuide).map(g => (
                  <li key={g.slug}>
                    <Link to={`/guides/${g.slug}`} className="text-gray-700 hover:text-indigo-600 hover:underline underline-offset-2">{g.h1}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12 border border-gray-200 bg-white p-6 rounded">
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="font-display text-xl text-gray-800">Calculators</h2>
          <Link to="/calculators" className="text-sm text-indigo-600 hover:underline">All calculators →</Link>
        </div>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
          {TOOLS.map(t => (
            <li key={t.path}>
              <Link to={t.path} className="text-gray-700 hover:text-indigo-600 underline-offset-2 hover:underline">{t.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="text-sm text-gray-600 leading-relaxed">
        <h2 className="font-display text-xl text-gray-800 mb-2">Reference pages</h2>
        <p>
          The <Link to="/uk-tax-rates-2026" className="text-indigo-600 underline underline-offset-2">2026/27 UK tax tables</Link> and
          the <Link to="/us-tax-rates-2026" className="text-indigo-600 underline underline-offset-2">US 2026 tables</Link> list
          every rate the calculators use. <Link to="/tax-cliffs" className="text-indigo-600 underline underline-offset-2">Tax cliffs and quirks</Link> covers
          the points where earning a little more costs you disproportionately.
        </p>
      </section>
    </div>
  )
}
