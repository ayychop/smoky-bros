import bottle from '../assets/sauce-bottle.webp'

// The real Bros BBQ Sauce bottle, cut out of the product photo so it sits on any background.
// Width and height are the file's own, so the page reserves the right space before it loads.
// `eager` is for when it is the first thing on the page (the product page), so it is never held back for lazy loading.
export default function SauceBottle({ className = 'h-full w-auto', eager = false }) {
  return <img src={bottle} width="380" height="790" alt="A bottle of Bros BBQ Sauce" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" draggable="false" className={`select-none ${className}`} />
}
