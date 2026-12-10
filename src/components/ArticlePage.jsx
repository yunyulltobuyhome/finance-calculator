import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { getGuide } from '../content/guides'
import { PUBLISHED, fmtDate, topicOf } from '../content/guideMeta'
import { PAGE_DATES } from '../data/pageDates'
import BarChart from './BarChart'
import { CHARTS } from '../content/charts'
import { SCENARIOS } from '../content/scenarios'

// Questions that add something the body does not already say. The rest of each
// article's old FAQ block restated its own tables, which read as filler.
const KEEP_QUESTIONS = new Set([
  'Is it worth turning down a pay rise to avoid the 60% trap?',
  'How much can I pay into a pension and still get tax relief?',
  'When do I have to pay stamp duty?',
  'Is stamp duty different in Scotland and Wales?',
  'Can I add stamp duty to my mortgage?',
  'Do I pay CGT when I sell my home?',
  'Do I pay National Insurance after State Pension age?',
  'Does National Insurance count towards my pension?',
  'Does my employer have to pay enhanced redundancy?',
  'Should I pay off my credit card or save?',
  'Does a balance transfer hurt my credit score?',
  'Should I include my mortgage or student loan?',
  'What if I cannot afford the minimums?',
  'Is a workplace pension taxed when I draw it?',
  'Do employer pension contributions count towards NI?',
  'Do I have to tell HMRC I got a new job after redundancy?',
  'Does redundancy pay affect my tax code at my new job?',
  'Is redundancy pay taxed differently if I retire instead of getting a new job?',
  'Is it always better to take dividends than salary?',
  'Can I choose to repay less after a pay rise?',
  'Does overpaying my student loan voluntarily reduce future repayments?',
])

