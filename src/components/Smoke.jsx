import usePauseOffscreen from '../lib/usePauseOffscreen'

// Smoke, drawn the way the sauce bottle's label draws it: fine ember lines rising and swaying through the dark.
// Drop it in as the first child of a section that has `relative isolate overflow-hidden`.
// The lines are fixed numbers, so server and browser always draw the same thing, and they only drift a few pixels
// on the graphics card, so they cost nothing.
const LINES = Array.from({ length: 12 }, (_, i) => {
  const base = 50 + i * 100 + ((i * 37) % 31) - 15
  const amp = 22 + ((i * 53) % 29)
  const period = 300 + ((i * 71) % 170)
  const phase = (i * 1.9) % (Math.PI * 2)
  const points = []
  for (let y = -20; y <= 820; y += 14) {
    const sway = Math.sin((y / period) * Math.PI * 2 + phase) * amp + Math.sin((y / (period * 0.43)) * Math.PI * 2 + phase * 1.7) * amp * 0.28
    points.push(`${(base + sway).toFixed(1)} ${y}`)
  }
  return {
    d: `M${points.join(' L')}`,
    width: i % 3 === 0 ? 1.7 : 1.15,
    opacity: 0.28 + ((i * 17) % 40) / 100,
    hue: i % 4 === 1 ? '#C8360A' : '#E0450F',
  }
})

const FADE = '[mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]'

/**
 * @param tone "dark" for black sections (ember lines), "light" for white sections (faint charcoal lines)
 */
// eslint-disable-next-line no-unused-vars
export default function Smoke({ tone = 'dark', plumes, embers, wisps, className = '' }) {
  const paused = usePauseOffscreen()
  const dark = tone === 'dark'

  return (
    <div ref={paused} aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${FADE} ${className}`}>
      <svg viewBox="0 0 1200 800" preserveAspectRatio="none" className="flow-lines absolute inset-x-0 -top-8 h-[calc(100%+4rem)] w-full" fill="none">
        {LINES.map((line, i) => (
          <path
            key={i}
            d={line.d}
            stroke={dark ? line.hue : '#14100E'}
            strokeWidth={line.width}
            strokeOpacity={dark ? line.opacity * 0.55 : line.opacity * 0.12}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  )
}
