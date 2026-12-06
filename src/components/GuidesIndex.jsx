import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { GUIDES } from '../content/guides'
import { PUBLISHED, fmtDate } from '../content/guideMeta'
import { PAGE_DATES } from '../data/pageDates'

export default function GuidesIndex() {
  const schemaList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'JoinCalc Money Guides',
    url: 'https://joincalc.com/guides',
    numberOfItems: GUIDES.length,
    itemListElement: GUIDES.map((g, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: g.h1,
      url: `https://joincalc.com/guides/${g.slug}`,
    })),
  }

  return (
    <div>
      <Helmet>
        <title>Article Archive: UK Tax & Money, Newest First | JoinCalc</title>
        <meta name="description" content="Plain-English UK money guides on stamp duty, capital gains tax, National Insurance and redundancy pay, each with a free calculator to get your exact figure." />
        <meta name="keywords" content="uk tax guides, stamp duty explained, capital gains tax guide, national insurance explained, redundancy pay guide" />
        <link rel="canonical" href="https://joincalc.com/guides/" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Articles: UK Tax & Finance Explained | JoinCalc" />
        <meta property="og:url" content="https://joincalc.com/guides/" />
        <script type="application/ld+json">{JSON.stringify(schemaList)}</script>
      </Helmet>

      <nav className="text-xs text-gray-400 mb-4">
        <Link to="/" className="hover:text-indigo-500">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-600">Archive</span>
      </nav>
      <h1 className="font-display text-3xl text-gray-800 mb-2">Archive</h1>
      <p className="text-sm text-gray-600 mb-6">
        Every article, newest first, with the date it was first published and the date it was last changed.
        Articles are revised when rates change or a reader reports an error; the{' '}
        <Link to="/methodology" className="text-indigo-600 underline underline-offset-2">methodology page</Link> explains how.
      </p>

      <ol className="divide-y divide-gray-200 border-y border-gray-200">
        {[...GUIDES].sort((x, y) => PUBLISHED[y.slug].localeCompare(PUBLISHED[x.slug]) || x.h1.localeCompare(y.h1)).map(g => {
          const upd = PAGE_DATES[`/guides/${g.slug}/`]
          return (
            <li key={g.slug} className="py-4">
              <Link to={`/guides/${g.slug}`} className="font-display text-lg text-gray-800 hover:text-indigo-600 leading-snug">{g.h1}</Link>
              <p className="text-sm text-gray-600 mt-1 leading-relaxed">{g.description}</p>
              <p className="text-xs text-gray-500 mt-1">
                Published {fmtDate(PUBLISHED[g.slug])}{upd && upd !== PUBLISHED[g.slug] ? ` · updated ${fmtDate(upd)}` : ''} · {g.readMins} min read
              </p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
