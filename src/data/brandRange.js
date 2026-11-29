// The Smoky Bros BBQ range, as it is shown in the brand deck. Every number here is copied from the item's own
// spec book or factory spec in the Smoky Bros Pack, so the deck and the paperwork always agree.
//
// Stage images are the native 4K renders from the pack (3840 by 4800 apparel, 2300 square packaging). Each item also has a
// small thumb for the picker row and as an instant preview while the 4K image arrives. Packaging also has a 3D model (GLB).

const apparelImages = import.meta.glob('../assets/brand/apparel/*.jpg', { eager: true, query: '?url', import: 'default' })
const packagingImages = import.meta.glob('../assets/brand/packaging/*.jpg', { eager: true, query: '?url', import: 'default' })
const models = import.meta.glob('../assets/brand/models/*.glb', { eager: true, query: '?url', import: 'default' })

const apparel = (slug, view) => apparelImages[`../assets/brand/apparel/${slug}-${view}.jpg`]
const packaging = (slug) => packagingImages[`../assets/brand/packaging/${slug}.jpg`]
const model = (slug) => models[`../assets/brand/models/${slug}.glb`]

// Colours, as named in the spec books
const COLOUR = {
  red: { name: 'Varsity Red', hex: '#9C1C24' },
  redThread: { name: 'Tonal thread', hex: '#AA3C43' },
  black: { name: 'Jet Black', hex: '#141414' },
  blackThread: { name: 'Tonal thread', hex: '#353535' },
  orange: { name: 'Burnt Orange', hex: '#C2581F' },
  white: { name: 'Back ink, white', hex: '#F4F1EA' },
}

const UNIFORM_COMMON = { season: 'Spring Summer 27', decoration: 'Flat embroidery' }

