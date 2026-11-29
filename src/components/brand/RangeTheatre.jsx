import { AnimatePresence, motion } from 'framer-motion'
import { Box, Rotate3d } from 'lucide-react'
import { useState } from 'react'
import { EASE_OUT_EXPO } from '../../easing'
import { SERVE, UNIFORM } from '../../data/brandRange'
import Model3D from '../Model3D'

// The whole range in one place: a studio plate on the left, the spec sheet on the right, the full line along the bottom.
// Uniform shows front, back and the stitched detail. Packaging shows the studio shot and a real 3D model you can turn.

const ITEMS = [
  ...UNIFORM.map((item) => ({ ...item, group: 'uniform' })),
  ...SERVE.map((item) => ({ ...item, group: 'serve' })),
]

const GROUPS = [
  { id: 'all', label: 'The range', count: ITEMS.length },
  { id: 'uniform', label: 'Uniform', count: UNIFORM.length },
  { id: 'serve', label: 'Serve and ship', count: SERVE.length },
]

const VIEW_LABEL = { front: 'Front', back: 'Back', detail: 'Stitch detail', studio: 'Studio', model: 'Turn in 3D' }

const viewsOf = (item) => (item.group === 'uniform' ? Object.keys(item.views) : ['studio', 'model'])
const imageOf = (item, view) => (item.group === 'uniform' ? item.views[view] : item.image)
const firstView = (item) => viewsOf(item)[0]

function Swatch({ colour }) {
  return (
    <li className="flex items-center gap-3">
      <span aria-hidden="true" className="h-7 w-7 shrink-0 rounded-full ring-1 ring-white/25" style={{ background: colour.hex }} />
      <span className="text-sm leading-tight text-white/85">
        {colour.name}
        <span className="block text-[0.7rem] uppercase tracking-[0.16em] text-white/45">
          {colour.hex}
          {colour.role ? `, ${colour.role}` : ''}
        </span>
      </span>
    </li>
  )
}

function Fact({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-white/10 py-2.5 text-sm">
      <dt className="shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/45">{label}</dt>
      <dd className="text-right text-white/85">{value}</dd>
    </div>
  )
}

