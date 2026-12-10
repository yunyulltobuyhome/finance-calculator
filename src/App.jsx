import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import FIRECalc from './components/FIRECalc'
import DividendCalc from './components/DividendCalc'
import LoanCalc from './components/LoanCalc'
import CompoundCalc from './components/CompoundCalc'
import SalaryCalc from './components/SalaryCalc'
import StateTaxComparison from './components/StateTaxComparison'
import BuyVsRentCalc from './components/BuyVsRentCalc'
import StampDutyCalc from './components/StampDutyCalc'
import CapitalGainsCalc from './components/CapitalGainsCalc'
import InheritanceTaxCalc from './components/InheritanceTaxCalc'
import MortgageAffordabilityCalc from './components/MortgageAffordabilityCalc'
import RetirementCalc from './components/RetirementCalc'
import RedundancyCalc from './components/RedundancyCalc'
import NICalc from './components/NICalc'
import HolidayCalc from './components/HolidayCalc'
import StudentLoanCalc from './components/StudentLoanCalc'
import RothIRACalc from './components/RothIRACalc'
import SelfEmployedCalc from './components/SelfEmployedCalc'
import CorporationTaxCalc from './components/CorporationTaxCalc'
import PensionCreditCalc from './components/PensionCreditCalc'
import SocialSecurityCalc from './components/SocialSecurityCalc'
import Privacy from './components/Privacy'
import TermsOfService from './components/TermsOfService'
import About from './components/About'
import Contact from './components/Contact'
import Methodology from './components/Methodology'
import TaxCliffs from './components/TaxCliffs'
import Home from './components/Home'
import Calculators from './components/Calculators'
import TopicPage from './components/TopicPage'
import Corrections from './components/Corrections'
import { TOPICS, topicOf } from './content/guideMeta'
import VATCalc from './components/VATCalc'
import PayRiseCalc from './components/PayRiseCalc'
import CreditCardPayoffCalc from './components/CreditCardPayoffCalc'
import AutoLoanCalc from './components/AutoLoanCalc'
import RefinanceCalc from './components/RefinanceCalc'
import HourlyToSalaryCalc from './components/HourlyToSalaryCalc'
import DebtConsolidationCalc from './components/DebtConsolidationCalc'
import TaxTablesUK from './components/TaxTablesUK'
import TaxTablesUS from './components/TaxTablesUS'
import GuidesIndex from './components/GuidesIndex'
import ArticlePage from './components/ArticlePage'
import NotFound from './components/NotFound'
import EmbedCalc from './components/EmbedCalc'
import Logo from './components/Logo'
import ResultActions from './components/ResultActions'
import CookieConsent from './components/CookieConsent'
import { NEXT_STEPS } from './data/nextSteps'
import { editedLabel } from './lib/pageDate'
import { PAGE_DATES } from './data/pageDates.js'

// Calculator → matching in-depth guide, for a tool↔content funnel (more
// pageviews per session = more ad impressions, plus better dwell time/SEO).
const CALC_GUIDE = {
  '/stamp-duty': { slug: 'how-is-stamp-duty-calculated-uk', label: 'How is stamp duty calculated?' },
  '/capital-gains': { slug: 'how-much-capital-gains-tax-uk', label: 'How much capital gains tax will I pay?' },
  '/national-insurance': { slug: 'how-is-national-insurance-calculated-uk', label: 'How is National Insurance calculated?' },
  '/redundancy': { slug: 'how-much-redundancy-pay-uk', label: 'How much redundancy pay am I entitled to?' },
  '/salary': { slug: 'how-to-calculate-take-home-pay-uk', label: 'How to calculate your take-home pay' },
  '/vat': { slug: 'uk-vat-rates-explained', label: 'UK VAT rates explained' },
  '/compound': { slug: 'how-compound-interest-works', label: 'How compound interest works' },
  '/student-loan': { slug: 'student-loan-repayments-explained', label: 'UK student loan repayments explained' },
  '/mortgage': { slug: 'how-much-can-i-borrow-for-a-mortgage', label: 'How much can I borrow for a mortgage?' },
  '/fire': { slug: 'what-is-a-fire-number', label: 'What is a FIRE number?' },
  '/pay-rise': { slug: 'how-to-calculate-take-home-pay-uk', label: 'How to calculate your take-home pay' },
  '/credit-card-payoff': { slug: 'how-to-pay-off-credit-card-debt-fast', label: 'How to pay off credit card debt fast' },
  '/auto-loan': { slug: 'how-much-car-can-i-afford', label: 'How much car can I afford?' },
  '/refinance': { slug: 'should-i-refinance-my-mortgage', label: 'Should I refinance my mortgage?' },
  '/hourly-to-salary': { slug: 'how-to-calculate-take-home-pay-uk', label: 'How to calculate your take-home pay' },
  '/debt-consolidation': { slug: 'how-to-pay-off-credit-card-debt-fast', label: 'How to pay off credit card debt fast' },
}

