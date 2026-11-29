// The sauce, as the shop sells it.
//
// EXAMPLE: every word, price and number below is a placeholder, so the shop can be shown and tested before the real
// product details exist. When the shop goes live, replace this file with the real details (or load it from the store).

export const PRODUCT = {
  id: 'bros-bbq-sauce',
  name: 'Bros BBQ Sauce',
  tagline: 'Sweet, smoky or spicy. Pick your heat, then put it on everything',
  price: 7.5,
  size: '148 ml',
  intro: [
    'Our signature sauce, built over the same fire as everything else we cook. Sweet up front, smoky all the way through, and a heat you choose.',
    'Brush it on the ribs, stir it into the beans, or keep it on the table and let everyone help themselves.',
  ],
  details: [
    ['Size', '148 ml'],
    ['Bottle', 'Thick glass, 5 oz woozy'],
    ['Cap', 'Shaker cap'],
    ['Label', 'Full wrap, waterproof'],
  ],
  ingredients: 'Example ingredients. The full list, with allergens in bold, goes here once the recipe is final.',
  delivery: 'Example delivery: £3.95 flat rate, free on orders over £30. Dispatch times and carriers to be confirmed.',
}

export const HEATS = [
  { id: 'mild', label: 'Mild', flames: 1, note: 'Sweet and smoky. Safe for the whole table' },
  { id: 'medium', label: 'Medium', flames: 2, note: 'A slow, warm kick that builds' },
  { id: 'hot', label: 'Hot', flames: 3, note: 'Properly hot. Keep a drink close' },
]

export const DELIVERY = { flat: 3.95, freeOver: 30 }
export const MAX_PER_HEAT = 12

export const money = (amount) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(amount)
