import { AnimatePresence, motion } from 'framer-motion'
import { Flame, ShoppingBag, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import bottle from '../../assets/sauce-bottle.webp'
import { DELIVERY, PRODUCT, money } from '../../data/shop'
import { EASE_OUT_EXPO } from '../../easing'
import { useCart } from '../../lib/cartContext'
import Stepper from './Stepper'

const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun'

// The bag in the navbar, with a count that pops when something is added
export function BasketButton() {
  const { count, open } = useCart()
  return (
    <button
      type="button"
      onClick={open}
      aria-label={count ? `Basket, ${count} ${count === 1 ? 'item' : 'items'}` : 'Basket, empty'}
      className={`relative hidden h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:border-sun hover:text-sun lg:flex ${ring}`}
    >
      <ShoppingBag size={17} aria-hidden="true" strokeWidth={2.2} />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 14 }}
            className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sun px-1 text-[0.65rem] font-extrabold tabular-nums text-ink"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

// On a phone the navbar is full, so the basket floats at the bottom of the screen once it has something in it
export function BasketFab() {
  const { count, subtotal, open, isOpen } = useCart()
  const { pathname } = useLocation()
  const show = count > 0 && !isOpen && pathname !== '/checkout' && pathname !== '/brand'
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={open}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          aria-label={`Open basket, ${count} ${count === 1 ? 'item' : 'items'}, ${money(subtotal)}`}
          className={`fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-chili py-3 pl-4 pr-5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-ember lg:hidden ${ring}`}
        >
          <ShoppingBag size={17} aria-hidden="true" strokeWidth={2.4} />
          <span className="tabular-nums">
            {count} · {money(subtotal)}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

function Line({ line }) {
  const { setQty, remove } = useCart()
  return (
    <li className="flex gap-4 border-b border-white/10 py-5">
      <div className="flex h-24 w-20 shrink-0 items-end justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#2A110B] to-ink p-2 ring-1 ring-white/10">
        <img src={bottle} alt="" className="h-full w-auto object-contain" draggable="false" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-lg leading-tight text-white">{PRODUCT.name}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-white/60">
              {Array.from({ length: line.heat.flames }).map((_, i) => (
                <Flame key={i} size={12} aria-hidden="true" className="-mr-1 fill-sun text-sun" strokeWidth={1.5} />
              ))}
              <span className="ml-1.5">{line.heat.label}</span>
            </p>
          </div>
          <p className="text-sm font-semibold tabular-nums text-white">{money(line.total)}</p>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <Stepper value={line.qty} onChange={(next) => setQty(line.heatId, next)} label={`Quantity, ${line.heat.label}`} />
          <button type="button" onClick={() => remove(line.heatId)} className={`text-[0.7rem] uppercase tracking-[0.18em] text-white/50 underline-offset-4 transition-colors hover:text-white hover:underline ${ring}`}>
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}

export default function CartDrawer() {
  const { lines, count, subtotal, delivery, total, isOpen, close } = useCart()
  const closeRef = useRef(null)
  const { pathname } = useLocation()

  // The basket closes when you land on another page
  useEffect(() => {
    close()
  }, [pathname, close])

  useEffect(() => {
    if (!isOpen) return undefined
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event) => event.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  const toFree = DELIVERY.freeOver - subtotal

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.button
            type="button"
            aria-label="Close basket"
            tabIndex={-1}
            className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your basket"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-white/10 bg-ink text-white shadow-[-40px_0_100px_-30px_rgba(200,54,10,0.45)]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h2 className="font-display text-2xl">Your basket</h2>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close basket" className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-sun hover:text-sun ${ring}`}>
                <X size={17} aria-hidden="true" strokeWidth={2.6} />
              </button>
            </header>

            {count === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <ShoppingBag size={38} aria-hidden="true" strokeWidth={1.4} className="text-sun" />
                <p className="mt-5 font-display text-2xl">Nothing here yet</p>
                <p className="mt-2 text-sm text-white/60">The sauce is waiting.</p>
                <Link to="/sauce" className={`mt-7 inline-flex rounded-full bg-chili px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-flame ${ring}`}>
                  Shop the sauce
                </Link>
              </div>
            ) : (
              <>
                <ul data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-6">
                  {lines.map((line) => (
                    <Line key={line.heatId} line={line} />
                  ))}
                </ul>

                <footer className="border-t border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent px-6 pb-6 pt-5">
                  {toFree > 0 ? (
                    <p className="mb-4 rounded-xl border border-sun/30 bg-sun/[0.07] px-4 py-2.5 text-xs leading-relaxed text-sun">
                      Add {money(toFree)} more for free delivery
                    </p>
                  ) : (
                    <p className="mb-4 rounded-xl border border-sun/30 bg-sun/[0.07] px-4 py-2.5 text-xs leading-relaxed text-sun">You have free delivery</p>
                  )}
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between text-white/70">
                      <dt>Subtotal</dt>
                      <dd className="tabular-nums">{money(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <dt>Delivery</dt>
                      <dd className="tabular-nums">{delivery === 0 ? 'Free' : money(delivery)}</dd>
                    </div>
                    <div className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold">
                      <dt>Total</dt>
                      <dd className="tabular-nums">{money(total)}</dd>
                    </div>
                  </dl>
                  <Link to="/checkout" className={`mt-5 flex w-full items-center justify-center rounded-full bg-chili px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-ember transition-colors hover:bg-flame ${ring}`}>
                    Checkout
                  </Link>
                  <p className="mt-3 text-center text-[0.7rem] uppercase tracking-[0.16em] text-white/40">Example shop. No payment is taken</p>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
