import { useEffect, useRef, useState } from 'react'

// A real 3D model, turning. The viewer is a few hundred kilobytes, so it is only fetched once a model is about to
// come on screen, and one copy is shared by every model on the page. Until the model is ready the `fallback`
// (a still of the same thing) is shown, then it fades out. The viewer itself stops drawing while it is off screen.
let viewer
const loadViewer = () => (viewer ??= import('@google/model-viewer'))

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Model3D({
  src,
  alt,
  fallback = null,
  className = '',
  spin = true,
  speed = '32deg',
  orbit = '0deg 80deg auto',
  fov = '24deg',
  exposure = 1.1,
  shadow = 0,
  drag = false,
  lockTilt = false,
  sway = 0,
}) {
  const wrap = useRef(null)
  const model = useRef(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)
  const [still] = useState(reduced)

  // Fetch the viewer when the model is about to be seen
  useEffect(() => {
    const element = wrap.current
    if (!element || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: '600px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // The 3D view only lives while it is near the screen. Scrolled well away it is removed, which frees its graphics
  // memory (phones drop pages and blank things out when it piles up), and the still takes over until it is near again.
  useEffect(() => {
    if (!near) return undefined
    let live = true
    loadViewer().then(() => live && setLoaded(true))
    return () => {
      live = false
    }
  }, [near])

  const showViewer = near && loaded

  // Hide the still once the model has loaded and drawn. When the viewer goes away the still comes straight back.
  useEffect(() => {
    const element = model.current
    if (!showViewer || !element) return undefined
    const onLoad = () => setReady(true)
    element.addEventListener('load', onLoad)
    if (element.loaded) onLoad()
    return () => {
      element.removeEventListener('load', onLoad)
      setReady(false)
    }
  }, [showViewer])

  // A slow sway side to side instead of a full turn: a flat, thin-edged shape reads best face on
  useEffect(() => {
    const element = model.current
    if (!sway || !showViewer || !element || still) return undefined
    let frame = 0
    const start = performance.now()
    const tick = (now) => {
      if (!document.hidden) element.cameraOrbit = `${(sway * Math.sin((now - start) / 1700)).toFixed(2)}deg 84deg auto`
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [sway, showViewer, still])

  const attributes = {
    src,
    alt,
    'camera-orbit': orbit,
    'field-of-view': fov,
    exposure,
    'shadow-intensity': shadow,
    'environment-image': 'neutral',
    'interaction-prompt': 'none',
    'disable-zoom': '',
    'disable-pan': '',
    'rotation-per-second': speed,
    'auto-rotate-delay': 0,
    ...(spin && !sway && !still ? { 'auto-rotate': '' } : {}),
    ...(sway ? { 'interpolation-decay': 60 } : {}),
    ...(drag ? { 'camera-controls': '' } : {}),
    // Spin freely around the bottle, but keep it upright
    ...(drag && lockTilt ? { 'min-camera-orbit': 'auto 70deg auto', 'max-camera-orbit': 'auto 98deg auto' } : {}),
  }

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <div className={`absolute inset-0 flex items-end justify-center transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} aria-hidden={ready}>
        {fallback}
      </div>
      {showViewer ? (
        <model-viewer
          ref={model}
          {...attributes}
          style={{ width: '100%', height: '100%', background: 'transparent', '--poster-color': 'transparent', pointerEvents: drag ? 'auto' : 'none', opacity: ready ? 1 : 0, transition: 'opacity 700ms' }}
        />
      ) : null}
    </div>
  )
}