const DISCLAIMER = "Results are estimates only and do not constitute financial, tax, or legal advice. Tax laws change frequently, always verify with official sources (IRS, HMRC) and consult a qualified professional before making decisions."

const NAV = [
  {
    category: 'Tax Calculators',
    items: [
      {
        label: 'Stamp Duty', path: '/stamp-duty',
        title: "Stamp Duty Calculator UK 2026: Instant & Free | JoinCalc",
        description: "Stamp duty on any price at 2026 rates: SDLT bands, first-time buyer relief and the second-home surcharge.",
        keywords: 'stamp duty calculator 2026, UK SDLT calculator, stamp duty land tax, first time buyer stamp duty',
        lastUpdated: 'April 2025',
        source: "HMRC",
      },
      {
        label: 'Capital Gains', path: '/capital-gains',
        title: "Capital Gains Tax Calculator: 2025/26 & 2026/27 Rates | JoinCalc",
        description: "UK CGT is 18% and 24% with a £3,000 allowance in both 2025/26 and 2026/27. Enter your gain and income to see which rate applies and the exact bill. US rates included.",
        keywords: 'capital gains tax calculator 2026, UK CGT calculator, US capital gains tax, long term capital gains',
        lastUpdated: 'January 2026',
        source: "HMRC & IRS",
      },
      {
        label: 'Inheritance Tax', path: '/inheritance-tax',
        title: "Inheritance Tax Calculator 2026 (UK & US) | JoinCalc",
        description: "Estimate inheritance tax with the UK nil-rate band & RNRB or the $15M US exemption, with a full breakdown.",
        keywords: 'inheritance tax calculator 2026, UK IHT calculator, US estate tax calculator, nil rate band',
        lastUpdated: 'July 2025',
        source: "HMRC & IRS",
      },
      {
        label: 'National Insurance', path: '/national-insurance',
        title: "National Insurance Calculator 2026/27 (UK) | JoinCalc",
        description: "See exactly how much National Insurance you'll pay in 2026/27, plus your take-home pay, with the 8% and 2% bands explained.",
        keywords: 'national insurance calculator 2026, NI calculator UK, how much national insurance do I pay',
        lastUpdated: 'April 2026',
        source: "HMRC",
      },
      {
        label: 'Self-Employed Tax', path: '/self-employed',
        title: "Self-Employed Tax Calculator UK 2026/27 | JoinCalc",
        description: "Sole trader or freelancer? See your Income Tax, Class 4 NI and take-home profit for 2026/27. HMRC rates.",
        keywords: 'self employed tax calculator UK 2026, sole trader tax calculator, freelancer tax calculator UK, class 4 national insurance calculator',
        lastUpdated: 'April 2026',
        source: "HMRC",
      },
      {
        label: 'Corporation Tax', path: '/corporation-tax',
        title: "Corporation Tax Calculator UK 2026/27 | JoinCalc",
        description: "Corporation Tax for 2026/27 at 19% and 25%, with Marginal Relief worked out between £50,000 and £250,000 of profit.",
        keywords: 'corporation tax calculator UK 2026, UK company tax calculator, marginal relief calculator, small profits rate 2026',
        lastUpdated: 'April 2026',
        source: "HMRC",
      },
      {
        label: 'VAT', path: '/vat',
        title: "VAT Calculator UK: Add or Remove VAT Instantly | JoinCalc",
        description: "Add or remove UK VAT at 20%, 5% or 0% and see the net, VAT and gross amounts. VAT inside a 20% price is one sixth, not 20%.",
        keywords: 'vat calculator uk, add vat calculator, remove vat calculator, 20% vat calculator, how to work out vat',
        lastUpdated: 'June 2026',
        source: "HMRC",
      },
    ],
  },
  {
    category: 'Property',
    items: [
      {
        label: 'Buy vs Rent', path: '/buy-vs-rent',
        title: "Rent vs Buy Calculator: The Year Buying Pays Off | JoinCalc",
        description: "Enter the price, deposit, rate and rent to see the exact year buying becomes cheaper than renting. Counts stamp duty, selling fees and how slowly a mortgage is really paid down.",
        keywords: 'rent vs buy calculator, buy vs rent calculator, rent or buy break even, should I buy or rent',
        lastUpdated: 'June 2026',
        source: "standard cost-comparison methodology",
      },
      {
        label: 'Mortgage', path: '/mortgage',
        title: "How Much Can I Borrow? Mortgage Calculator 2026 | JoinCalc",
        description: "How much you could borrow on your income: UK lender multiples and the US debt-to-income method side by side.",
        keywords: 'mortgage affordability calculator 2026, how much can I borrow, mortgage calculator UK',
        lastUpdated: 'June 2026',
        source: "standard DTI & income-multiple methodology",
      },
      {
        label: 'Refinance', path: '/refinance',
        title: "Refinance Calculator: Should I Refinance? | JoinCalc",
        description: "See your new payment, monthly savings and exact break-even month before you refinance, plus lifetime interest compared.",
        keywords: 'mortgage refinance calculator, refinance calculator, should i refinance, refinance break even calculator, refinance savings',
        lastUpdated: 'June 2026',
        source: "standard amortization methodology",
      },
    ],
  },
  {
    category: 'Investing & Retirement',
    items: [
      {
        label: 'FIRE', path: '/fire',
        title: "FIRE Calculator: When Can I Retire Early? | JoinCalc",
        description: "Find your FIRE number and the age you could retire early, using the 4% rule and your real savings rate.",
        keywords: 'FIRE calculator, financial independence retire early, FIRE number calculator',
        lastUpdated: 'June 2026',
        source: "the 4% rule methodology",
      },
      {
        label: '401k / Pension', path: '/retirement',
        title: "401k & Pension Calculator 2026: Your Pot at 65 | JoinCalc",
        description: "Project your 401k or pension pot to retirement with employer match, the 2026 IRS $24,500 limit and UK £60k allowance included.",
        keywords: '401k calculator 2026, pension calculator UK, retirement savings calculator',
        lastUpdated: 'July 2025',
        source: "IRS & GOV.UK",
      },
      {
        label: 'Roth vs Traditional IRA', path: '/roth-ira',
        title: "Roth vs Traditional IRA Calculator 2026 | JoinCalc",
        description: "Roth or Traditional? Compare projected after-tax values side by side with 2026 IRS limits and income phase-outs.",
        keywords: 'roth ira calculator 2026, roth vs traditional ira, ira contribution limit 2026',
        lastUpdated: 'January 2026',
        source: "IRS",
      },
      {
        label: 'Social Security', path: '/social-security',
        title: "Social Security Calculator 2026: Benefit by Age | JoinCalc",
        description: "Estimate your monthly Social Security check and compare claiming at 62, 67 or 70 to see what waiting is worth.",
        keywords: 'social security calculator 2026, when to claim social security, social security retirement benefit estimate, full retirement age calculator',
        lastUpdated: 'January 2026',
        source: "SSA",
      },
      {
        label: 'Pension Credit', path: '/pension-credit',
        title: "Pension Credit Calculator UK 2026/27 | JoinCalc",
        description: "Check whether you qualify for Pension Credit and how much, Guarantee and Savings Credit at 2026/27 rates.",
        keywords: 'pension credit calculator UK 2026, guarantee credit calculator, pension credit eligibility, how much pension credit',
        lastUpdated: 'April 2026',
        source: "GOV.UK",
      },
      {
        label: 'Dividend Income', path: '/dividend',
        title: "Dividend Income Calculator: Live Off Dividends? | JoinCalc",
        description: "See the dividend income your portfolio could pay, with DRIP reinvestment and dividend growth compounding year by year.",
        keywords: 'dividend calculator, dividend income calculator, DRIP calculator',
        lastUpdated: 'June 2026',
        source: "IRS & HMRC",
      },
      {
        label: 'Compound Interest', path: '/compound',
        title: "Compound Interest Calculator: Watch Money Grow | JoinCalc",
        description: "See what your savings become with compound growth and monthly deposits, S&P 500 and savings-account presets built in.",
        keywords: 'compound interest calculator, compound growth calculator',
        lastUpdated: 'June 2026',
        source: "standard compound-interest formula",
      },
    ],
  },
  {
    category: 'Income & Employment',
    items: [
      {
        label: 'Salary & Tax', path: '/salary',
        title: "Paycheck & Salary Calculator 2026: Take-Home Pay | JoinCalc",
        description: "Your real take-home pay per paycheck for 2026, weekly, biweekly or monthly, after income tax, NI/FICA and 401(k)/pension. See what a raise or contribution really costs. US, UK, Canada & Australia.",
        keywords: 'paycheck calculator, salary calculator 2026, take home pay calculator, biweekly paycheck calculator, 401k paycheck impact calculator, after tax income calculator',
        lastUpdated: 'April 2026',
        source: "IRS, HMRC, CRA & ATO",
      },
      {
        label: 'State Tax Comparison', path: '/state-tax-comparison',
        title: "US State Tax Comparison 2026: Pay by State | JoinCalc",
        description: "Compare your take-home pay across Texas, Florida, California, New York and more. See exactly what state income tax costs you and what moving would save.",
        keywords: 'state tax comparison, states with no income tax, california vs texas taxes, take home pay by state, moving to texas tax savings, state income tax calculator 2026',
        lastUpdated: 'April 2026',
        source: "IRS & state revenue schedules",
      },
      {
        label: 'Hourly to Salary', path: '/hourly-to-salary',
        title: "Hourly to Salary Calculator: Wage to Annual Pay | JoinCalc",
        description: "Convert an hourly rate to yearly, monthly and weekly pay. $25 an hour over 52 weeks of 40 hours is $52,000 a year.",
        keywords: 'hourly to salary calculator, hourly wage to annual salary, 25 an hour is how much a year, wage converter',
        lastUpdated: 'July 2026',
        source: "standard payroll formula",
      },
      {
        label: 'Pay Rise', path: '/pay-rise',
        title: "Pay Rise Calculator UK: What You Actually Keep | JoinCalc",
        description: "How much of a pay rise you keep after income tax and National Insurance. On most UK salaries it is 58p to 72p in the pound.",
        keywords: 'pay rise calculator uk, salary increase calculator, pay rise after tax, how much of my pay rise will i keep',
        lastUpdated: 'June 2026',
        source: "HMRC",
      },
      {
        label: 'Redundancy Pay', path: '/redundancy',
        title: "Redundancy Pay Calculator UK 2026 | JoinCalc",
        description: "Facing redundancy? Check your exact statutory entitlement: 2026 £751 weekly cap and the £30,000 tax-free limit.",
        keywords: 'redundancy pay calculator UK 2026, statutory redundancy calculator',
        lastUpdated: 'April 2026',
        source: "GOV.UK",
      },
      {
        label: 'Holiday Entitlement', path: '/holiday',
        title: "Holiday Entitlement Calculator UK 2026 | JoinCalc",
        description: "Statutory holiday entitlement for full-time, part-time and irregular hours, with bank holidays.",
        keywords: 'holiday entitlement calculator UK 2026, statutory holiday calculator',
        lastUpdated: 'April 2026',
        source: "GOV.UK",
      },
      {
        label: 'Student Loan', path: '/student-loan',
        title: "Student Loan Repayment Calculator UK: All Plans | JoinCalc",
        description: "See your real monthly student loan repayment for Plan 1, 2, 4, 5 or Postgraduate, and when it's written off.",
        keywords: 'student loan calculator UK 2026, student loan repayment calculator, plan 2 student loan',
        lastUpdated: 'April 2026',
        source: "GOV.UK",
      },
      {
        label: 'Loan Calculator', path: '/loan',
        title: "Loan Repayment Calculator: Payment & Interest | JoinCalc",
        description: "Get your exact monthly payment, total interest and full amortization schedule for any loan, rate and term.",
        keywords: 'loan calculator, monthly payment calculator, amortization calculator',
        lastUpdated: 'June 2026',
        source: "standard amortization formula",
      },
    ],
  },
  {
    category: 'Loans & Debt',
    items: [
      {
        label: 'Credit Card Payoff', path: '/credit-card-payoff',
        title: "Credit Card Payoff Calculator: Debt-Free Date | JoinCalc",
        description: "Find your debt-free date and total interest, and see what paying more than the minimum really saves you.",
        keywords: 'credit card payoff calculator, credit card interest calculator, pay off credit card, minimum payment calculator, debt payoff calculator',
        lastUpdated: 'June 2026',
        source: "standard amortization formula",
      },
      {
        label: 'Auto Loan', path: '/auto-loan',
        title: "Auto Loan Calculator: Monthly Car Payment | JoinCalc",
        description: "Get your real monthly car payment with tax, down payment and trade-in included, plus total interest by term.",
        keywords: 'auto loan calculator, car loan calculator, car payment calculator, monthly car payment, vehicle finance calculator',
        lastUpdated: 'June 2026',
        source: "standard amortization formula",
      },
      {
        label: 'Debt Consolidation', path: '/debt-consolidation',
        title: "Debt Consolidation Calculator: Will You Save? | JoinCalc",
        description: "Compare your current debts against a consolidation loan, new payment, total interest with fees, and exactly how much you save (or lose).",
        keywords: 'debt consolidation calculator, debt consolidation loan calculator, should i consolidate debt, consolidation savings calculator',
        lastUpdated: 'July 2026',
        source: "standard amortization formula",
      },
    ],
  },
]

