import { useState } from 'react'
import useShareableState from '../hooks/useShareableState'
import { GrowthChart } from './ResultChart'
import { ukDividendTax, UK_DIVIDEND_RATES, UK_DIVIDEND_ALLOWANCE } from '../lib/dividendTax'

const US_STATES = [
  { name: 'California', stateTax: 13.3 },
  { name: 'New York', stateTax: 10.9 },
  { name: 'New Jersey', stateTax: 10.75 },
  { name: 'Oregon', stateTax: 9.9 },
  { name: 'Minnesota', stateTax: 9.85 },
  { name: 'Illinois', stateTax: 4.95 },
  { name: 'Ohio', stateTax: 3.99 },
  { name: 'Texas', stateTax: 0 },
  { name: 'Florida', stateTax: 0 },
  { name: 'Nevada', stateTax: 0 },
  { name: 'Washington', stateTax: 0 },
  { name: 'Wyoming', stateTax: 0 },
]

const EU_COUNTRIES = [
  { name: 'Germany', withholding: 25 },
  { name: 'France', withholding: 30 },
  { name: 'Netherlands', withholding: 15 },
  { name: 'Spain', withholding: 19 },
  { name: 'Italy', withholding: 26 },
  { name: 'Sweden', withholding: 30 },
  { name: 'Denmark', withholding: 27 },
  { name: 'Belgium', withholding: 30 },
  { name: 'Switzerland', withholding: 35 },
  { name: 'Ireland', withholding: 25 },
  { name: 'Portugal', withholding: 28 },
]

const SYMBOL = { UK: '£', US: '$', Europe: '€' }

