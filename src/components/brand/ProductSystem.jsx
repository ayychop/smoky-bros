import { motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '../../easing'
import { CLOTH_COLOURS, PRINT_COLOURS } from '../../data/brandRange'

// What holds the range together: the colours on cloth, the colours in print and the Smoke Veil pattern. The type is the site's own,
// shown in the Typography chapter.

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1, ease: EASE_OUT_EXPO },
}


function Chip({ colour, delay = 0 }) {
  return (
    <motion.li {...reveal} transition={{ ...reveal.transition, delay }} className="flex flex-col items-center text-center">
      <span className="block aspect-square w-full max-w-[9.5rem] rounded-full shadow-[0_26px_60px_-28px_rgba(0,0,0,0.95)] ring-1 ring-white/20 transition-transform duration-700 ease-out hover:scale-105" style={{ background: colour.hex }} />
      <span className="mt-5 font-display text-base leading-tight text-[#F5F5F5] sm:text-lg">{colour.name}</span>
      <span className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">{colour.hex}</span>
      <span className="mt-1 text-[0.65rem] tracking-[0.04em] text-white/35 sm:text-[0.7rem] sm:tracking-[0.08em]">{colour.cmyk}</span>
      {colour.pms ? <span className="mt-0.5 text-[0.65rem] tracking-[0.04em] text-white/35 sm:text-[0.7rem] sm:tracking-[0.08em]">{colour.pms}</span> : null}
    </motion.li>
  )
}

// A few soft columns of rising smoke, tiled. Drawn as paths, so it stays crisp at any size.
function SmokeVeil({ className = '' }) {
  const rise = (x, a, b) => `M${x} 400 C${x + a} 330 ${x - b} 270 ${x + a * 0.4} 200 S${x - a} 70 ${x + b * 0.5} 0`
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="400" fill="#1B0802" />
      <g fill="none" strokeLinecap="round">
        {[
          [30, 26, 18, '#DF400F', 0.9, 3],
          [75, -22, 30, '#EC9074', 0.5, 2],
          [120, 30, 14, '#DF400F', 0.55, 5],
          [168, -26, 22, '#EC9074', 0.75, 2],
          [214, 22, 28, '#DF400F', 0.95, 4],
          [262, -30, 16, '#EC9074', 0.45, 2],
          [305, 24, 26, '#DF400F', 0.6, 3],
          [352, -20, 20, '#EC9074', 0.8, 2],
        ].map(([x, a, b, stroke, opacity, width], i) => (
          <path key={i} d={rise(x, a, b)} stroke={stroke} strokeOpacity={opacity} strokeWidth={width} />
        ))}
      </g>
    </svg>
  )
}

export default function ProductSystem() {
  return (
    <div className="space-y-16 md:space-y-24">
      <div className="grid gap-12 lg:grid-cols-[3fr_4fr] lg:gap-16">
        <div>
          <motion.p {...reveal} className="text-xs font-semibold uppercase tracking-[0.35em] text-[#FFB703]">On cloth</motion.p>
          <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
            {CLOTH_COLOURS.map((colour, index) => (
              <Chip key={colour.hex} colour={colour} delay={index * 0.1} />
            ))}
          </ul>
        </div>
        <div>
          <motion.p {...reveal} className="text-xs font-semibold uppercase tracking-[0.35em] text-[#FFB703]">In print</motion.p>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4">
            {PRINT_COLOURS.map((colour, index) => (
              <Chip key={colour.hex} colour={colour} delay={index * 0.1} />
            ))}
          </ul>
        </div>
      </div>

      <div>
        <motion.div {...reveal} className="relative min-h-[16rem] overflow-hidden rounded-3xl ring-1 ring-white/15">
          <SmokeVeil className="absolute inset-0 h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1B0802] from-30% via-[#1B0802]/85 via-55% to-transparent" />
          <div className="relative flex h-full min-h-[16rem] flex-col justify-end p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#EC9074]">Pattern</p>
            <p className="mt-3 font-display text-3xl text-[#F5F5F5]">Smoke Veil</p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">Rising smoke in ember and ash, carried across the packaging</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
