export const CATEGORIES = [
  { id: 'starters', label: 'Starters' },
  { id: 'pasta', label: 'Pasta' },
  { id: 'mains', label: 'Mains' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
]

export const menu = {
  starters: [
    {
      name: 'Burrata, roasted figs',
      description: 'Late-summer figs, warm honey, cracked pepper, grilled pane.',
      price: 18,
      tags: ['veg'],
      photo: 'antipasti',
    },
    {
      name: 'Crudo di branzino',
      description: 'Citrus, fennel pollen, green olive oil.',
      price: 21,
      tags: ['gf'],
      photo: 'branzino',
    },
    {
      name: 'Fritto misto',
      description: 'Calamari, prawn, lemon — salt still on the fingers.',
      price: 19,
      tags: [],
    },
    {
      name: 'Bone marrow crostini',
      description: 'Parsley salad, pickled shallot, country bread.',
      price: 16,
      tags: [],
      photo: 'bread',
    },
    {
      name: 'Charred octopus',
      description: 'Smoked paprika, chickpea, bitter greens.',
      price: 22,
      tags: ['gf'],
    },
    {
      name: 'Panzanella',
      description: 'Heirloom tomato, torn focaccia, basil, aged vinegar.',
      price: 15,
      tags: ['veg'],
    },
    {
      name: 'Beef carpaccio',
      description: 'Rucola, Parmigiano, caper, lemon.',
      price: 20,
      tags: ['gf'],
    },
    {
      name: 'Roasted beets, pistachio',
      description: 'Orange, wild fennel, pistachio oil.',
      price: 14,
      tags: ['vegan', 'gf'],
    },
  ],
  pasta: [
    {
      name: 'Cacio e pepe',
      description: 'Tonnarelli, pecorino, too much pepper — as it should be.',
      price: 24,
      tags: ['veg'],
      chef: true,
      photo: 'pasta',
    },
    {
      name: 'Tagliatelle al ragù',
      description: 'Sunday sauce, beef and pork, cooked since morning.',
      price: 28,
      tags: [],
      photo: 'spaghetti',
    },
    {
      name: 'Spaghetti alle vongole',
      description: 'Manila clams, garlic, white wine, parsley.',
      price: 29,
      tags: [],
    },
    {
      name: 'Rigatoni alla vodka',
      description: 'Tomato, cream, a little heat, pecorino.',
      price: 26,
      tags: ['veg'],
    },
    {
      name: 'Pappardelle, wild mushroom',
      description: 'Butter, thyme, Marsala, toasted hazelnut.',
      price: 27,
      tags: ['veg'],
    },
    {
      name: 'Tonnarelli cacio e tartufo',
      description: 'Black truffle when we have it. Ask.',
      price: 32,
      tags: ['veg'],
      chef: true,
    },
  ],
  mains: [
    {
      name: 'Branzino al forno',
      description: 'Whole fish, lemon, oregano, grilled lemon.',
      price: 38,
      tags: ['gf'],
      photo: 'branzino',
    },
    {
      name: 'Chicken al mattone',
      description: 'Brick-pressed, rosemary, pan juices.',
      price: 32,
      tags: [],
    },
    {
      name: 'Pork chop, mostarda',
      description: 'Heritage pork, charred radicchio, fruit mustard.',
      price: 36,
      tags: [],
    },
    {
      name: 'Bistecca alla Bella Vista',
      description: 'Dry-aged ribeye, for the table. Rosemary oil.',
      price: 44,
      tags: ['gf'],
      photo: 'steak',
    },
    {
      name: 'Eggplant parmigiana',
      description: 'Layered, baked, not heavy. Basil on top.',
      price: 28,
      tags: ['veg'],
    },
    {
      name: 'Lamb shoulder',
      description: 'Slow, polenta, gremolata.',
      price: 40,
      tags: ['gf'],
    },
  ],
  desserts: [
    {
      name: 'Tiramisu',
      description: 'We will not improve on this. Espresso, mascarpone, cocoa.',
      price: 14,
      tags: ['veg'],
      photo: 'tiramisu',
      chef: true,
    },
    {
      name: 'Panna cotta',
      description: 'Vanilla bean, roasted strawberry.',
      price: 13,
      tags: ['veg', 'gf'],
      photo: 'dessert',
    },
    {
      name: 'Affogato',
      description: 'Fior di latte, a shot of the house espresso.',
      price: 12,
      tags: ['veg', 'gf'],
    },
    {
      name: 'Olive oil cake',
      description: 'Citrus, sea salt, whipped cream.',
      price: 13,
      tags: ['veg'],
    },
    {
      name: 'Gelato, two scoops',
      description: 'Ask for what’s in the well. Usually pistachio.',
      price: 12,
      tags: ['veg', 'gf'],
    },
  ],
  drinks: {
    wine: [
      { name: 'Prosecco, Sommariva', description: 'Treviso. Bright, not sweet.', price: 14, tags: ['gf'] },
      { name: 'Vermentino, Sella & Mosca', description: 'Sardinia. Salt and stone fruit.', price: 16, tags: ['gf'] },
      { name: 'Etna Rosso, Graci', description: 'Nerello mascalese. Smoke, cherry.', price: 18, tags: ['gf'] },
      { name: 'Barolo, Giovanni Rosso', description: 'A glass for lingering.', price: 22, tags: ['gf'] },
    ],
    cocktails: [
      { name: 'Negroni', description: 'Gin, Campari, vermouth. Orange.', price: 17, tags: [], photo: 'negroni' },
      { name: 'Spritz', description: 'Aperol, prosecco, soda. The obvious one.', price: 16, tags: [] },
      { name: 'Paper Plane', description: 'Bourbon, Aperol, Amaro Nonino, lemon.', price: 18, tags: [] },
      { name: 'Amaro highball', description: 'Montenegro, soda, lemon peel.', price: 16, tags: [] },
    ],
    nonAlc: [
      { name: 'Chinotto', description: 'Bitter orange, from the bottle.', price: 6, tags: ['vegan', 'gf'] },
      { name: 'San Pellegrino', description: 'Still or sparkling.', price: 5, tags: ['vegan', 'gf'] },
      { name: 'House lemonade', description: 'Meyer lemon, rosemary.', price: 7, tags: ['vegan', 'gf'] },
      { name: 'Espresso', description: 'The house blend. Or a macchiato.', price: 5, tags: ['veg', 'gf'] },
    ],
  },
}

export const tonight = [
  { ...menu.pasta[0], photo: 'pasta' },
  { ...menu.mains[0], photo: 'branzino' },
  { ...menu.desserts[0], photo: 'tiramisu' },
]

export function formatPrice(n) {
  return `$${n}`
}