export default function DividendCalc() {
  const [region, setRegion] = useState('UK')
  const [ukBand, setUkBand] = useState('basic')
  const [fedRate, setFedRate] = useState(15)
  const [state, setState] = useState(US_STATES[0])
  const [country, setCountry] = useState(EU_COUNTRIES[0])
  const [form, setForm] = useShareableState({ principal: 10000, yield: 4, years: 20, drip: true })
  const [result, setResult] = useState(null)

  // Tax on one year's dividends. UK has a flat allowance, so it is not a pure rate.
  const taxOn = (annual) => {
    if (region === 'UK') return ukDividendTax(annual, ukBand)
    if (region === 'US') return annual * (fedRate + state.stateTax) / 100
    return annual * country.withholding / 100
  }

  const calc = () => {
    const p = +form.principal
    const y = +form.yield / 100
    const yrs = +form.years
    let total = p
    const data = []
    // Portfolio value year by year — with DRIP on, this is the compounding
    // that the headline numbers alone don't show.
    const series = [{ label: '0y', value: Math.round(p) }]
    const step = Math.max(1, Math.ceil(yrs / 40))

    for (let i = 1; i <= yrs; i++) {
      const annual = total * y
      const afterTax = annual - taxOn(annual)
      if (form.drip) total += afterTax
      if (i % Math.ceil(yrs / 5) === 0 || i === yrs) {
        data.push({ yr: i, gross: Math.round(annual), net: Math.round(afterTax) })
      }
      if (i % step === 0 || i === yrs) {
        series.push({ label: `${i}y`, value: Math.round(total) })
      }
    }

    const grossAnnual = Math.round(total * y)
    const netAnnual = Math.round(grossAnnual - taxOn(total * y))
    const taxRate = grossAnnual > 0 ? (grossAnnual - netAnnual) / grossAnnual : 0

    setResult({
      total: Math.round(total),
      grossAnnual,
      netAnnual,
      monthly: Math.round(netAnnual / 12),
      taxRate: Math.round(taxRate * 100 * 10) / 10,
      data,
      series,
    })
  }

  const sym = SYMBOL[region]
  const fmt = (n) => sym + n.toLocaleString()

  return (
    <div>
      <h1 className="text-base font-semibold text-gray-700 mb-4">Dividend Reinvestment Calculator</h1>

      <div className="flex gap-2 mb-4">
        {['UK', 'US', 'Europe'].map(r => (
          <button key={r} onClick={() => setRegion(r)}
            className={`flex-1 py-1.5 rounded-lg text-sm font-medium border transition-all ${
              region === r ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}>
            {r === 'UK' ? '🇬🇧 United Kingdom' : r === 'US' ? '🇺🇸 United States' : '🇪🇺 Europe'}
          </button>
        ))}
      </div>

      {region === 'UK' && (
        <div className="mb-4">
          <label className="text-xs text-gray-500 block mb-1">Your income tax band</label>
          <select value={ukBand} onChange={e => setUkBand(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="basic">Basic rate (dividends taxed at 8.75%)</option>
            <option value="higher">Higher rate (33.75%)</option>
            <option value="additional">Additional rate (39.35%)</option>
          </select>
          <p className="text-xs text-gray-400 mt-1">
            First {fmt(UK_DIVIDEND_ALLOWANCE)} of dividends each year is tax-free, then {(UK_DIVIDEND_RATES[ukBand] * 100).toFixed(2)}%.
            Assumes dividends held outside an ISA or pension.
          </p>
        </div>
      )}
      {region === 'US' && (
        <div className="mb-4 grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Federal qualified-dividend rate</label>
            <select value={fedRate} onChange={e => setFedRate(+e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
              <option value={0}>0% (low income)</option>
              <option value={15}>15% (most investors)</option>
              <option value={20}>20% (high income)</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">State</label>
            <select onChange={e => setState(US_STATES.find(s => s.name === e.target.value))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
              {US_STATES.map(item => <option key={item.name}>{item.name}</option>)}
            </select>
          </div>
          <p className="col-span-2 text-xs text-gray-400">
            State figure is the state's top income-tax rate ({state.stateTax}%), so it overstates the bill for most earners.
            Federal {fedRate}% + state {state.stateTax}% applied to dividends.
          </p>
        </div>
      )}
      {region === 'Europe' && (
        <div className="mb-4">
          <label className="text-xs text-gray-500 block mb-1">Country (withholding tax)</label>
          <select onChange={e => setCountry(EU_COUNTRIES.find(c => c.name === e.target.value))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
            {EU_COUNTRIES.map(item => <option key={item.name}>{item.name}</option>)}
          </select>
          <p className="text-xs text-gray-400 mt-1">Withholding tax: {country.withholding}%</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { label: `Initial Investment (${sym})`, key: 'principal' },
          { label: 'Annual Dividend Yield (%)', key: 'yield' },
          { label: 'Investment Period (years)', key: 'years' },
        ].map(({ label, key }) => (
          <div key={key}>
            <label className="text-xs text-gray-500 block mb-1">{label}</label>
            <input type="number" value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
        ))}
        <div>
          <label className="text-xs text-gray-500 block mb-1">Reinvest Dividends (DRIP)</label>
          <select value={form.drip} onChange={e => setForm({ ...form, drip: e.target.value === 'true' })}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="true">Yes (Compound effect)</option>
            <option value="false">No</option>
          </select>
        </div>
      </div>

      <button onClick={calc}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg text-sm font-medium transition-colors">
        Calculate
      </button>

      {result && (
        <div className="mt-5">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {[
              { label: 'Portfolio Value', val: fmt(result.total) },
              { label: 'Annual Dividend (gross)', val: fmt(result.grossAnnual) },
              { label: 'Annual Dividend (after tax)', val: fmt(result.netAnnual) },
              { label: 'Monthly Income (after tax)', val: fmt(result.monthly) },
            ].map(({ label, val }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className="text-base font-semibold text-gray-800">{val}</p>
              </div>
            ))}
          </div>

          <div className="bg-indigo-50 rounded-xl p-3 mb-3 text-xs text-indigo-700">
            💡 Effective tax rate: <strong>{result.taxRate}%</strong>
            {region === 'US' && ` (Federal ${FEDERAL_TAX}% + ${state.name} ${state.stateTax}%)`}
            {region === 'Europe' && ` (${country.name} withholding)`}
          </div>

          <GrowthChart
            data={result.series}
            format={fmt}
            caption={form.drip ? 'Portfolio value with dividends reinvested' : 'Portfolio value (dividends taken as income)'}
            color="#4f46e5"
            ariaLabel="Chart showing portfolio value over the holding period"
          />

          <p className="text-xs text-gray-400 mb-2 font-medium">After-tax annual dividend over time</p>
          <div className="space-y-2">
            {result.data.map(({ yr, net }) => {
              const pct = Math.round((net / result.netAnnual) * 70 + 30)
              return (
                <div key={yr} className="flex items-center gap-2 text-xs">
                  <span className="w-8 text-gray-400 text-right">{yr}yr</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                    <div className="h-full bg-teal-400 rounded-full flex items-center pl-2 text-white" style={{ width: `${Math.min(pct, 100)}%` }}>
                      {fmt(net)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* SEO Content */}
      <div className="mt-8 space-y-6 text-sm text-gray-600 border-t border-gray-100 pt-6">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-2">What is Dividend Investing?</h2>
          <p className="leading-relaxed">
            Dividend investing involves buying shares in companies that pay regular cash distributions to shareholders.
            These payments, called dividends, provide passive income without selling your shares.
            When you reinvest dividends (DRIP, Dividend Reinvestment Plan), you buy more shares automatically,
            creating a powerful compounding effect that accelerates wealth building over time.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-3">Dividend Tax Rates by Country 2026</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold">Country</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Tax Rate</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['🇺🇸 US (qualified dividends)', '15% federal + state', 'Held 60+ days; lower rate than ordinary income'],
                  ['🇬🇧 United Kingdom', '0–39.35%', '£500 dividend allowance; 8.75% / 33.75% / 39.35% by bracket'],
                  ['🇩🇪 Germany', '25% + solidarity', 'Flat withholding tax (Abgeltungsteuer)'],
                  ['🇫🇷 France', '30% flat', 'PFU (Prélèvement Forfaitaire Unique) flat tax'],
                  ['🇳🇱 Netherlands', '15%', 'One of the lowest in Europe'],
                  ['🇨🇭 Switzerland', '35%', 'High withholding, but partially refundable via treaty'],
                ].map(([country, rate, notes], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-2 border border-gray-200 font-medium">{country}</td>
                    <td className="p-2 border border-gray-200 text-indigo-600 font-semibold">{rate}</td>
                    <td className="p-2 border border-gray-200">{notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-2">Worked Example: $100,000 at a 4% Yield</h2>
          <p className="leading-relaxed">
            Invest $100,000 in a portfolio yielding 4% and you receive $4,000 a year in dividends. If those
            companies grow their dividends by 6% a year and you reinvest every payment (DRIP), that income snowballs:
            after 20 years the same portfolio could be paying well over $15,000 a year, without you adding a single
            extra dollar. This is why long-term dividend investors care as much about dividend <em>growth</em> as
            the starting yield.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-3">Yield vs Growth: What Really Matters</h2>
          <ul className="list-disc pl-5 space-y-1 leading-relaxed">
            <li>A very high yield is a warning sign: Yields above 7–8% often mean the share price has fallen because the market expects a dividend cut. Chase yield and you may lose both income and capital.</li>
            <li>Dividend growth compounds: A stock yielding 3% but growing its payout 8% a year overtakes a static 5% yielder within a decade, and keeps pulling ahead.</li>
            <li>Payout ratio matters: A company paying out more than 80–90% of its earnings has little room to keep raising the dividend; a lower ratio signals a safer, more sustainable payout.</li>
            <li>Reinvesting is the engine: Historically, reinvested dividends account for a large share of the stock market&apos;s total long-run return.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-3">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {[
              { q: 'How do I calculate dividend income?', a: 'Multiply the number of shares you own by the dividend per share, or multiply your total investment by the dividend yield. For example, $50,000 invested at a 3.5% yield produces $1,750 a year before tax. Reinvesting those dividends buys more shares, which then pay their own dividends.' },
              { q: 'When are dividends paid?', a: 'Most US companies pay quarterly, while many UK and European companies pay twice a year. To receive a dividend you must own the shares before the "ex-dividend date". Holding companies with different schedules can give you income most months of the year.' },
              { q: 'What is a good dividend yield?', a: 'A dividend yield of 2–4% is generally considered healthy for quality companies. Yields above 5–6% can indicate higher risk or a falling share price. The best dividend stocks combine a reasonable yield (3–4%) with consistent dividend growth, which compounds powerfully over time.' },
              { q: 'What is DRIP investing?', a: 'DRIP stands for Dividend Reinvestment Plan. Instead of receiving dividends as cash, they are automatically used to buy more shares. Over 20–30 years, reinvesting dividends typically accounts for 40–50% of total investment returns, making it one of the most powerful wealth-building strategies available.' },
              { q: 'How much do I need to live off dividends?', a: 'At a 4% dividend yield, you need 25x your annual expenses invested. To generate $40,000/year in dividend income, you\'d need approximately $1,000,000 invested. At a more conservative 3% yield, you\'d need $1,333,000. Reinvesting dividends during your working years dramatically accelerates reaching this goal.' },
              { q: 'Are dividends taxed differently to salary?', a: 'Yes, in most countries, qualified dividends are taxed at lower rates than salary income. In the US, long-term qualified dividends are taxed at 0%, 15%, or 20% (vs up to 37% for ordinary income). In the UK, dividends have their own tax rates (8.75%, 33.75%, 39.35%) which are separate from income tax rates.' },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-4">
                <p className="font-semibold text-gray-700 mb-1">{item.q}</p>
                <p className="text-gray-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}