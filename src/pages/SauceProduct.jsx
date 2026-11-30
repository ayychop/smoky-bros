import { motion } from 'framer-motion'
import { ArrowLeft, ChevronDown, Flame, Rotate3d, ShieldCheck, Truck } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import bottleModel from '../assets/brand/models/hot-sauce-bottle.glb?url'
import Model3D from '../components/Model3D'
import { ExitSign } from '../components/RoadSign'
import SauceBottle from '../components/SauceBottle'
import Smoke from '../components/Smoke'
import MagneticButton from '../components/MagneticButton'
import Stepper from '../components/shop/Stepper'
import { DELIVERY, HEATS, PRODUCT, money } from '../data/shop'
import { EASE_OUT_EXPO } from '../easing'
import { useCart } from '../lib/cartContext'
import useNoIndex from '../lib/useNoIndex'

const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun'

function Flames({ count, size = 16 }) {
  return (
    <span className="flex" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <Flame key={i} size={size} className="-mr-0.5 fill-sun text-sun" strokeWidth={1.5} />
      ))}
    </span>
  )
}

function Fold({ title, children }) {
  return (
    <details className="group border-b border-white/10 py-1">
      <summary className={`flex cursor-pointer list-none items-center justify-between py-4 text-xs font-bold uppercase tracking-[0.22em] text-white marker:hidden [&::-webkit-details-marker]:hidden ${ring}`}>
        {title}
        <ChevronDown size={16} aria-hidden="true" className="text-sun transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="pb-5 text-sm leading-relaxed text-white/70">{children}</div>
    </details>
  )
}

