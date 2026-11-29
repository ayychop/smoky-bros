import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { DELIVERY, HEATS, MAX_PER_HEAT, PRODUCT } from '../../data/shop'
import { CartContext } from '../../lib/cartContext'

// The basket. It lives in this browser (localStorage), so it survives a refresh.
// EXAMPLE SHOP: when real payments are wired up, this is where the basket would be handed to the checkout.

const KEY = 'smokybros-basket'
const clamp = (qty) => Math.max(0, Math.min(MAX_PER_HEAT, qty))

function load() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY))
    if (!Array.isArray(saved)) return []
    return saved.filter((line) => HEATS.some((heat) => heat.id === line.heat) && Number.isInteger(line.qty) && line.qty > 0).map((line) => ({ heat: line.heat, qty: clamp(line.qty) }))
  } catch {
    return []
  }
}

function reducer(lines, action) {
  switch (action.type) {
    case 'add':
      return lines.some((line) => line.heat === action.heat)
        ? lines.map((line) => (line.heat === action.heat ? { ...line, qty: clamp(line.qty + action.qty) } : line))
        : [...lines, { heat: action.heat, qty: clamp(action.qty) }]
    case 'set':
      return lines.map((line) => (line.heat === action.heat ? { ...line, qty: clamp(action.qty) } : line)).filter((line) => line.qty > 0)
    case 'remove':
      return lines.filter((line) => line.heat !== action.heat)
    case 'clear':
      return []
    default:
      return lines
  }
}

export default function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, load)
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      // Private browsing can refuse storage. The basket still works for this visit.
    }
  }, [lines])

  const add = useCallback((heat, qty = 1) => dispatch({ type: 'add', heat, qty }), [])
  const setQty = useCallback((heat, qty) => dispatch({ type: 'set', heat, qty }), [])
  const remove = useCallback((heat) => dispatch({ type: 'remove', heat }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])
  const open = useCallback(() => setOpen(true), [])
  const close = useCallback(() => setOpen(false), [])

  const value = useMemo(() => {
    const priced = lines.map((line) => ({
      ...line,
      heat: HEATS.find((heat) => heat.id === line.heat),
      heatId: line.heat,
      unit: PRODUCT.price,
      total: PRODUCT.price * line.qty,
    }))
    const count = priced.reduce((sum, line) => sum + line.qty, 0)
    const subtotal = priced.reduce((sum, line) => sum + line.total, 0)
    const delivery = subtotal === 0 || subtotal >= DELIVERY.freeOver ? 0 : DELIVERY.flat
    return { lines: priced, count, subtotal, delivery, total: subtotal + delivery, isOpen, open, close, add, setQty, remove, clear }
  }, [lines, isOpen, open, close, add, setQty, remove, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
