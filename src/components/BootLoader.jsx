import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { BOOT_PLAYS, BOOT_WIPE_AT, BOOT_WIPE_FOR, finishBoot, useBootDone } from '../boot'
import { EASE_IN_OUT_EXPO, EASE_OUT_EXPO } from '../easing'
import { Lockup } from './MarkMini'
import Smoke from './Smoke'

// Once per session: a warm light swells, the mark rises, the name arrives
// and a clip wipe lifts to reveal the site.
export default function BootLoader() {
  const done = useBootDone()

  useEffect(() => {
    if (!BOOT_PLAYS) return undefined

    // The page is locked while the intro plays and must unlock the moment it ends, or touch scrolling stays dead
    const finish = () => {
      finishBoot()
      document.body.style.overflow = ''
    }
    const timer = window.setTimeout(finish, BOOT_WIPE_AT * 1000)
    const skip = () => finish()
    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)
    document.body.style.overflow = 'hidden'

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="boot"
          role="status"
          aria-label="Loading Smoky Bros BBQ"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-ink"
          style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: BOOT_WIPE_FOR, ease: EASE_IN_OUT_EXPO }}
        >
          {/* Firelight swelling out from the centre, with smoke drifting up through it */}
          <motion.div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[120vmax] w-[120vmax] will-change-transform"
            style={{ x: '-50%', y: '-50%', background: 'radial-gradient(closest-side, rgba(200,54,10,0.4), rgba(200,54,10,0.14) 45%, transparent 70%)' }}
            initial={{ scale: 0.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, delay: 0.1, ease: EASE_OUT_EXPO }}
          />
          <Smoke tone="dark" plumes={4} wisps={4} />

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: EASE_OUT_EXPO, delay: 0.3 }}
            >
              <Lockup className="h-56 w-auto sm:h-72" />
            </motion.div>

          </div>

          <p className="absolute bottom-8 font-marker text-xs text-white/35">Tap to skip</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
