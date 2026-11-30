import usePauseOffscreen from '../lib/usePauseOffscreen'
import { BEAD_AT, BEAD_RADIUS, ITEM_ANGLE, polar, WHEEL_RADIUS } from '../lib/wheelGeometry'

// The wheel round the SB, drawn as a pitmaster's smoker dial and kept deliberately quiet: hairlines only. The gauge is set
// to 225, the temperature low and slow is cooked at; heat climbs it toward the top, a single ember travels the rim, and
// the SB passes its heat out to the four things on the wheel along fine lines of light.
//
// Everything lives in one square, 100 units a side, so the geometry is exact at every size.
// An angle is in degrees clockwise from the top. The wheel's centre is (50, 50).

// The gauge runs from the lower left card, up over the top and down to the lower right card, so its ends tuck under them.
// The gap at the bottom, between the two lower cards, is for the nameplate.
const GAUGE_FROM = 180 + ITEM_ANGLE
const GAUGE_TO = 180 - ITEM_ANGLE

// The spokes leave a fine ring that frames the SB, and end at the bead beside each card
const HALO_RADIUS = 19
const DIAGONALS = { brisket: 315, seal: 45, wings: 135, ribs: 225 }

// Heat passes from the SB out along each spoke, one after another, round the wheel
const HEAT_ORDER = ['brisket', 'seal', 'wings', 'ribs']

const f = (n) => Math.round(n * 100) / 100
const at = (degrees, radius) => {
  const { x, y } = polar(degrees, radius)
  return `${f(x)} ${f(y)}`
}

export default function FireWheel() {
  const paused = usePauseOffscreen()

  return (
    <div ref={paused} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none" shapeRendering="geometricPrecision">
        <defs>
          {/* Heat rises: ember at the bottom of the gauge, fire gold at the top */}
          <linearGradient id="wheelHeat" gradientUnits="userSpaceOnUse" x1="50" y1="94" x2="50" y2="6">
            <stop offset="0" stopColor="#C8360A" />
            <stop offset="0.55" stopColor="#E0450F" />
            <stop offset="1" stopColor="#FFB703" />
          </linearGradient>
          {/* Each spoke is brightest where it leaves the SB and fades as it reaches the card */}
          {Object.entries(DIAGONALS).map(([name, degrees]) => {
            const from = polar(degrees, HALO_RADIUS)
            const to = polar(degrees, BEAD_RADIUS)
            return (
              <linearGradient key={name} id={`spoke-${name}`} gradientUnits="userSpaceOnUse" x1={f(from.x)} y1={f(from.y)} x2={f(to.x)} y2={f(to.y)}>
                <stop offset="0" stopColor="#FFB703" stopOpacity="0.7" />
                <stop offset="1" stopColor="#FFB703" stopOpacity="0.12" />
              </linearGradient>
            )
          })}
        </defs>

        {/* The rim: one hairline all the way round */}
        <circle cx="50" cy="50" r={WHEEL_RADIUS} stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="0.2" />

        {/* The gauge: the heat arc */}
        <path d={`M${at(GAUGE_FROM, WHEEL_RADIUS)} A${WHEEL_RADIUS} ${WHEEL_RADIUS} 0 1 1 ${at(GAUGE_TO, WHEEL_RADIUS)}`} stroke="url(#wheelHeat)" strokeWidth="0.45" strokeLinecap="round" />

        {/* A fine ring round the SB */}
        <circle cx="50" cy="50" r={HALO_RADIUS} stroke="#FFB703" strokeOpacity="0.22" strokeWidth="0.2" />

        {/* The spokes: one hairline each, with a short streak of light running out along it in turn */}
        {HEAT_ORDER.map((name, index) => {
          const degrees = DIAGONALS[name]
          const d = `M${at(degrees, HALO_RADIUS)} L${at(degrees, BEAD_RADIUS)}`
          return (
            <g key={name}>
              <path d={d} stroke={`url(#spoke-${name})`} strokeWidth="0.25" strokeLinecap="round" />
              <path
                d={d}
                pathLength="1"
                className="wheel-streak"
                stroke="#FFE2AA"
                strokeWidth="0.45"
                strokeLinecap="round"
                strokeDasharray="0.14 2"
                style={{ animationDelay: `${index * 1.1}s` }}
              />
            </g>
          )
        })}
      </svg>

      {/* An ember that travels the rim, with a short tail of light behind it */}
      <div
        className="absolute inset-[6%] animate-[spin_16s_linear_infinite] rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, transparent 0deg, transparent 262deg, rgba(255,150,40,0.3) 322deg, rgba(255,226,170,0.95) 357deg, transparent 360deg)',
          WebkitMask: 'radial-gradient(closest-side, transparent calc(100% - 2px), #000 calc(100% - 1px), #000 calc(100% - 0.2px), transparent 100%)',
          mask: 'radial-gradient(closest-side, transparent calc(100% - 2px), #000 calc(100% - 1px), #000 calc(100% - 0.2px), transparent 100%)',
        }}
      />

      {/* The beads where each spoke meets its card. They glow in turn, so the heat seems to travel round the wheel. */}
      {HEAT_ORDER.map((name, index) => {
        const { x, y } = BEAD_AT[name]
        return (
          <span
            key={name}
            className="wheel-bead absolute block h-[1.5%] w-[1.5%] rounded-full bg-gold"
            style={{ left: `${f(x)}%`, top: `${f(y)}%`, marginLeft: '-0.75%', marginTop: '-0.75%', animationDelay: `${index * 1.1 + 0.35}s` }}
          />
        )
      })}

      {/* The nameplate in the gap at the bottom of the gauge */}
      <div className="absolute inset-x-0 -mt-[0.8rem] flex justify-center" style={{ top: '94%' }}>
        <span className="font-cond flex items-center gap-2 rounded-full border border-gold/40 bg-ink px-3 py-1.5 text-[0.56rem] leading-none tracking-[0.26em] text-gold sm:gap-2.5 sm:px-4 sm:text-[0.66rem]">
          <span className="text-white">225&deg;F</span>
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
          <span className="pl-[0.26em]">Low &amp; Slow</span>
        </span>
      </div>
    </div>
  )
}
