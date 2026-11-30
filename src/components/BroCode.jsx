import { motion } from 'framer-motion'
import { BRO_CODE } from '../data/site'
import { EASE_OUT_EXPO } from '../easing'
import { ExitSign } from './RoadSign'
import Smoke from './Smoke'

// House rules, said the way a good host would say them. Four quiet columns: a hairline, a number, a line to remember.
export default function BroCode() {
  return (
    <section aria-labelledby="smoky-code" className="relative isolate overflow-hidden bg-ink px-6 pb-20 pt-24 text-white md:pb-28 md:pt-32">
      <Smoke tone="dark" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: EASE_OUT_EXPO }}
        >
          <ExitSign exit="05" className="text-white">
            House rules
          </ExitSign>
          <h2 id="smoky-code" className="mt-4 font-display text-[2.15rem] leading-[1.02] text-white min-[380px]:text-[2.6rem] min-[400px]:text-5xl md:text-7xl">
            The Smoky Code
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/60 md:text-lg">Four simple rules we cook by, and every guest is welcome to follow</p>
        </motion.div>

        <ol className="mt-16 grid list-none gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {BRO_CODE.map((rule, index) => (
            <motion.li
              key={rule.title}
              className="border-t border-white/15 pt-7"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: index * 0.1, ease: EASE_OUT_EXPO }}
            >
              <span className="font-display text-4xl italic text-sun">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 font-display text-2xl leading-snug text-white">{rule.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{rule.copy}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
