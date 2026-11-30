// What search engines and link previews are told about each page. The home page's tags also sit in index.html, so a
// crawler that does not run scripts (most link previews) still gets them. Everything here is applied on each route change.

export const SITE_NAME = 'Smoky Bros BBQ'
export const SHARE_IMAGE = '/og-image-sb.png'
export const SHARE_IMAGE_ALT = 'The Smoky Bros BBQ SB monogram with a flame, above the words Made in Smoke'

const INDEX = 'index, follow, max-image-preview:large'
const NOINDEX = 'noindex, nofollow'

export const PAGES = {
  '/': {
    title: 'Smoky Bros BBQ | Made in Smoke, Premium BBQ Catering in Maidenhead',
    description:
      'Smoky Bros BBQ is premium BBQ catering and street food in Maidenhead, Berkshire. Smoked low and slow over live fire, ready to go for weddings, parties, corporate events and pop ups. Bookings open for 2027.',
    share: 'Smoky Bros BBQ | Made in Smoke',
    robots: INDEX,
  },
  '/services': {
    title: 'BBQ Catering Services in Berkshire | Smoky Bros BBQ',
    description:
      'Private catering for weddings, birthdays and garden parties, corporate events, and street food at pop ups. Smoked low and slow over live fire, brought to you from Maidenhead.',
    share: 'BBQ Catering Services | Smoky Bros BBQ',
    robots: INDEX,
  },
  '/book': {
    title: 'Book the Bros for Your Event | Smoky Bros BBQ',
    description:
      'Bookings are open for 2027. Tell us about your event and we will build the menu around your guests, your space and your appetite.',
    share: 'Book the Bros | Smoky Bros BBQ',
    robots: INDEX,
  },
  '/enquiry': {
    title: 'Enquiries and Partnerships | Smoky Bros BBQ',
    description: 'Ask about private catering, events and partnerships, or send us a DM on Instagram at @smokybrosuk. We come back to you fast.',
    share: 'Enquiries | Smoky Bros BBQ',
    robots: INDEX,
  },
  '/sauce': {
    title: 'Bros BBQ Sauce | Smoky Bros BBQ',
    description: 'Sweet, smoky or spicy, pick your heat then put it on everything. The Bros BBQ Sauce, an example shop page.',
    share: 'Bros BBQ Sauce | Smoky Bros BBQ',
    robots: NOINDEX,
  },
  '/checkout': { title: 'Checkout | Smoky Bros BBQ', description: 'Your basket at Smoky Bros BBQ.', share: 'Checkout | Smoky Bros BBQ', robots: NOINDEX },
  '/brand': {
    title: 'Brand Identity | Smoky Bros BBQ',
    description: 'The Smoky Bros BBQ identity, palette and range, prepared for private presentation.',
    share: 'Brand Identity | Smoky Bros BBQ',
    robots: NOINDEX,
  },
}

export const NOT_FOUND = {
  title: 'Page not found | Smoky Bros BBQ',
  description: 'That page is not on the menu. Head back to Smoky Bros BBQ.',
  share: 'Page not found | Smoky Bros BBQ',
  robots: NOINDEX,
}

const origin = () => (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '')

const upsert = (selector, create, value) => {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement(create.tag)
    Object.entries(create.attrs).forEach(([key, val]) => element.setAttribute(key, val))
    document.head.appendChild(element)
  }
  element.setAttribute(create.valueAttr, value)
}

const metaName = (name, value) => upsert(`meta[name="${name}"]`, { tag: 'meta', attrs: { name }, valueAttr: 'content' }, value)
const metaProp = (property, value) => upsert(`meta[property="${property}"]`, { tag: 'meta', attrs: { property }, valueAttr: 'content' }, value)

// Point every tag at the page that is on screen
export function applyMeta(pathname) {
  const page = PAGES[pathname] ?? NOT_FOUND
  const path = PAGES[pathname] ? pathname : '/'
  const url = `${origin()}${path === '/' ? '/' : path}`
  const image = `${origin()}${SHARE_IMAGE}`

  document.title = page.title
  metaName('description', page.description)
  metaName('robots', page.robots)
  upsert('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' }, valueAttr: 'href' }, url)

  metaProp('og:title', page.share)
  metaProp('og:description', page.description)
  metaProp('og:url', url)
  metaProp('og:image', image)
  metaProp('og:image:alt', SHARE_IMAGE_ALT)
  metaName('twitter:title', page.share)
  metaName('twitter:description', page.description)
  metaName('twitter:image', image)
  metaName('twitter:image:alt', SHARE_IMAGE_ALT)
}
