/**
 * Clients shown in the "Trusted by" section, all displayed equally in this
 * order on white tiles. Logos are the light-background versions each client
 * publishes on their own website, and are deliberately not linked.
 */
interface ImageLogoClient {
  kind: 'image'
  name: string
  logoSrc: string
  logoWidth: number
  logoHeight: number
}

/** For clients whose website shows their name as a text logo rather than an image. */
interface WordmarkClient {
  kind: 'wordmark'
  name: string
  wordmark: string
  tagline?: string
}

export type Client = ImageLogoClient | WordmarkClient

export const clients: Client[] = [
  {
    kind: 'image',
    name: 'Codentures',
    logoSrc: '/images/clients/codentures.svg',
    logoWidth: 166,
    logoHeight: 103,
  },
  {
    kind: 'image',
    name: 'Mohini Artistry',
    logoSrc: '/images/clients/mohini-artistry.webp',
    logoWidth: 480,
    logoHeight: 353,
  },
  {
    kind: 'image',
    name: 'GuruPriya Tours',
    logoSrc: '/images/clients/gurupriya-tours.webp',
    logoWidth: 430,
    logoHeight: 425,
  },
  {
    kind: 'image',
    name: 'Madhva Interiors',
    logoSrc: '/images/clients/madhva-interiors-light.webp',
    logoWidth: 439,
    logoHeight: 480,
  },
  {
    kind: 'wordmark',
    name: 'National Theatre Exchange',
    wordmark: 'National Theatre Exchange',
    tagline: 'All-India Stage Network',
  },
  {
    kind: 'wordmark',
    name: 'OT-Sense',
    wordmark: 'ot-sense.com',
  },
]
