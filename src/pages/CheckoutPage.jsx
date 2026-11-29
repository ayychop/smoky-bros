import { Flame, Loader2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import bottle from '../assets/sauce-bottle.webp'
import BookingSuccess from '../components/booking/BookingSuccess'
import Field from '../components/forms/Field'
import MagneticButton from '../components/MagneticButton'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { PRODUCT, money } from '../data/shop'
import { useCart } from '../lib/cartContext'
import { makeReference } from '../lib/reference'
import useNoIndex from '../lib/useNoIndex'

const EMPTY = { email: '', name: '', phone: '', line1: '', line2: '', city: '', postcode: '' }

function validate(data) {
  const errors = {}
  if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) errors.email = 'Enter a valid email address.'
  if (!data.name.trim()) errors.name = 'Tell us your name.'
  if (data.phone.trim() && data.phone.replace(/\D/g, '').length < 7) errors.phone = 'That number looks too short.'
  if (!data.line1.trim()) errors.line1 = 'Enter the first line of the address.'
  if (!data.city.trim()) errors.city = 'Enter the town or city.'
  if (!/^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/.test(data.postcode.trim())) errors.postcode = 'Enter a UK postcode, like SL6 1AA.'
  return errors
}

function Summary({ lines, subtotal, delivery, total }) {
  return (
    <aside className="relative overflow-hidden rounded-3xl border border-ink bg-teal p-7 text-cream shadow-sticker lg:sticky lg:top-32">
      <div aria-hidden="true" className="halftone-light pointer-events-none absolute inset-0 opacity-60" />
      <p className="relative inline-block bg-sun px-3 py-1 font-marker text-lg text-ink">Your order</p>
      <ul className="relative mt-6 divide-y divide-cream/15">
        {lines.map((line) => (
          <li key={line.heatId} className="flex items-center gap-4 py-4 first:pt-0">
            <span className="relative flex h-20 w-16 shrink-0 items-end justify-center overflow-hidden rounded-lg bg-gradient-to-b from-[#2A110B] to-ink p-1.5 ring-1 ring-white/10">
              <img src={bottle} alt="" className="h-full w-auto object-contain" draggable="false" />
              <span className="absolute -right-0 -top-0 flex h-5 min-w-5 items-center justify-center rounded-bl-lg bg-sun px-1 text-[0.65rem] font-extrabold text-ink">{line.qty}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg leading-tight">{PRODUCT.name}</span>
              <span className="mt-1 flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-cream/65">
                {Array.from({ length: line.heat.flames }).map((_, i) => (
                  <Flame key={i} size={12} aria-hidden="true" className="-mr-0.5 fill-sun text-sun" strokeWidth={1.5} />
                ))}
                <span className="ml-1">{line.heat.label}</span>
              </span>
            </span>
            <span className="text-sm font-semibold tabular-nums">{money(line.total)}</span>
          </li>
        ))}
      </ul>
      <dl className="relative mt-5 space-y-2 border-t border-dashed border-cream/40 pt-5 text-sm font-medium">
        <div className="flex justify-between text-cream/80">
          <dt>Subtotal</dt>
          <dd className="tabular-nums">{money(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-cream/80">
          <dt>Delivery</dt>
          <dd className="tabular-nums">{delivery === 0 ? 'Free' : money(delivery)}</dd>
        </div>
        <div className="flex justify-between pt-2 text-lg font-bold">
          <dt>Total</dt>
          <dd className="tabular-nums">{money(total)}</dd>
        </div>
      </dl>
    </aside>
  )
}

export default function CheckoutPage() {
  // EXAMPLE shop: remove this line when real checkout goes live
  useNoIndex('noindex')
  const { lines, count, subtotal, delivery, total, clear } = useCart()
  const [data, setData] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [order, setOrder] = useState(null)
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const set = (key) => (value) => {
    setData((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(data)
    setErrors(found)
    if (Object.values(found).some(Boolean)) return

    setSending(true)
    // EXAMPLE: nothing is charged and nothing is sent. When the shop goes live, this is where the order
    // is created and the customer is handed to the payment provider.
    timerRef.current = window.setTimeout(() => {
      setOrder({ reference: makeReference('SB'), name: data.name.trim().split(' ')[0], email: data.email.trim(), total: money(total), count })
      clear()
      setSending(false)
    }, 1400)
  }

  if (order) {
    return (
      <>
        <PageHeader eyebrow="Checkout" title="Order placed" copy="This was an example order, so nothing was charged." />
        <div className="paper pb-24 pt-12">
          <section className="mx-auto max-w-6xl px-6">
            <BookingSuccess
              reference={order.reference}
              title="Example order placed"
              lines={[
                `Thanks ${order.name}. ${order.count} ${order.count === 1 ? 'bottle' : 'bottles'} of Bros BBQ Sauce (${order.total}) would be on the way.`,
                `A confirmation would go to ${order.email}.`,
                'This is an example order. Real orders switch on when the shop goes live.',
              ]}
            />
          </section>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader eyebrow="Checkout" title="Almost there" copy="Tell us where the sauce is going. This is an example checkout, so nothing is charged." />

      <div className="paper pb-20 pt-12">
        <section className="mx-auto max-w-6xl px-6">
          {count === 0 ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-ink bg-cream px-8 py-14 text-center shadow-sticker">
              <p className="font-display text-3xl text-ink">Your basket is empty</p>
              <p className="mt-3 text-base font-medium text-ink/70">Add a bottle and come back.</p>
              <div className="mt-8">
                <MagneticButton>
                  <Link
                    to="/sauce"
                    className="inline-flex items-center justify-center rounded-full border border-ink bg-chili px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-cream shadow-sticker transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    Shop the sauce
                  </Link>
                </MagneticButton>
              </div>
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
              <Reveal y={24} amount={0.1}>
                <form noValidate onSubmit={handleSubmit} className="space-y-10">
                  <fieldset className="space-y-6">
                    <legend className="mb-6 font-display text-3xl text-ink">Contact</legend>
                    <Field label="Email" name="email" type="email" value={data.email} onChange={set('email')} error={errors.email} required autoComplete="email" />
                    <Field label="Phone" name="phone" type="tel" value={data.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" inputMode="tel" hint="Optional. Only used if the courier needs to reach you." />
                  </fieldset>

                  <fieldset className="space-y-6">
                    <legend className="mb-6 font-display text-3xl text-ink">Delivery</legend>
                    <Field label="Full name" name="name" value={data.name} onChange={set('name')} error={errors.name} required autoComplete="name" />
                    <Field label="Address" name="line1" value={data.line1} onChange={set('line1')} error={errors.line1} required autoComplete="address-line1" />
                    <Field label="Flat, suite or building" name="line2" value={data.line2} onChange={set('line2')} autoComplete="address-line2" hint="Optional." />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="Town or city" name="city" value={data.city} onChange={set('city')} error={errors.city} required autoComplete="address-level2" />
                      <Field label="Postcode" name="postcode" value={data.postcode} onChange={set('postcode')} error={errors.postcode} required autoComplete="postal-code" />
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="mb-6 font-display text-3xl text-ink">Payment</legend>
                    <div className="rounded-2xl border border-dashed border-ink/50 bg-white/60 px-6 py-7">
                      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-chili">Example checkout</p>
                      <p className="mt-3 text-base font-medium leading-relaxed text-ink/80">
                        Card payments are connected when the shop goes live. Until then nothing is charged, and please do not type card details anywhere on this page.
                      </p>
                    </div>
                  </fieldset>

                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2 rounded-full border border-ink bg-chili px-10 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-cream shadow-sticker transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sticker-lg disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                      {sending ? (
                        <>
                          <Loader2 size={14} className="animate-spin" aria-hidden="true" /> Placing order
                        </>
                      ) : (
                        `Place example order · ${money(total)}`
                      )}
                    </button>
                  </MagneticButton>
                </form>
              </Reveal>

              <Reveal y={24} delay={0.1} amount={0.1}>
                <Summary lines={lines} subtotal={subtotal} delivery={delivery} total={total} />
              </Reveal>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
