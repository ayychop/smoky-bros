// The Smoky Bros BBQ range, as it is shown in the brand deck. Every number here is copied from the item's own
// spec book or factory spec in the Smoky Bros BBQ pack (the 2026-11-30 issue, drawn with the SB monogram), so the deck and
// the paperwork always agree.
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
  black: { name: 'Jet Black', hex: '#141414' },
  blackThread: { name: 'Tonal thread', hex: '#353535' },
  orange: { name: 'Burnt Orange', hex: '#C2581F' },
  white: { name: 'Front ink, white', hex: '#F6F1EA' },
  ember: { name: 'Front ink, orange', hex: '#DA4B0B' },
}

const UNIFORM_COMMON = { season: 'Spring Summer 27', decoration: 'Flat embroidery' }

const UNIFORM_ALL = [
  {
    id: 'staff-apron',
    name: 'Kitchen Apron',
    style: 'SMOAP386',
    colourway: 'Jet Black',
    swatches: [COLOUR.black, COLOUR.blackThread, COLOUR.white, COLOUR.ember],
    cloth: 'Heavy jersey, 300 GSM',
    composition: '100% combed cotton, compact spun',
    notes: ['A bib cut in one with the skirt, so the neck strap is a seam and not a loop sewn on after', 'Edge bound, hem topstitched, split patch pocket, 30 inch ties'],
    trims: ['Self binding', 'Woven neck label', 'Ties cut from the body cloth'],
    art: 'Front artwork 18.3 by 10.7 cm',
    views: { front: apparel('staff-apron', 'front'), detail: apparel('staff-apron', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'chef-jacket',
    name: 'Chef Coat',
    style: 'SMOCF922',
    colourway: 'Jet Black',
    swatches: [COLOUR.black, COLOUR.blackThread, COLOUR.white, COLOUR.ember],
    cloth: 'Cotton twill, 330 GSM',
    composition: '100% cotton twill',
    notes: ['Stand collar, seven knot buttons down a clean front', 'One chest welt, and the body runs long so it covers the apron'],
    trims: ['7 knot buttons', 'Woven neck label', 'Hem flag label'],
    art: 'Front artwork 15.5 by 9.1 cm',
    views: { front: apparel('chef-jacket', 'front'), back: apparel('chef-jacket', 'back'), detail: apparel('chef-jacket', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'uniform-polo',
    name: 'Knit Polo',
    style: 'SMOPL428',
    colourway: 'Jet Black with Burnt Orange',
    swatches: [COLOUR.black, { ...COLOUR.orange, role: 'Collar and placket' }, COLOUR.blackThread, COLOUR.ember],
    cloth: 'Heavy jersey, 300 GSM',
    composition: '100% combed cotton, compact spun',
    notes: ['Self knit collar with a three button placket, tipped placket facing', 'Short set in sleeve with a ribbed cuff band, side vents, tipped back neck tape'],
    trims: ['3 mother of pearl buttons, 18L', 'Knit collar', 'Woven neck label'],
    art: 'Front artwork 11.3 by 6.6 cm',
    views: { front: apparel('uniform-polo', 'front'), back: apparel('uniform-polo', 'back'), detail: apparel('uniform-polo', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'staff-tee',
    name: 'Oversized Tee',
    style: 'SMOTS880',
    colourway: 'Jet Black',
    swatches: [COLOUR.black, COLOUR.blackThread, COLOUR.white, COLOUR.ember],
    cloth: 'Heavy jersey, 300 GSM',
    composition: '100% combed cotton, compact spun',
    notes: ['Side seamed body, twin needle coverstitch at hem and sleeve openings', 'Neck rib bound with self fabric tape, shoulder seams taped for shape'],
    trims: ['Self fabric back neck tape', 'Woven neck label', 'Printed care label, left side seam'],
    art: 'Front artwork 24.5 by 14.3 cm',
    views: { front: apparel('staff-tee', 'front'), back: apparel('staff-tee', 'back'), detail: apparel('staff-tee', 'detail') },
    ...UNIFORM_COMMON,
  },
  {
    id: 'zip-hoodie',
    hold: true, // render is red and navy, the spec book says Jet Black
    name: 'Zip Hoodie',
    style: 'SMOZH618',
    colourway: 'Jet Black',
    swatches: [COLOUR.black, COLOUR.blackThread, COLOUR.white, COLOUR.ember],
    cloth: 'Loopback, 400 GSM',
    composition: '100% combed ring spun cotton',
    notes: ['Full length two way metal zip, #8 teeth, taped and topstitched', 'Split kangaroo pocket either side of the zip, double lined hood with drawcord'],
    trims: ['#8 metal two way zip, antique brass', 'Flat drawcord, 120 cm', 'Woven neck label'],
    art: 'Front artwork 11.8 by 6.9 cm',
    views: { front: apparel('zip-hoodie', 'front'), back: apparel('zip-hoodie', 'back'), detail: apparel('zip-hoodie', 'detail') },
    ...UNIFORM_COMMON,
  },
]

// Held back from the deck until its render is redone: the colours drawn do not match the spec book.
//   Zip Hoodie SMOZH618 (Jet Black, but drawn with a red hood and sleeves on a navy body). It is in the list above
//   with hold: true. Remove that flag and it returns to the deck.

export const UNIFORM = UNIFORM_ALL.filter((item) => !item.hold).map((item) => ({ ...item, thumb: apparel(item.id, 'front-thumb') }))

const WRAP_STOCK = ['Stock', 'White gloss BOPP, waterproof']

const bottle = (id, name, facts, notes, slug = id) => ({
  id,
  name,
  material: facts.material,
  facts: facts.rows,
  notes,
  image: packaging(slug),
  thumb: packaging(`${slug}-thumb`),
  model: model(slug),
})

export const SERVE = [
  bottle(
    'hot-sauce-bottle',
    'Hot Sauce Bottle',
    { material: 'Glass', rows: [['Volume', '148 ml'], ['Bottle', 'Thick glass, 5 oz woozy'], ['Label', 'Full wrap, 157.1 by 78.0 mm'], WRAP_STOCK] },
    ['The wrap sits on the straight wall, clear of the shoulder and the shaker cap', 'Survives a chiller, an ice bucket and a wet hand'],
  ),
  bottle(
    'flip-cap-sauce-bottle',
    'Flip Cap Sauce Bottle',
    { material: 'Glass', rows: [['Volume', '250 ml'], ['Bottle', 'Flint glass, 38 mm flip top finish'], ['Label', 'Full wrap, 175.9 by 86.0 mm'], WRAP_STOCK] },
    ['The wrap sits on the straight wall, clear of the shoulder and the hinged cap'],
  ),
  bottle(
    'glass-bbq-bottle',
    'Glass BBQ Bottle',
    { material: 'Glass', rows: [['Volume', '340 ml'], ['Bottle', 'Flint glass, 38 mm metal screw cap'], ['Label', 'Full wrap, 194.8 by 92.0 mm'], WRAP_STOCK] },
    ['The wrap sits on the straight wall, clear of the shoulder and the screw cap'],
  ),
  bottle(
    'cone-tip-squeeze-bottle',
    'Cone Tip Squeeze Bottle',
    { material: 'Clear PET', rows: [['Volume', '480 ml'], ['Bottle', 'Clear PET, 38 mm cone tip closure'], ['Label', 'Full wrap, 238.8 by 120.0 mm'], WRAP_STOCK] },
    ['The wrap sits on the straight wall between the base and the shoulder'],
  ),
  bottle('squeeze-bottle', 'Squeeze Bottle', { material: 'Natural', rows: [['Container', 'Squeeze bottle']] }, ['A black body with fine ember bands at the shoulder and the foot']),
  bottle('sauce-pot', 'Sauce Pot', { material: 'Natural', rows: [['Container', 'Dip pot']] }, ['A dark wall with an ember rim and foot, carrying the SB and the name']),
  bottle('deli-tub', 'Deli Tub', { material: 'Natural', rows: [['Container', 'Deli tub']] }, ['A black tub with an ember rim, carrying the SB and the name']),
  bottle('hot-cup', 'Hot Cup', { material: 'Matte cardboard', rows: [['Container', 'Hot coffee cup']] }, ['A matte black wall carrying the SB and the name']),
  bottle('cold-cup', 'Cold Cup', { material: 'Natural', rows: [['Container', 'Cold soda cup']] }, ['Clear dome lid and straw, on a black wall carrying the SB and the name']),
  bottle('paper-bag', 'Takeaway Paper Bag', { material: 'Natural', rows: [['Container', 'Takeaway paper bag']] }, ['Natural kraft, so the SB and the name do all the talking']),
  bottle(
    'shipping-box',
    'Custom Shipping Box',
    { material: 'Matte cardboard', rows: [['Size', '390 by 340 by 520 mm'], ['Build', 'Corrugated']] },
    ['A matte black outer that opens to a clean white inside, so the box is part of the gift'],
  ),
  bottle(
    'gift-box',
    'Gift Box',
    { material: 'Matte cardboard', rows: [['Size', '220 by 115 by 220 mm'], ['Build', 'Rigid lidded box']] },
    ['A matte black lid with a fine ember keyline, the SB and the name, closed with an orange tab'],
  ),
]

// What every piece of packaging shares (the same on every factory spec)
export const PRINT_COLOURS = [
  { name: 'Ground', hex: '#1B0802', cmyk: 'C0 M70 Y93 K89' },
  { name: 'Ink', hex: '#FCFCFC', cmyk: 'C0 M0 Y0 K1' },
  { name: 'Accent', hex: '#DF400F', cmyk: 'C0 M71 Y93 K13' },
  { name: 'Second accent', hex: '#EC9074', cmyk: 'C0 M39 Y51 K7' },
]

// The cloth colours, as named in the spec books
export const CLOTH_COLOURS = [
  { name: 'Jet Black', hex: '#141414', cmyk: 'C0 M0 Y0 K92', pms: 'PMS Neutral Black C' },
  { name: 'Burnt Orange', hex: '#C2581F', cmyk: 'C0 M55 Y84 K24', pms: 'PMS 7580 C' },
  { name: 'Embroidery orange', hex: '#DA4B0B', cmyk: 'C0 M66 Y95 K15', pms: 'PMS 165 C' },
]