const UNIFORM_ALL = [
  {
    id: 'kitchen-apron',
    name: 'Kitchen Apron',
    style: 'SMOAP979',
    colourway: 'Varsity Red',
    swatches: [COLOUR.red, COLOUR.redThread],
    cloth: 'Heavy jersey, 300 GSM',
    composition: '100% combed cotton, compact spun',
    notes: ['A bib cut in one with the skirt, so the neck strap is a seam and not a loop sewn on after', 'Edge bound, hem topstitched, split patch pocket, 30 inch ties'],
    trims: ['Self binding', 'Woven neck label', 'Ties cut from the body cloth'],
    art: 'Front artwork 18.3 by 18.2 cm',
    views: { front: apparel('kitchen-apron', 'front'), detail: apparel('kitchen-apron', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'chef-coat',
    name: 'Chef Coat',
    style: 'SMOCF447',
    colourway: 'Varsity Red',
    swatches: [COLOUR.red, COLOUR.redThread],
    cloth: 'Cotton twill, 330 GSM',
    composition: '100% cotton twill',
    notes: ['Stand collar, seven knot buttons down a clean front', 'One chest welt, and the body runs long so it covers the apron'],
    trims: ['7 knot buttons', 'Woven neck label', 'Hem flag label'],
    views: { front: apparel('chef-coat', 'front'), back: apparel('chef-coat', 'back'), detail: apparel('chef-coat', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'knit-polo-black',
    name: 'Knit Polo',
    style: 'SMOPL428',
    colourway: 'Jet Black with Burnt Orange',
    swatches: [COLOUR.black, { ...COLOUR.orange, role: 'Collar and placket' }, COLOUR.blackThread],
    cloth: 'Heavy jersey, 300 GSM',
    composition: '100% combed cotton, compact spun',
    notes: ['Self knit collar with a three button placket, tipped placket facing', 'Short set in sleeve with a ribbed cuff band, side vents, tipped back neck tape'],
    trims: ['3 mother of pearl buttons, 18L', 'Woven neck label'],
    views: { front: apparel('knit-polo-black', 'front'), back: apparel('knit-polo-black', 'back'), detail: apparel('knit-polo-black', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'knit-polo-red',
    name: 'Knit Polo',
    style: 'SMOPL837',
    colourway: 'Varsity Red with Burnt Orange',
    swatches: [COLOUR.red, { ...COLOUR.orange, role: 'Collar and placket' }, COLOUR.redThread],
    cloth: 'Heavy jersey, 300 GSM',
    composition: '100% combed cotton, compact spun',
    notes: ['Self knit collar with a three button placket, tipped placket facing', 'Short set in sleeve with a ribbed cuff band, side vents, tipped back neck tape'],
    trims: ['3 mother of pearl buttons, 18L', 'Woven neck label'],
    views: { front: apparel('knit-polo-red', 'front'), back: apparel('knit-polo-red', 'back'), detail: apparel('knit-polo-red', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'oversized-tee-black',
    name: 'Oversized Tee',
    style: 'SMOTS880',
    colourway: 'Jet Black',
    swatches: [COLOUR.black, COLOUR.blackThread],
    cloth: 'Heavy jersey, 300 GSM',
    composition: '100% combed cotton, compact spun',
    notes: ['Side seamed body, twin needle coverstitch at hem and sleeve openings', 'Neck rib bound with self fabric tape, shoulder seams taped for shape'],
    trims: ['Self fabric back neck tape', 'Woven neck label', 'Printed care label, left side seam'],
    views: { front: apparel('oversized-tee-black', 'front'), back: apparel('oversized-tee-black', 'back'), detail: apparel('oversized-tee-black', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'oversized-tee-red',
    name: 'Oversized Tee',
    style: 'SMOTS757',
    colourway: 'Varsity Red',
    swatches: [COLOUR.red, COLOUR.redThread, COLOUR.white],
    cloth: 'Heavy jersey, 300 GSM',
    composition: '100% combed cotton, compact spun',
    notes: ['Side seamed body, twin needle coverstitch at hem and sleeve openings', 'Neck rib bound with self fabric tape, shoulder seams taped for shape'],
    trims: ['Self fabric back neck tape', 'Woven neck label', 'Printed care label, left side seam'],
    views: { front: apparel('oversized-tee-red', 'front'), back: apparel('oversized-tee-red', 'back'), detail: apparel('oversized-tee-red', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'zip-hoodie',
    hold: true, // render is red and navy, the spec book says Jet Black
    name: 'Zip Hoodie',
    style: 'SMOZH618',
    colourway: 'Jet Black',
    swatches: [COLOUR.black, COLOUR.blackThread],
    cloth: 'Loopback, 400 GSM',
    composition: '100% combed ring spun cotton',
    notes: ['Full length two way metal zip, #8 teeth, taped and topstitched', 'Split kangaroo pocket either side of the zip, double lined hood with drawcord'],
    trims: ['#8 metal two way zip, antique brass', 'Flat drawcord, 120 cm', 'Woven neck label'],
    views: { front: apparel('zip-hoodie', 'front'), back: apparel('zip-hoodie', 'back'), detail: apparel('zip-hoodie', 'detail') },
    ...UNIFORM_COMMON,
  },
]

// Held back from the deck until their renders are redone: the colours drawn do not match the spec book.
//   Zip Hoodie SMOZH618 (Jet Black, but drawn with a red hood and sleeves on a navy body). It is in the list above
//   with hold: true. Remove that flag and it returns to the deck.
//   Service Shirt SMOSV216 (Optic White, but drawn with a dark grey body)
//   Oxford Shirt SMOOX817 (Jet Black with Burnt Orange collar, cuffs and placket, but drawn all black)
// Their images are already in src/assets/brand/apparel (service-shirt-*, oxford-shirt-*).

export const UNIFORM = UNIFORM_ALL.filter((item) => !item.hold).map((item) => ({ ...item, thumb: apparel(item.id, 'front-thumb') }))

export const SERVE = [
  {
    id: 'hot-sauce-bottle',
    name: 'Hot Sauce Bottle',
    material: 'Glass',
    facts: [
      ['Volume', '148 ml'],
      ['Bottle', 'Thick glass, 5 oz woozy'],
      ['Label', 'Full wrap, 157.1 by 78.0 mm'],
      ['Stock', 'White gloss BOPP, waterproof'],
    ],
    notes: ['The wrap sits on the straight wall, clear of the shoulder and the cap', 'Survives a chiller, an ice bucket and a wet hand'],
    image: packaging('sauce-bottle'),
    thumb: packaging('sauce-bottle-thumb'),
    model: model('sauce-bottle'),
  },
  {
    id: 'squeeze-bottle',
    name: 'Squeeze Bottle',
    material: 'Natural',
    facts: [['Container', 'Squeeze bottle']],
    notes: ['A black body with ember bands and an orange nozzle'],
    image: packaging('squeeze-bottle'),
    thumb: packaging('squeeze-bottle-thumb'),
    model: model('squeeze-bottle'),
  },
  {
    id: 'hot-cup',
    name: 'Hot Cup',
    material: 'Matte cardboard',
    facts: [['Container', 'Hot coffee cup']],
    notes: ['A matte black wall carrying the badge'],
    image: packaging('hot-cup'),
    thumb: packaging('hot-cup-thumb'),
    model: model('hot-cup'),
  },
  {
    id: 'cold-cup',
    name: 'Cold Cup',
    material: 'Natural',
    facts: [['Container', 'Cold soda cup']],
    notes: ['Clear dome lid and straw, an ember band at the rim and the foot'],
    image: packaging('cold-cup'),
    thumb: packaging('cold-cup-thumb'),
    model: model('cold-cup'),
  },
  {
    id: 'gift-box',
    name: 'Gift Box',
    material: 'Matte cardboard',
    facts: [
      ['Size', '220 by 115 by 220 mm'],
      ['Build', 'Rigid lidded box'],
    ],
    notes: ['A matte lid with a fine ember keyline and the badge, closed with an orange tab'],
    image: packaging('gift-box'),
    thumb: packaging('gift-box-thumb'),
    model: model('gift-box'),
  },
  {
    id: 'paper-bag',
    name: 'Takeaway Paper Bag',
    material: 'Natural',
    facts: [['Handles', 'Twisted paper']],
    notes: ['Natural kraft, so the badge and the name do all the talking'],
    image: packaging('paper-bag'),
    thumb: packaging('paper-bag-thumb'),
    model: model('paper-bag'),
  },
  {
    id: 'shipping-box',
    name: 'Custom Shipping Box',
    material: 'Matte cardboard',
    facts: [
      ['Size', '390 by 340 by 520 mm'],
      ['Build', 'Corrugated'],
    ],
    notes: ['Opens to the Smoke Veil pattern, so the box is part of the gift'],
    image: packaging('shipping-box'),
    thumb: packaging('shipping-box-thumb'),
    model: model('shipping-box'),
  },
]

// What every piece of packaging shares (the same on all seven factory specs)
export const PRINT_COLOURS = [
  { name: 'Ground', hex: '#1B0802', cmyk: 'C0 M70 Y93 K89' },
  { name: 'Ink', hex: '#FCFCFC', cmyk: 'C0 M0 Y0 K1' },
  { name: 'Accent', hex: '#DF400F', cmyk: 'C0 M71 Y93 K13' },
  { name: 'Second accent', hex: '#EC9074', cmyk: 'C0 M39 Y51 K7' },
]

// The cloth colours, as named in the spec books
export const CLOTH_COLOURS = [
  { name: 'Varsity Red', hex: '#9C1C24', cmyk: 'C0 M82 Y77 K39', pms: 'PMS 201 C' },
  { name: 'Jet Black', hex: '#141414', cmyk: 'C0 M0 Y0 K92', pms: 'PMS Neutral Black C' },
  { name: 'Burnt Orange', hex: '#C2581F', cmyk: 'C0 M55 Y84 K24', pms: 'PMS 7580 C' },
]
