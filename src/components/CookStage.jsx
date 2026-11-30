import { motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '../easing'
import DryIce from './DryIce'
import markModel from '../assets/brand/models/sb-mark.glb?url'
import MarkMini from './MarkMini'
import Model3D from './Model3D'
import { MileMarker } from './RoadSign'
import Smoke from './Smoke'

// The second page. Right after the hero it gives the brand one full screen to itself: the mark,
// the call to cook, and a road sign pointing the visitor on to everything below.
export default function CookStage() {
  return (
    <section aria-label="Let's cook" className="ember-glow relative isolate flex flex-col items-center justify-center overflow-hidden bg-ink px-6 pb-20 pt-32 text-center text-white">
      <Smoke tone="dark" plumes={4} embers={10} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
        <DryIce intensity={0.2} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
      >
        <Model3D
          src={markModel}
          alt="The Smoky Bros SB monogram, swaying in 3D"
          className="mx-auto h-44 w-44 sm:h-56 sm:w-56"
          fallback={<MarkMini title="Smoky Bros BBQ" className="h-full w-full" />}
          sway={24}
          orbit="0deg 84deg auto"
          fov="22deg"
          exposure={1}
        />
      </motion.div>

      <motion.h2
        className="relative mt-10 font-display text-[15vw] leading-[0.95] text-white md:text-[8rem]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, delay: 0.1, ease: EASE_OUT_EXPO }}
      >
        Let&apos;s cook
      </motion.h2>

      <motion.div
        className="mt-10"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT_EXPO }}
      >
        <MileMarker to="/book" place="Your event" note="Book the Bros" />
      </motion.div>
      <p className="font-marker balance-track mt-6 text-base text-sun">Based in Maidenhead, Berkshire, UK</p>
    </section>
  )
}