const allTabs = NAV.flatMap(g => g.items)
const STATIC_PAGES = ['/privacy', '/terms', '/about', '/contact', '/methodology', '/tax-cliffs', '/calculators', '/corrections', '/uk-tax-rates-2026', '/us-tax-rates-2026']

const CALC_CATEGORY = {}
NAV.forEach(g => g.items.forEach(it => { CALC_CATEGORY[it.path] = g.category }))

// Suggest what to work out next. Curated journeys come first (each with the
// reason it follows on), then same-category calculators, then anything else.
// Internal linking is the main lever on pages per session — and a suggestion
// that says why it is relevant gets acted on far more than a bare label.
function relatedCalcs(path) {
  const curated = (NEXT_STEPS[path] || [])
    .map(step => {
      const tab = allTabs.find(t => t.path === step.path)
      return tab ? { ...tab, why: step.why } : null
    })
    .filter(Boolean)

  const taken = new Set([path, ...curated.map(c => c.path)])
  const cat = CALC_CATEGORY[path]
  const sameCat = allTabs.filter(t => !taken.has(t.path) && CALC_CATEGORY[t.path] === cat)
  const others = allTabs.filter(t => !taken.has(t.path) && CALC_CATEGORY[t.path] !== cat)

  return [...curated, ...sameCat, ...others].slice(0, 4)
}

