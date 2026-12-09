// Horizontal bar chart for article data, built from plain elements so the text
// stays readable at phone width and the chart is in the prerendered HTML with
// no chart library to load. The same figures are always in the article's
// table or text; the chart is a visual summary, labelled for screen readers.
export default function BarChart({ chart }) {
  const { title, bars, format = v => String(v), note } = chart
  const max = Math.max(...bars.map(b => b.value), 1)
  return (
    <figure className="my-6">
      <figcaption className="text-sm font-semibold text-gray-900 mb-3">{title}</figcaption>
      <div role="img" aria-label={`${title}: ${bars.map(b => `${b.label} ${format(b.value)}`).join(', ')}`}
        className="grid gap-y-2 items-center" style={{ gridTemplateColumns: 'minmax(5.5rem, max-content) 1fr' }}>
        {bars.map(b => (
          <div key={b.label} className="contents">
            <span className="text-xs sm:text-sm text-gray-700 pr-3 text-right tabular-nums">{b.label}</span>
            <span className="flex items-center gap-2 min-w-0">
              <span className={`h-5 rounded-sm shrink-0 ${b.highlight ? 'bg-indigo-700' : 'bg-indigo-300'}`}
                style={{ width: `${Math.max(1, (b.value / max) * 68)}%` }} />
              <span className="text-xs sm:text-sm font-semibold text-gray-900 tabular-nums whitespace-nowrap">{format(b.value)}</span>
            </span>
          </div>
        ))}
      </div>
      {note && <div className="text-xs text-gray-500 mt-2">{note}</div>}
    </figure>
  )
}