export default function RangeTheatre() {
  const [group, setGroup] = useState('all')
  const [activeId, setActiveId] = useState(ITEMS[0].id)
  const [view, setView] = useState(firstView(ITEMS[0]))

  const shown = group === 'all' ? ITEMS : ITEMS.filter((item) => item.group === group)
  const item = ITEMS.find((entry) => entry.id === activeId)
  const views = viewsOf(item)
  const model = view === 'model'

  const choose = (next) => {
    setActiveId(next.id)
    setView(firstView(next))
  }

  const chooseGroup = (id) => {
    setGroup(id)
    const list = id === 'all' ? ITEMS : ITEMS.filter((entry) => entry.group === id)
    if (!list.some((entry) => entry.id === activeId)) choose(list[0])
  }

  return (
    <div>
      {/* Filter */}
      <div role="tablist" aria-label="Filter the range" className="mx-auto flex max-w-fit items-center justify-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 sm:gap-2 sm:p-1.5">
        {GROUPS.map(({ id, label, count }) => {
          const on = group === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => chooseGroup(id)}
              className={`whitespace-nowrap rounded-full px-3 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 sm:px-5 sm:text-[0.7rem] sm:tracking-[0.2em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB703] ${on ? 'bg-[#FFB703] text-[#050505]' : 'text-white/60 hover:text-white'}`}
            >
              {label}
              <span className={`ml-1.5 sm:ml-2 ${on ? 'text-[#050505]/60' : 'text-white/35'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* The studio plate */}
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-[#EDEBE6] shadow-[0_50px_100px_-40px_rgba(200,54,10,0.55)] ring-1 ring-white/15">
            {/* The small copy shows at once, then the 4K image fades in over it */}
            {!model && (view === 'front' || view === 'studio') ? <img src={item.thumb} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" /> : null}
            <AnimatePresence initial={false}>
              {model ? (
                <motion.div key={`${item.id}-model`} className="absolute inset-x-4 bottom-[4.5rem] top-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                  <Model3D
                    src={item.model}
                    alt={`${item.name}, a 3D model you can turn`}
                    className="h-full w-full"
                    fallback={<img src={item.image} alt="" className="h-full w-full object-cover" />}
                    orbit="25deg 74deg auto"
                    fov="28deg"
                    speed="22deg"
                    shadow={0.9}
                    exposure={1.05}
                    drag
                  />
                </motion.div>
              ) : (
                <motion.img
                  key={`${item.id}-${view}`}
                  src={imageOf(item, view)}
                  alt={`${item.name}, ${VIEW_LABEL[view].toLowerCase()}`}
                  width="1200"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                />
              )}
            </AnimatePresence>

            <p className="pointer-events-none absolute left-5 top-5 rounded-full bg-[#050505]/80 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#FFB703] backdrop-blur">
              {item.style ?? item.material}
            </p>
            {model ? (
              <p className="pointer-events-none absolute right-5 top-5 flex items-center gap-2 rounded-full bg-[#050505]/80 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
                <Rotate3d aria-hidden="true" className="h-3.5 w-3.5 text-[#FFB703]" />
                <span className="sm:hidden">Drag</span>
                <span className="hidden sm:inline">Drag to turn</span>
              </p>
            ) : null}

            {/* Views */}
            <div role="group" aria-label="View" className="absolute inset-x-0 bottom-5 flex justify-center px-4">
              <div className="flex max-w-full flex-wrap justify-center gap-1.5 rounded-full bg-[#050505]/85 p-1.5 backdrop-blur">
                {views.map((name) => {
                  const on = view === name
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setView(name)}
                      className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB703] ${on ? 'bg-[#FFB703] text-[#050505]' : 'text-white/70 hover:text-white'}`}
                    >
                      {name === 'model' ? <Box aria-hidden="true" className="h-3.5 w-3.5" /> : null}
                      {VIEW_LABEL[name]}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* The spec sheet */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={item.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#FFB703]">{item.group === 'uniform' ? 'Uniform' : 'Serve and ship'}</p>
            <h3 className="mt-4 font-display text-4xl leading-[1.05] text-[#F5F5F5] md:text-5xl">{item.name}</h3>
            {item.colourway ? <p className="mt-3 font-display text-xl italic text-white/60">{item.colourway}</p> : <p className="mt-3 font-display text-xl italic text-white/60">{item.material}</p>}

            {item.swatches ? (
              <ul aria-label="Colours" className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
                {item.swatches.map((colour) => (
                  <Swatch key={colour.name + colour.hex} colour={colour} />
                ))}
              </ul>
            ) : null}

            <dl className="mt-8 border-t border-white/10">
              {item.group === 'uniform' ? (
                <>
                  <Fact label="Style number" value={item.style} />
                  <Fact label="Cloth" value={item.cloth} />
                  <Fact label="Made of" value={item.composition} />
                  <Fact label="Decoration" value={item.decoration} />
                  {item.art ? <Fact label="Artwork" value={item.art.replace('Front artwork ', '')} /> : null}
                  <Fact label="Season" value={item.season} />
                </>
              ) : (
                <>
                  <Fact label="Material" value={item.material} />
                  {item.facts.map(([label, value]) => (
                    <Fact key={label} label={label} value={value} />
                  ))}
                </>
              )}
            </dl>

            <ul className="mt-7 space-y-3">
              {item.notes.map((note) => (
                <li key={note} className="flex gap-3 text-sm leading-relaxed text-white/60">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#FFB703]" />
                  {note}
                </li>
              ))}
            </ul>

            {item.trims ? (
              <ul aria-label="Trims" className="mt-7 flex flex-wrap gap-2">
                {item.trims.map((trim) => (
                  <li key={trim} className="rounded-full border border-white/15 px-3.5 py-1.5 text-[0.7rem] uppercase tracking-[0.14em] text-white/65">
                    {trim}
                  </li>
                ))}
              </ul>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* The line */}
      <ul aria-label="Every piece" className="mt-12 flex snap-x overscroll-x-contain gap-3 overflow-x-auto pb-3 [scrollbar-width:none] md:grid md:grid-cols-7 md:overflow-visible [&::-webkit-scrollbar]:hidden">
        {shown.map((entry) => {
          const on = entry.id === activeId
          return (
            <li key={entry.id} className="w-28 shrink-0 snap-start md:w-auto">
              <button
                type="button"
                onClick={() => choose(entry)}
                aria-current={on ? 'true' : undefined}
                aria-label={`${entry.name}${entry.colourway ? `, ${entry.colourway}` : ''}`}
                className="group block w-full text-left focus-visible:outline-none"
              >
                <span className={`relative block aspect-square overflow-hidden rounded-2xl bg-[#EDEBE6] ring-2 transition-all duration-500 group-focus-visible:ring-[#FFB703] ${on ? 'ring-[#FFB703]' : 'ring-transparent group-hover:ring-white/40'}`}>
                  <img src={entry.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className={`mt-2.5 block text-[0.65rem] font-semibold uppercase leading-snug tracking-[0.16em] transition-colors duration-300 ${on ? 'text-[#FFB703]' : 'text-white/50 group-hover:text-white/80'}`}>
                  {entry.name}
                  {entry.colourway ? <span className="block font-normal normal-case tracking-normal text-white/35">{entry.colourway}</span> : null}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