function RelatedCalcs({ path }) {
  const items = relatedCalcs(path)
  if (!items.length) return null
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <h2 className="text-sm font-bold text-gray-700 mb-3">What to work out next</h2>
      <div className="grid gap-2">
        {items.map(t => (
          <Link key={t.path} to={t.path}
            className="flex items-start gap-2.5 bg-gray-50 hover:bg-indigo-50 rounded-lg px-3 py-2.5 transition-colors group">
            <span className="min-w-0">
              <span className="block text-sm font-medium text-gray-700 group-hover:text-indigo-600 leading-tight">{t.label}</span>
              {t.why && <span className="block text-xs text-gray-500 mt-0.5 leading-snug">{t.why}</span>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="no-print border-t border-gray-100 mt-10 pt-6 pb-8 text-center">
      <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-gray-400">
        <Link to="/" className="hover:text-indigo-500">Articles</Link>
        {TOPICS.map(t => <Link key={t.slug} to={`/topics/${t.slug}`} className="hover:text-indigo-500">{t.short}</Link>)}
        <Link to="/calculators" className="hover:text-indigo-500">Calculators</Link>
        <Link to="/corrections" className="hover:text-indigo-500">Corrections</Link>
                <Link to="/uk-tax-rates-2026" className="hover:text-indigo-500">2026 Tax Tables</Link>
        <Link to="/tax-cliffs" className="hover:text-indigo-500">Tax Cliffs</Link>
        <Link to="/methodology" className="hover:text-indigo-500">How We Calculate</Link>
        <Link to="/about" className="hover:text-indigo-500">About</Link>
        <Link to="/contact" className="hover:text-indigo-500">Contact</Link>
        <Link to="/privacy" className="hover:text-indigo-500">Privacy Policy</Link>
        <Link to="/terms" className="hover:text-indigo-500">Terms of Service</Link>
        <button
          onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
          className="hover:text-indigo-500"
        >
          Cookie settings
        </button>
      </nav>
      <p className="text-xs text-gray-300 mt-3">
        © 2026 JoinCalc. Articles and calculators on UK tax and money, with some US tools.
        Estimates only; not financial advice.
      </p>
    </footer>
  )
}

export function Layout() {
  const location = useLocation()
  // The host serves pages at trailing-slash URLs (/salary/), which is also the
  // canonical form. Normalise before any flag/lookup comparison so /salary/ is
  // recognised as the salary calculator — not mistaken for a /salary/:slug
  // landing (which previously stripped the page chrome on canonical URLs).
  const path = location.pathname !== '/' ? location.pathname.replace(/\/+$/, '') : '/'
  const isStatic = STATIC_PAGES.includes(path)
  const isHome = path === '/'
  // Guide articles own their own <Helmet>, heading and disclaimer, so they
  // render without the calculator card chrome.
  const isGuide = path === '/guides' || path.startsWith('/guides/') || path.startsWith('/topics/')
  // Static pages (about/contact/privacy/terms) set their own <Helmet>, so the
  // layout must not also emit title/description/canonical for them.
  const ownsMeta = isGuide || isStatic
  const currentTab = allTabs.find(t => t.path === path)
  const relatedGuide = CALC_GUIDE[path]
  // Unknown URL → 404 page (renders without the calculator card/chrome). This
  // now includes the old /stamp-duty/300000-style template pages, which were
  // removed: near-duplicate "template + number" pages are a known trigger for
  // an AdSense "low value content" review, and since they were already out of
  // the sitemap and blocked in robots.txt they earned nothing to offset that.
  const isUnknown = !isHome && !isStatic && !isGuide && !currentTab

  // Embeddable calculators render chrome-less (no sidebar/header/footer/cookie
  // banner) so third-party sites can iframe them.
  if (location.pathname.startsWith('/embed/')) {
    return (
      <Routes>
        <Route path="/embed/:slug" element={<EmbedCalc />} />
      </Routes>
    )
  }

  // Search Console shows ~82% of impressions come from the UK, so the site
  // identity leads with UK tax rather than describing four countries equally.
  const seoTitle = isHome
    ? 'JoinCalc: UK Tax and Money Explained, With Calculators'
    : isStatic ? 'JoinCalc, UK Tax & Money Calculators'
    : currentTab?.title || 'JoinCalc'

  const seoDesc = isHome
    ? 'Plain-English articles on UK tax, pay and borrowing for 2026/27, checked against HMRC and GOV.UK, each with a free calculator for your own numbers.'
    : currentTab?.description || ''

  const seoKeywords = isHome
    ? 'uk tax explained, stamp duty, national insurance, take home pay uk, capital gains tax uk, student loan repayments, redundancy pay'
    : currentTab?.keywords || ''

  // Normalise trailing slash so the canonical matches the prerendered one
  // regardless of how the host serves /path vs /path/.
  // The host (Cloudflare Pages) serves directory-style pages with a trailing
  // slash and 308-redirects /salary -> /salary/. So the canonical (and sitemap)
  // must use the trailing-slash form to point at the real, non-redirecting URL.
  const canonicalPath = path === '/' ? '/' : path + '/'
  const canonicalUrl = `https://joincalc.com${canonicalPath}`

  // WebSite + Organization JSON-LD live in index.html (every page), so they are
  // not re-injected here. Only page-specific schema is emitted below.
  const schemaApp = currentTab ? { "@context": "https://schema.org", "@type": "SoftwareApplication", "name": currentTab.title, "applicationCategory": "FinanceApplication", "operatingSystem": "Web", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "description": currentTab.description, "url": canonicalUrl, "image": "https://joincalc.com/og-image.png", "dateModified": PAGE_DATES[canonicalPath] || undefined, "provider": { "@type": "Organization", "name": "JoinCalc", "url": "https://joincalc.com" } } : null
  // NOTE: no auto-generated FAQPage schema here. Google requires FAQ markup to
  // mirror FAQs visible on the page; the old one-question schema ("What is the
  // X calculator?") never appeared in the page body, which reads as spammy
  // structured data. Guides emit real FAQPage schema that matches their
  // visible FAQ sections.
  const schemaBreadcrumb = !isHome && !isStatic && currentTab ? { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://joincalc.com" }, { "@type": "ListItem", "position": 2, "name": "Calculators", "item": "https://joincalc.com/calculators/" }, { "@type": "ListItem", "position": 3, "name": currentTab.label, "item": canonicalUrl }] } : null

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        {/* Page-specific tags are skipped on pages that own their own <Helmet>
            (/guides articles) and on unknown URLs, where NotFound owns the
            head. Emitting a canonical for a URL that does not exist would
            declare a deleted page authoritative, and because the SPA fallback
            serves the prerendered home shell, it would also collide with the
            home canonical already baked into that HTML. */}
        {!ownsMeta && !isUnknown && <title>{seoTitle}</title>}
        {!ownsMeta && !isUnknown && <meta name="description" content={seoDesc} />}
        {!ownsMeta && !isUnknown && <meta name="keywords" content={seoKeywords} />}
        {!ownsMeta && !isUnknown && <meta property="og:title" content={seoTitle} />}
        {!ownsMeta && !isUnknown && <meta property="og:description" content={seoDesc} />}
        {!ownsMeta && !isUnknown && <meta property="og:url" content={canonicalUrl} />}
        {!ownsMeta && !isUnknown && <meta name="twitter:title" content={seoTitle} />}
        {!ownsMeta && !isUnknown && <meta name="twitter:description" content={seoDesc} />}
        {!ownsMeta && !isUnknown && <link rel="canonical" href={canonicalUrl} />}
        {/* Route-independent defaults below */}
        <meta name="author" content="JoinCalc" />
        {/* Landing/guide pages set their own robots; the 404 sets noindex. */}
        {!ownsMeta && !isUnknown && <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="JoinCalc" />
        <meta property="og:image" content="https://joincalc.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://joincalc.com/og-image.png" />
        {currentTab?.lastUpdated && <meta name="revised" content={currentTab.lastUpdated} />}
        {schemaApp && <script type="application/ld+json">{JSON.stringify(schemaApp)}</script>}
        {schemaBreadcrumb && <script type="application/ld+json">{JSON.stringify(schemaBreadcrumb)}</script>}
      </Helmet>

      <div>
        <header className="no-print bg-white border-b border-gray-200">
          <div className="max-w-3xl mx-auto px-4 md:px-8 pt-4 pb-2 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/" className="mr-auto"><Logo size="md" theme="light" /></Link>
            <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
              {[
                { to: '/calculators', label: 'Calculators', on: path === '/calculators' || !!currentTab },
                { to: '/uk-tax-rates-2026', label: 'Tax tables', on: path.includes('-tax-rates-') },
                { to: '/about', label: 'About', on: ['/about', '/methodology', '/contact', '/corrections'].includes(path) },
              ].map(l => (
                <Link key={l.to} to={l.to}
                  className={l.on ? 'text-indigo-700 font-semibold' : 'text-gray-600 hover:text-indigo-600'}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          {/* Topic sections, as on a publication's masthead. */}
          <nav aria-label="Topics" className="max-w-3xl mx-auto px-4 md:px-8 pb-3 flex gap-x-5 gap-y-1 text-sm font-semibold overflow-x-auto whitespace-nowrap">
            {TOPICS.map(t => {
              const activeTopic = path.startsWith('/topics/') ? path.slice(8) : topicOf(path.replace(/^\/guides\//, ''))?.slug
              return (
                <Link key={t.slug} to={`/topics/${t.slug}`}
                  className={activeTopic === t.slug ? 'text-indigo-700 border-b-2 border-indigo-700 pb-0.5' : 'text-gray-800 hover:text-indigo-700 pb-0.5'}>
                  {t.short}
                </Link>
              )
            })}
          </nav>
        </header>

        {!isHome && !isStatic && currentTab && (
          <header className="bg-white border-b border-gray-200">
           <div className="max-w-3xl mx-auto px-4 md:px-8 py-4">
            <nav className="text-xs text-gray-400 mb-2">
              <Link to="/" className="hover:text-indigo-500">Home</Link>
              <span className="mx-2">›</span>
              <Link to="/calculators" className="hover:text-indigo-500">Calculators</Link>
              <span className="mx-2">›</span>
              <span className="text-gray-600">{currentTab.label}</span>
            </nav>
            <div className="flex items-center gap-2">
              <div className="text-lg font-bold text-gray-800">{currentTab.label}</div>
              {currentTab.lastUpdated && (
                <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full"
                  title={currentTab.source ? `Figures checked against ${currentTab.source}` : undefined}>
                  {currentTab.source ? `Based on ${currentTab.source} published rates` : 'Standard formula'} · last edited {editedLabel(currentTab.path)}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-400 mt-0.5">{currentTab.description}</p>
          </div>
          </header>
        )}

        <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
          {isStatic && (
            <Link to="/" className="text-sm text-indigo-600 hover:underline block mb-4">← Back to articles</Link>
          )}
          <div className={(isStatic || isHome || ownsMeta || isUnknown) ? '' : 'bg-white rounded-2xl border border-gray-200 p-6'}>
            <Routes>
              <Route path="/"                   element={<Home />} />
              <Route path="/calculators"        element={<Calculators />} />
              <Route path="/topics/:topic"      element={<TopicPage />} />
              <Route path="/corrections"        element={<Corrections />} />
              <Route path="/vat"                element={<VATCalc />} />
              <Route path="/pay-rise"           element={<PayRiseCalc />} />
              <Route path="/credit-card-payoff" element={<CreditCardPayoffCalc />} />
              <Route path="/auto-loan"          element={<AutoLoanCalc />} />
              <Route path="/refinance"          element={<RefinanceCalc />} />
              <Route path="/hourly-to-salary"   element={<HourlyToSalaryCalc />} />
              <Route path="/debt-consolidation" element={<DebtConsolidationCalc />} />
              <Route path="/uk-tax-rates-2026"  element={<TaxTablesUK />} />
              <Route path="/us-tax-rates-2026"  element={<TaxTablesUS />} />
              <Route path="/guides"             element={<GuidesIndex />} />
              <Route path="/guides/:slug"       element={<ArticlePage />} />
              <Route path="/fire"               element={<FIRECalc />} />
              <Route path="/buy-vs-rent"        element={<BuyVsRentCalc />} />
              <Route path="/stamp-duty"         element={<StampDutyCalc />} />
              <Route path="/capital-gains"      element={<CapitalGainsCalc />} />
              <Route path="/inheritance-tax"    element={<InheritanceTaxCalc />} />
              <Route path="/mortgage"           element={<MortgageAffordabilityCalc />} />
              <Route path="/retirement"         element={<RetirementCalc />} />
              <Route path="/roth-ira"           element={<RothIRACalc />} />
              <Route path="/dividend"           element={<DividendCalc />} />
              <Route path="/loan"               element={<LoanCalc />} />
              <Route path="/salary"             element={<SalaryCalc />} />

              <Route path="/state-tax-comparison" element={<StateTaxComparison />} />
              <Route path="/compound"           element={<CompoundCalc />} />
              <Route path="/redundancy"         element={<RedundancyCalc />} />
              <Route path="/national-insurance" element={<NICalc />} />
              <Route path="/holiday"            element={<HolidayCalc />} />
              <Route path="/student-loan"       element={<StudentLoanCalc />} />
              <Route path="/self-employed"      element={<SelfEmployedCalc />} />
              <Route path="/corporation-tax"    element={<CorporationTaxCalc />} />
              <Route path="/pension-credit"     element={<PensionCreditCalc />} />
              <Route path="/social-security"    element={<SocialSecurityCalc />} />
              <Route path="/privacy"            element={<Privacy />} />
              <Route path="/terms"              element={<TermsOfService />} />
              <Route path="/about"              element={<About />} />
              <Route path="/tax-cliffs"          element={<TaxCliffs />} />

              <Route path="/methodology"        element={<Methodology />} />

              <Route path="/contact"            element={<Contact />} />
              <Route path="*"                  element={<NotFound />} />
            </Routes>
          </div>

          {!isStatic && !isHome && !isUnknown && (
            <div className="mt-4 space-y-2">
              {relatedGuide && (
                <Link to={`/guides/${relatedGuide.slug}`}
                  className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-indigo-300 hover:bg-indigo-50 transition-colors">
                  <p className="text-xs text-indigo-500 font-semibold mb-0.5">Read the guide</p>
                  <p className="text-sm font-bold text-gray-800">{relatedGuide.label}</p>
                </Link>
              )}
              <ResultActions />
              {currentTab && <RelatedCalcs path={currentTab.path} />}
              {!ownsMeta && (
                <>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <p className="text-xs text-amber-800 leading-relaxed">
                      <strong>Disclaimer:</strong> {DISCLAIMER}
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 text-center">
                    By using JoinCalc you agree to our{' '}
                    <Link to="/terms" className="text-indigo-400 hover:underline">Terms of Service</Link>
                    {' '}and{' '}
                    <Link to="/privacy" className="text-indigo-400 hover:underline">Privacy Policy</Link>
                  </p>
                </>
              )}
            </div>
          )}

          <SiteFooter />
        </main>
      </div>

      <CookieConsent />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}