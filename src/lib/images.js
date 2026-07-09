// Licensed, free-to-use imagery (Unsplash). A real deployment swaps in
// the company's own project photos. Unsplash serves auto-format (AVIF/WebP)
// and on-the-fly resizing, so we request per-device sizes via srcset.

export const PHOTOS = {
  heroRoofer: '1632759145351-1d592919f522',
  craftDetail: '1607400201515-c2c41c07d307',
  homeDeck: '1593604340846-4fbe9763a8f3',
  homeSunset: '1558036117-15d82a90b9b1',
  worker: '1581578731548-c64695cc6952',
  modernHome: '1600585154340-be6161a56a0c',
  houseAerial: '1416339306562-f3d12fefd36f',
}

// "Our work" gallery — two rows scrolling in opposite directions.
// All IDs validated to resolve on Unsplash. A real deployment swaps these
// for the company's own project photos.
export const GALLERY_TOP = [
  '1632759145351-1d592919f522', // crew on a residential roof
  '1570129477492-45c003edd2be', // classic white porch home
  '1600585154340-be6161a56a0c', // modern dark-clad home
  '1605276374104-dee2a0ed3cd6', // brick suburban home
  '1523217582562-09d0def993a6', // white modern architecture
  '1593604340846-4fbe9763a8f3', // home framed by greenery
]

export const GALLERY_BOTTOM = [
  '1564013799919-ab600027ffc6', // large modern home
  '1568605114967-8130f3a36994', // pitched-roof home at dusk
  '1558036117-15d82a90b9b1', // home at golden hour
  '1449844908441-8829872d2607', // brick home among trees
  '1512917774080-9991f1c4c750', // contemporary home & garage
  '1607400201515-c2c41c07d307', // close-up weatherproofing detail
]

const Q = 58 // visually lossless at these sizes, far smaller bytes

export const uns = (id, w, q = Q) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const srcSet = (id, widths, q = Q) =>
  widths.map((w) => `${uns(id, w, q)} ${w}w`).join(', ')
