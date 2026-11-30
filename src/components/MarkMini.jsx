import { useId } from 'react'
import paths from '../lib/logoPaths.json'

// The Smoky Bros mark: an SB monogram in the headline serif.
// The name beside it is set in the same serif, spaced wide and quiet.
// Everything here is drawn as paths, so it looks identical on every device and needs no font to load.
//
// tone="dark"  for dark grounds (the default): ember to gold letters, warm white name
// tone="light" for light grounds: charcoal letters, charcoal name
const MARK = paths.mark

const TONES = {
  dark: { word: '#F6F1EA', line: '#E0450F', gradient: true, bbq: '#FFB703', rule: '#FFB703' },
  light: { word: '#14100E', line: '#14100E', gradient: false, bbq: '#C8360A', rule: '#C8360A' },
}

// The mark itself, in its own box. `solid` is one flat colour for tiny sizes.
function MarkArt({ id, tone, solid = false }) {
  const colour = TONES[tone] ?? TONES.dark
  const fill = solid ? colour.line : colour.gradient ? `url(#mg${id})` : colour.line
  return (
    <g transform={`translate(${MARK.ox} ${MARK.oy})`}>
      {!solid && colour.gradient && (
        <defs>
          <linearGradient id={`mg${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="-298" x2="0" y2="10">
            <stop offset="0" stopColor="#FFB703" />
            <stop offset="0.45" stopColor="#E8590C" />
            <stop offset="1" stopColor="#C8360A" />
          </linearGradient>
        </defs>
      )}
      <path d={MARK.letters} fill={fill} fillRule="evenodd" />
    </g>
  )
}

export function MarkMini({ className = 'h-10 w-auto', tone = 'dark', title }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      viewBox={`0 0 ${MARK.w} ${MARK.h}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
      shapeRendering="geometricPrecision"
      className={className}
      fill="none"
    >
      <MarkArt id={id} tone={tone} />
    </svg>
  )
}

// The full logo. "stack" is the mark over the name, "row" is the mark beside it, "word" is the name alone.
export function Lockup({ variant = 'stack', tone = 'dark', className = 'h-32 w-auto', title = 'Smoky Bros BBQ' }) {
  const id = useId().replace(/:/g, '')
  const data = paths[variant] ?? paths.stack
  const colour = TONES[tone] ?? TONES.dark
  const pad = 6

  return (
    <svg
      viewBox={`${-pad} ${-pad} ${data.w + pad * 2} ${data.h + pad * 2}`}
      role="img"
      aria-label={title}
      shapeRendering="geometricPrecision"
      className={className}
      fill="none"
    >
      {variant !== 'word' && (
        <g transform={`translate(${data.mark.tx} ${data.mark.ty}) scale(${data.mark.s})`}>
          <MarkArt id={id} tone={tone} />
        </g>
      )}
      <path d={data.letters} fill={colour.word} />
      <path d={data.bbq} fill={colour.bbq} />
      {data.rules.map((rule, index) => (
        <rect key={index} x={rule.x} y={rule.y} width={rule.w} height={rule.h} fill={colour.rule} fillOpacity="0.7" />
      ))}
    </svg>
  )
}

export default MarkMini
