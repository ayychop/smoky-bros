import bottle from '../assets/sauce-bottle.png'

// The real Bros BBQ Sauce bottle, cut out of the product photo so it sits on any background.
// Width and height are the file's own, so the page reserves the right space before it loads.
export default function SauceBottle({ className = 'h-full w-auto' }) {
  return <img src={bottle} width="380" height="790" alt="A bottle of Bros BBQ Sauce" loading="lazy" decoding="async" draggable="false" className={`select-none ${className}`} />
}
