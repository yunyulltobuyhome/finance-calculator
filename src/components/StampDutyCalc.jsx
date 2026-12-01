import { useState } from 'react'
import { calcSDLT } from '../lib/sdlt'


export default function StampDutyCalc() {
  const [price, setPrice] = useState('')
  const [buyerType, setBuyerType] = useState('standard')
  const [overseas, setOverseas] = useState(false)
  const [result, setResult] = useState(null)

  const fmt = (n) => '£' + Math.round(n).toLocaleString()

  const calculate = () => {
    const p = parseFloat(price.replace(/,/g, ''))
    if (!p || p <= 0) return
    let { tax, bands } = calcSDLT(p, buyerType)
    if (overseas) tax += p * 0.02
    const effectiveRate = ((tax / p) * 100).toFixed(2)
    setResult({ tax, bands, effectiveRate, price: p, overseas })
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800 mb-1">UK Stamp Duty Calculator 2026</h1>
        <p className="text-sm text-gray-500">Calculate your Stamp Duty Land Tax (SDLT) based on the latest 2026 rates.</p>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Buyer Type</label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: 'standard',   label: '🏠 Standard Buyer' },
            { value: 'first_time', label: '🔑 First-Time Buyer' },
            { value: 'additional', label: '🏢 Additional Property' },
          ].map(opt => (
            <button key={opt.value} onClick={() => setBuyerType(opt.value)}
              className={`py-2 px-3 rounded-lg text-sm font-medium border transition-all ${
                buyerType === opt.value ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Property Price</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">£</span>
          <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="350,000"
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        </div>
      </div>

      <div className="mb-6">
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={overseas} onChange={e => setOverseas(e.target.checked)} className="w-4 h-4 accent-indigo-600" />
          <span className="text-sm text-gray-700">Non-UK resident buyer <span className="text-gray-400">(+2% surcharge)</span></span>
        </label>
      </div>

      <button onClick={calculate} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors">
        Calculate Stamp Duty
      </button>

      {result && (
        <div className="mt-6 space-y-4">
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-indigo-600 font-semibold mb-1">Total Stamp Duty</p>
                <p className="text-4xl font-black text-indigo-700">{fmt(result.tax)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Effective Rate</p>
                <p className="text-2xl font-bold text-gray-700">{result.effectiveRate}%</p>
              </div>
            </div>
            {result.tax === 0 && <p className="mt-3 text-sm text-green-600 font-semibold">✅ No Stamp Duty to pay!</p>}
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Property Price</span>
              <span className="font-semibold text-gray-800">{fmt(result.price)}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Stamp Duty</span>
              <span className="font-semibold text-red-500">{fmt(result.tax)}</span>
            </div>
            {result.overseas && (
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">Non-UK Surcharge (2%)</span>
                <span className="font-semibold text-red-400">{fmt(result.price * 0.02)}</span>
              </div>
            )}
            <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between text-sm">
              <span className="font-bold text-gray-700">Total Cost</span>
              <span className="font-bold text-gray-800">{fmt(result.price + result.tax)}</span>
            </div>
          </div>

          {result.bands.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">Tax Breakdown by Band</p>
              <div className="space-y-2">
                {result.bands.map((band, i) => (
                  <div key={i} className="flex justify-between items-center bg-white border border-gray-100 rounded-lg px-4 py-2">
                    <span className="text-xs text-gray-500">{band.label}</span>
                    <span className="text-sm font-semibold text-gray-800">{fmt(band.tax)}</span>
                  </div>
                ))}
                {result.overseas && (
                  <div className="flex justify-between items-center bg-white border border-gray-100 rounded-lg px-4 py-2">
                    <span className="text-xs text-gray-500">Non-UK Resident Surcharge (2%)</span>
                    <span className="text-sm font-semibold text-gray-800">{fmt(result.price * 0.02)}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-blue-700 space-y-1">
            <p className="font-bold">ℹ️ 2026 Rate Info (England & Northern Ireland)</p>
            <p>• Standard: 0% up to £125k → 2% → 5% → 10% → 12%</p>
            <p>• First-time buyer: 0% up to £300k, 5% up to £500k</p>
            <p>• Additional property: +5% surcharge on all bands</p>
            <p>• Non-UK resident: +2% surcharge on top</p>
            <p className="mt-1 text-blue-500">Rates effective from 1 April 2025. Scotland (LBTT) and Wales (LTT) use different rates.</p>
          </div>
        </div>
      )}

      {/* SEO Content */}
      <div className="mt-8 space-y-6 text-sm text-gray-600 border-t border-gray-100 pt-6">
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-2">What is Stamp Duty?</h2>
          <p className="leading-relaxed">
            Stamp Duty Land Tax (SDLT) is a tax paid when buying property in England or Northern Ireland.
            Since April 2025, the nil-rate threshold returned to £125,000, meaning most buyers now pay stamp duty on properties over this amount.
            First-time buyers benefit from relief up to £300,000.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-3">Stamp Duty Rates 2026</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 border border-gray-200 font-semibold">Property Value</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Standard Rate</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">First-Time Buyer</th>
                  <th className="text-left p-2 border border-gray-200 font-semibold">Additional Property</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Up to £125,000',      '0%',  '0%',  '5%'],
                  ['£125,001 – £250,000', '2%',  '0%',  '7%'],
                  ['£250,001 – £300,000', '5%',  '0%',  '10%'],
                  ['£300,001 – £925,000', '5%',  '5%',  '10%'],
                  ['£925,001 – £1.5m',    '10%', '10%', '15%'],
                  ['Over £1.5m',          '12%', '12%', '17%'],
                ].map(([range, std, ftb, add], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-2 border border-gray-200">{range}</td>
                    <td className="p-2 border border-gray-200">{std}</td>
                    <td className="p-2 border border-gray-200 text-green-600">{ftb}</td>
                    <td className="p-2 border border-gray-200 text-orange-600">{add}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-2">Rates effective from 1 April 2025. Non-UK residents pay an additional 2% surcharge.</p>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-2">Worked Example: A £350,000 Home</h2>
          <p className="leading-relaxed">
            Stamp duty is charged in slices, not as one flat rate. On a £350,000 home a standard buyer pays nothing
            on the first £125,000, 2% on the next £125,000 (£2,500), and 5% on the final £100,000 (£5,000), a total
            of £7,500, or an effective rate of about 2.1%. A first-time buyer pays 5% only on the £50,000 above
            £300,000 (£2,500). Someone buying it as an additional property adds the 5% surcharge to every band,
            pushing the bill to £25,000.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-2">Stamp Duty at Common Prices</h2>
          <p className="leading-relaxed mb-3">
            Worked out with the same calculator above, for England and Northern Ireland. Standard is a home mover or
            anyone who has owned a property before; first-time buyer relief stops entirely above £500,000, which is
            why the first two columns match from £550,000.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead><tr className="bg-gray-50">
                <th className="text-left p-2 border border-gray-200 font-semibold">Price</th>
                <th className="text-right p-2 border border-gray-200 font-semibold">Standard</th>
                <th className="text-right p-2 border border-gray-200 font-semibold">First-time buyer</th>
                <th className="text-right p-2 border border-gray-200 font-semibold">Additional property</th>
              </tr></thead>
              <tbody>
                {[125000, 150000, 200000, 250000, 270000, 300000, 350000, 400000, 450000, 500000, 550000, 600000, 750000, 900000, 1000000, 1500000, 2000000].map((p, i) => (
                  <tr key={p} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-2 border border-gray-200 font-medium">{fmt(p)}</td>
                    <td className="p-2 border border-gray-200 text-right">{fmt(calcSDLT(p, 'standard').tax)}</td>
                    <td className="p-2 border border-gray-200 text-right">{fmt(calcSDLT(p, 'first_time').tax)}</td>
                    <td className="p-2 border border-gray-200 text-right">{fmt(calcSDLT(p, 'additional').tax)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed mt-3">
            Two things stand out in the table. First-time buyer relief saves exactly £5,000 at any price from £300,000
            to £500,000, so it is the same saving on a £310,000 flat as on a £490,000 house. And at £500,001
            a first-time buyer loses all of it at once, so the bill jumps from £10,000 at £500,000 to £15,000 at
            £500,001 for a £1 increase in price.
          </p>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-3">Things Buyers Often Get Wrong</h2>
          <ul className="list-disc pl-5 space-y-1 leading-relaxed">
            <li>Assuming one flat rate: Multiplying the whole price by a single percentage nearly always overstates the bill, each band is taxed separately.</li>
            <li>Forgetting the second-home surcharge: Buying an additional property (or one before selling your current home) adds 5% to every band; you can often reclaim it if you sell your old home within the time limit.</li>
            <li><strong>Missing the £500,000 first-time-buyer cliff.</strong> First-time buyer relief disappears entirely above £500,000, standard rates then apply to the whole price.</li>
            <li>Confusing the UK nations: This tool covers England and Northern Ireland; Scotland (LBTT) and Wales (LTT) use different bands.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-800 mb-3">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {[
              {
                q: 'Do first-time buyers pay stamp duty in 2026?',
                a: 'First-time buyers pay 0% on properties up to £300,000. For properties between £300,001 and £500,000, they pay 5% on the portion above £300,000. If the property costs more than £500,000, standard rates apply.',
              },
              {
                q: 'When do you pay stamp duty?',
                a: 'Stamp duty must be paid within 14 days of completing your property purchase. Your solicitor or conveyancer usually handles this on your behalf.',
              },
              {
                q: 'Do you pay stamp duty on second homes?',
                a: 'Yes. Buying an additional property attracts a 5% surcharge on top of standard rates, starting from £40,000.',
              },
              {
                q: 'Is stamp duty different in Scotland and Wales?',
                a: 'Yes. Scotland uses Land and Buildings Transaction Tax (LBTT) and Wales uses Land Transaction Tax (LTT). This calculator covers England and Northern Ireland only.',
              },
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