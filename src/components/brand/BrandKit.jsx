import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { EASE_OUT_EXPO } from '../../easing'

// The real files from the brand kit, ready to take away. They live in public/brand-kit, so each link is a plain download.

const BASE = `${import.meta.env.BASE_URL}brand-kit/`

const KIT = [
  { name: 'The Main Logo', note: 'The badge', preview: 'main-logo.png', plate: 'dark', files: [['SVG', 'main-logo.svg'], ['PNG', 'main-logo.png']] },
  { name: 'The Second Logo', note: 'The flame bro', preview: 'second-logo-flame-bro.png', plate: 'light', files: [['SVG', 'second-logo-flame-bro.svg'], ['PNG', 'second-logo-flame-bro.png']] },
  { name: 'The Sticker', note: 'The flame bro with its outline', preview: 'second-logo-flame-bro-sticker.png', plate: 'light', files: [['SVG', 'second-logo-flame-bro-sticker.svg'], ['PNG', 'second-logo-flame-bro-sticker.png']] },
  { name: 'App icon and favicon', note: 'For the browser tab and the home screen', preview: 'icon-512.png', plate: 'dark', files: [['512', 'icon-512.png'], ['192', 'icon-192.png'], ['Apple', 'apple-touch-icon.png'], ['SVG', 'favicon-flame.svg'], ['ICO', 'favicon.ico']] },
  { name: 'Share image', note: 'What shows when the link is shared', preview: 'share-image.png', plate: 'contain', span: 'md:col-span-2', files: [['PNG', 'share-image.png']] },
  { name: 'The Palette', note: 'Every colour, with its values', preview: 'Brand-Palette.png', plate: 'contain', span: 'md:col-span-2 lg:col-span-3', files: [['PNG', 'Brand-Palette.png']] },
]

const PLATE = {
  dark: 'bg-[#0C0908] p-8',
  light: 'bg-[#EDEBE6] p-8',
  contain: 'bg-[#0C0908] p-4 md:h-80',
  cover: 'bg-[#0C0908]',
}

function Tile({ item, index }) {
  const { name, note, preview, plate, files, span = '' } = item
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay: (index % 3) * 0.1, ease: EASE_OUT_EXPO }}
      className={`flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] ${span}`}
    >
      <div className={`flex h-64 items-center justify-center ${PLATE[plate]}`}>
        <img src={`${BASE}${preview}`} alt={name} loading="lazy" decoding="async" className={plate === 'cover' ? 'h-full w-full object-cover' : 'h-full w-full object-contain'} draggable="false" />
      </div>
      <figcaption className="flex flex-1 flex-col p-6">
        <p className="font-display text-xl text-[#F5F5F5]">{name}</p>
        <p className="mt-1 text-sm text-white/50">{note}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {files.map(([label, file]) => (
            <li key={file}>
              <a
                href={`${BASE}${file}`}
                download
                aria-label={`Download ${name}, ${label}`}
                className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors duration-300 hover:border-[#FFB703] hover:text-[#FFB703] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB703]"
              >
                <Download aria-hidden="true" className="h-3.5 w-3.5" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </figcaption>
    </motion.figure>
  )
}

export default function BrandKit() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {KIT.map((item, index) => (
        <Tile key={item.name} item={item} index={index} />
      ))}
    </div>
  )
}
