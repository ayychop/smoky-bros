import { Minus, Plus } from 'lucide-react'
import { MAX_PER_HEAT } from '../../data/shop'

const button =
  'flex h-10 w-10 items-center justify-center text-white transition-colors duration-200 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sun'

// A quantity control. Going below 1 is the parent's call (the basket removes the line, the product page stops at 1).
export default function Stepper({ value, onChange, min = 0, label }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center overflow-hidden rounded-full border border-white/25">
      <button type="button" className={button} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="One fewer">
        <Minus size={15} aria-hidden="true" strokeWidth={2.6} />
      </button>
      <span aria-live="polite" className="w-10 text-center text-sm font-bold tabular-nums text-white">
        {value}
      </span>
      <button type="button" className={button} onClick={() => onChange(value + 1)} disabled={value >= MAX_PER_HEAT} aria-label="One more">
        <Plus size={15} aria-hidden="true" strokeWidth={2.6} />
      </button>
    </div>
  )
}