export default function ArticlePage() {
  const { slug } = useParams()
  const guide = getGuide(slug)
  if (!guide) return <Navigate to="/guides" replace />

  const canonical = `https://joincalc.com/guides/${guide.slug}/`
  const related = (guide.related || []).map(getGuide).filter(Boolean)

  const schemaArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.h1,
    description: guide.description,
    image: 'https://joincalc.com/og-image.png',
    author: { '@type': 'Person', name: 'Yunsung Nam', url: 'https://joincalc.com/about/' },
    publisher: {
      '@type': 'Organization',
      name: 'JoinCalc',
      logo: { '@type': 'ImageObject', url: 'https://joincalc.com/favicon.svg' },
    },
    mainEntityOfPage: canonical,
    datePublished: PUBLISHED[guide.slug],
    articleSection: topicOf(guide.slug)?.name,
    dateModified: PAGE_DATES[`/guides/${guide.slug}/`] || PUBLISHED[guide.slug],
  }
  const schemaBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://joincalc.com' },
      topicOf(guide.slug)
        ? { '@type': 'ListItem', position: 2, name: topicOf(guide.slug).name, item: `https://joincalc.com/topics/${topicOf(guide.slug).slug}/` }
        : { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://joincalc.com/guides/' },
      { '@type': 'ListItem', position: 3, name: guide.h1, item: canonical },
    ],
  }

  return (
    <article className="max-w-[700px] mx-auto">
      <Helmet>
        <title>{guide.title}</title>
        <meta name="description" content={guide.description} />
        <meta name="keywords" content={guide.keywords} />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={guide.title} />
        <meta property="og:description" content={guide.description} />
        <meta property="og:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify(schemaArticle)}</script>
        <script type="application/ld+json">{JSON.stringify(schemaBreadcrumb)}</script>
      </Helmet>

      <nav className="text-xs text-gray-400 mb-4">
        <Link to="/" className="hover:text-indigo-500">Home</Link>
        <span className="mx-2">›</span>
        {topicOf(guide.slug)
          ? <Link to={`/topics/${topicOf(guide.slug).slug}`} className="hover:text-indigo-500">{topicOf(guide.slug).name}</Link>
          : <Link to="/guides" className="hover:text-indigo-500">Articles</Link>}
        <span className="mx-2">›</span>
        <span className="text-gray-600">{guide.h1}</span>
      </nav>

      <h1 className="font-display text-[2rem] md:text-[2.5rem] font-extrabold text-gray-900 leading-[1.15] mb-3">{guide.h1}</h1>
      <p className={`text-xs text-gray-400 ${guide.source ? 'mb-1' : 'mb-5'}`}>
        By <Link to="/about" className="underline underline-offset-2">Yunsung Nam</Link> · Published {fmtDate(PUBLISHED[guide.slug])}{PAGE_DATES[`/guides/${guide.slug}/`] && PAGE_DATES[`/guides/${guide.slug}/`] !== PUBLISHED[guide.slug] ? ` · Updated ${fmtDate(PAGE_DATES[`/guides/${guide.slug}/`])}` : ''} · {guide.readMins} min read
      </p>
      {guide.source && (
        <p className="text-xs text-emerald-700 bg-emerald-50 inline-flex items-center gap-1 rounded-full px-2.5 py-1 mb-5">
          Based on {guide.source} published rules
        </p>
      )}

      <div className="border-l-4 border-indigo-600 bg-indigo-50 px-5 py-4 my-6">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-800 mb-1">The short answer</p>
        <p className="text-base leading-relaxed text-gray-900">{guide.description}</p>
      </div>

      <div className="prose-article"><p className="mb-4">{guide.intro}</p></div>

      <div className="prose-article space-y-9">
        {[...guide.sections, ...(guide.faq || []).filter(f => KEEP_QUESTIONS.has(f.q)).map(f => ({ h2: f.q, body: [f.a] }))].map((s, i) => (
          <section key={i}>
            <h2 className="text-2xl font-bold text-gray-900 leading-snug mb-3">{s.h2}</h2>
            {s.body?.map((p, j) => (
              <p key={j} className="mb-4">{p}</p>
            ))}
            {s.list && (
              <ul className="list-disc pl-6 space-y-2 mb-4">
                {s.list.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            )}
            {CHARTS[guide.slug] && CHARTS[guide.slug].after === i && <BarChart chart={CHARTS[guide.slug]} />}
            {s.table && (
              <div className="overflow-x-auto mt-2">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      {s.table.headers.map((h, j) => (
                        <th key={j} className="text-left p-2 border border-gray-200 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((row, j) => (
                      <tr key={j} className={j % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        {row.map((cell, k) => (
                          <td key={k} className={`p-2 border border-gray-200 ${k === 1 ? 'font-semibold text-indigo-600' : ''}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {s.table.note && <p className="text-xs text-gray-400 mt-2">{s.table.note}</p>}
              </div>
            )}
          </section>
        ))}
      </div>

      {SCENARIOS[guide.slug] && (
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 leading-snug mb-1">{SCENARIOS[guide.slug].h2}</h2>
          <p className="text-sm text-gray-500 mb-4">Illustrative examples, not real people. The figures follow the 2026/27 rules set out above.</p>
          <div className="space-y-4">
            {SCENARIOS[guide.slug].cases.map(c => (
              <div key={c.title} className="border-l-4 border-indigo-200 pl-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{c.title}</h3>
                <p className="font-serif text-lg leading-relaxed text-gray-800">{c.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <p className="mt-8 font-serif text-lg text-gray-800">
        To run this with your own numbers, use the{' '}
        <Link to={guide.tool.path} className="text-indigo-600 underline underline-offset-2">{guide.tool.label}</Link>.
      </p>

      {/* Related guides — internal linking + extra pageviews per session */}
      {related.length > 0 && (
        <div className="mt-8 border-t border-gray-100 pt-6">
          <h2 className="text-base font-bold text-gray-800 mb-3">Read next</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map(r => (
              <Link key={r.slug} to={`/guides/${r.slug}`}
                className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-indigo-300 hover:bg-indigo-50 transition-colors">
                <p className="text-sm font-bold text-gray-800">{r.h1}</p>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">{r.description}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <p className="mt-8 text-sm text-gray-700">
        Spotted a figure that looks wrong, or a question this does not answer?{' '}
        <Link to="/contact" className="text-indigo-700 underline underline-offset-2">Tell me</Link>; corrections are
        made and dated on the page.
      </p>
      <p className="mt-4 text-xs text-gray-500 leading-relaxed border-t border-gray-200 pt-4">
        General information, not advice. Rates and thresholds change; check GOV.UK for the current figures before
        you act on anything here, and see an accountant or adviser for your own circumstances.
      </p>
    </article>
  )
}
