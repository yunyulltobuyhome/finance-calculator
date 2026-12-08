// A plain wordmark with a one-letter tile, in the manner of a publication
// masthead. The "J" is drawn as a path so it renders identically everywhere,
// including the favicon, with no dependence on installed fonts.
export const J_PATH = 'M57 22h13v40c0 14-8 22-21 22-10 0-17-5-20-13l11-5c2 5 5 7 9 7 5 0 8-3 8-10z'

export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" rx="12" fill="#0B5940" />
      <path d={J_PATH} fill="#ffffff" />
    </svg>
  )
}

export default function Logo({ size = 'md', theme = 'light' }) {
  const sizes = {
    sm: { iconSize: 24, fontSize: 19, tagSize: 9 },
    md: { iconSize: 32, fontSize: 24, tagSize: 10 },
    lg: { iconSize: 44, fontSize: 34, tagSize: 12 },
  }
  const s = sizes[size]
  const ink = theme === 'dark' ? '#ffffff' : '#0B1F17'
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <LogoMark size={s.iconSize} />
      <span style={{ lineHeight: 1 }}>
        <span style={{ display: 'block', fontFamily: '"Public Sans", system-ui, sans-serif', fontSize: s.fontSize, fontWeight: 800, letterSpacing: '-0.03em', color: ink }}>
          JoinCalc
        </span>
        {size !== 'sm' && (
          <span style={{ display: 'block', fontFamily: '"Public Sans", system-ui, sans-serif', fontSize: s.tagSize, fontWeight: 500, color: '#6B7280', marginTop: 3 }}>
            UK tax and money, worked out
          </span>
        )}
      </span>
    </span>
  )
}