export default function SauceProduct() {
  // EXAMPLE shop: remove this line when the real product goes live
  useNoIndex('noindex')
  const { add, open } = useCart()
  const navigate = useNavigate()
  // The heat can arrive from the menu card (/sauce?heat=hot)
  const [params] = useSearchParams()
  const [heatId, setHeatId] = useState(() => HEATS.find((entry) => entry.id === params.get('heat'))?.id ?? 'medium')
  const [qty, setQty] = useState(1)
  const heat = HEATS.find((entry) => entry.id === heatId)

  const addToBasket = () => {
    add(heatId, qty)
    open()
  }
  const buyNow = () => {
    add(heatId, qty)
    navigate('/checkout')
  }

  return (
    <main className="ember-glow relative isolate overflow-hidden bg-ink px-6 pb-24 pt-28 text-white md:pt-32">
      <Smoke tone="dark" plumes={3} wisps={3} />
      <div className="relative mx-auto max-w-6xl">
        <Link to="/#menu" className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-sun ${ring}`}>
          <ArrowLeft size={14} aria-hidden="true" /> The menu
        </Link>

        <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* The bottle. Drag it round. It keeps well clear of every edge so nothing is ever clipped. */}
          <motion.div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#2A110B] via-[#160D0A] to-ink lg:sticky lg:top-28"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
          >
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(200,54,10,0.5),rgba(200,54,10,0.14)_55%,transparent)]" />
            <div aria-hidden="true" className="absolute bottom-[9.5%] left-1/2 h-10 w-[58%] -translate-x-1/2 rounded-[50%] border border-sun/60 bg-[radial-gradient(closest-side,rgba(200,54,10,0.4),rgba(200,54,10,0.04))] shadow-[0_0_50px_-4px_rgba(200,54,10,0.6)]" />
            <div aria-hidden="true" className="absolute bottom-[11%] left-1/2 h-6 w-[34%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-[4px]" />

            <div className="absolute inset-x-[10%] bottom-[9%] top-[14%] md:top-[6%]">
              <Model3D
                src={bottleModel}
                alt="A bottle of Bros BBQ Sauce, drag to turn it"
                className="h-full w-full"
                fallback={<SauceBottle eager className="h-full w-auto" />}
                orbit="0deg 84deg auto"
                fov="20deg"
                speed="24deg"
                drag
                lockTilt
              />
            </div>

            <p className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/80 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-sun backdrop-blur">Example product</p>
            <p className="pointer-events-none absolute right-4 top-4 flex items-center gap-2 rounded-full bg-ink/80 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
              <Rotate3d aria-hidden="true" className="h-3.5 w-3.5 text-sun" />
              <span className="sm:hidden">Drag</span>
              <span className="hidden sm:inline">Drag to turn</span>
            </p>
          </motion.div>

          {/* The details and the buy */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.12, ease: EASE_OUT_EXPO }}>
            <ExitSign exit="02" className="text-white">
              The Sauce
            </ExitSign>
            <h1 className="mt-5 font-display text-5xl leading-[1.04] md:text-6xl">{PRODUCT.name}</h1>
            <p className="mt-4 text-balance text-lg leading-relaxed text-white/70">{PRODUCT.tagline}</p>

            <p className="mt-7 flex items-baseline gap-3">
              <span className="font-display text-4xl tabular-nums text-white">{money(PRODUCT.price)}</span>
              <span className="text-sm text-white/50">{PRODUCT.size} bottle</span>
            </p>

            <fieldset className="mt-8">
              <legend className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-white">Choose your heat</legend>
              <div role="radiogroup" className="grid grid-cols-3 gap-3">
                {HEATS.map((entry) => {
                  const on = entry.id === heatId
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setHeatId(entry.id)}
                      className={`flex flex-col items-center gap-2 rounded-2xl border px-3 py-4 transition-all duration-300 ${ring} ${
                        on ? 'border-sun bg-gradient-to-b from-[#3d170b] to-ink shadow-[0_20px_40px_-22px_rgba(200,54,10,0.8)]' : 'border-white/15 bg-white/[0.03] hover:border-sun/50'
                      }`}
                    >
                      <Flames count={entry.flames} size={18} />
                      <span className="font-cond text-sm tracking-[0.22em] text-white">{entry.label}</span>
                    </button>
                  )
                })}
              </div>
              <p aria-live="polite" className="mt-3 text-sm text-white/60">
                {heat.note}
              </p>
            </fieldset>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-white">Quantity</p>
                <Stepper value={qty} min={1} onChange={setQty} label="Quantity" />
              </div>
              <p className="ml-auto text-right">
                <span className="block text-xs uppercase tracking-[0.2em] text-white/50">Total</span>
                <span className="font-display text-3xl tabular-nums">{money(PRODUCT.price * qty)}</span>
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <MagneticButton className="flex-1">
                <button
                  type="button"
                  onClick={addToBasket}
                  className={`flex w-full items-center justify-center rounded-full bg-chili px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-ember transition-colors duration-200 hover:bg-flame ${ring}`}
                >
                  Add to basket
                </button>
              </MagneticButton>
              <button
                type="button"
                onClick={buyNow}
                className={`flex flex-1 items-center justify-center rounded-full border border-white/30 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:border-sun hover:text-sun ${ring}`}
              >
                Buy now
              </button>
            </div>

            <ul className="mt-7 space-y-3 text-sm text-white/65">
              <li className="flex items-center gap-3">
                <Truck size={17} aria-hidden="true" className="shrink-0 text-sun" strokeWidth={1.8} />
                Free delivery over {money(DELIVERY.freeOver)}, otherwise {money(DELIVERY.flat)}
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck size={17} aria-hidden="true" className="shrink-0 text-sun" strokeWidth={1.8} />
                Example shop, the checkout works but no payment is taken
              </li>
            </ul>

            <div className="mt-9 border-t border-white/10">
              <Fold title="About the sauce">
                {PRODUCT.intro.map((paragraph) => (
                  <p key={paragraph} className="mt-3 first:mt-0">
                    {paragraph}
                  </p>
                ))}
              </Fold>
              <Fold title="The bottle">
                <dl>
                  {PRODUCT.details.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-6 border-b border-white/10 py-2 last:border-0">
                      <dt className="text-white/50">{label}</dt>
                      <dd className="text-right text-white/85">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Fold>
              <Fold title="Ingredients">{PRODUCT.ingredients}</Fold>
              <Fold title="Delivery">{PRODUCT.delivery}</Fold>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
