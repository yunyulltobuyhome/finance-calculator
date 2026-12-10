import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { getGuide } from '../content/guides'
import { TOPICS, PUBLISHED, fmtDate } from '../content/guideMeta'
import { PAGE_DATES } from '../data/pageDates'
import NotFound from './NotFound'

const CALC_LABELS = {
  '/salary': 'Salary & take-home pay', '/national-insurance': 'National Insurance', '/pay-rise': 'Pay rise',
  '/student-loan': 'Student loan', '/redundancy': 'Redundancy pay', '/holiday': 'Holiday entitlement',
  '/stamp-duty': 'Stamp duty', '/mortgage': 'Mortgage affordability', '/buy-vs-rent': 'Rent vs buy',
  '/refinance': 'Refinance', '/retirement': 'Pension', '/capital-gains': 'Capital gains tax',
  '/dividend': 'Dividend tax', '/compound': 'Compound interest', '/credit-card-payoff': 'Credit card payoff',
  '/debt-consolidation': 'Debt consolidation', '/auto-loan': 'Car loan', '/loan': 'Loan repayments',
}

export default function TopicPage() {
  const { topic } = useParams()
  const t = TOPICS.find(x => x.slug === topic)
  if (!t) return <NotFound />
  const guides = t.slugs.map(getGuide).filter(Boolean)
  const canonical = `https://joincalc.com/topics/${t.slug}/`
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.name, url: canonical, description: t.intro,
    hasPart: guides.map(g => ({ '@type': 'Article', headline: g.h1, url: `https://joincalc.com/guides/${g.slug}/` })),
  }
  const crumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://joincalc.com/' },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical },
    ],
  }
  return (
    <div>
      <Helmet>
        <title>{`${t.name}: UK Articles and Calculators | JoinCalc`}</title>
        <meta name="description" content={t.intro} />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <meta property="og:title" content={`${t.name} | JoinCalc`} />
        <meta property="og:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(crumbs)}</script>
      </Helmet>
      <nav className="text-xs text-gray-400 mb-4">
        <Link to="/" className="hover:text-indigo-500">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-600">{t.name}</span>
      </nav>
      <h1 className="font-display text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-3">{t.name}</h1>
      <p className="text-gray-700 leading-relaxed mb-8 max-w-2xl">{t.intro}</p>

      <ol className="divide-y divide-gray-200 border-y border-gray-200 mb-10">
        {guides.map(g => {
          const upd = PAGE_DATES[`/guides/${g.slug}/`] || PUBLISHED[g.slug]
          return (
            <li key={g.slug} className="py-5">
              <Link to={`/guides/${g.slug}`} className="font-display text-xl font-bold text-gray-900 hover:text-indigo-700 leading-snug">{g.h1}</Link>
              <p className="text-gray-700 mt-1 leading-relaxed">{g.description}</p>
              <p className="text-xs text-gray-500 mt-1">Updated {fmtDate(upd)} · {g.readMins} min read</p>
            </li>
          )
        })}
      </ol>

      <section className="border border-gray-200 bg-white p-5 rounded">
        <h2 className="text-lg font-bold text-gray-900 mb-2">Calculators for this topic</h2>
        <ul className="grid sm:grid-cols-2 gap-1.5 text-sm">
          {t.calculators.map(c => (
            <li key={c}><Link to={c} className="text-indigo-700 hover:underline">{CALC_LABELS[c] || c}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
