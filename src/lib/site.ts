/**
 * Contact data used by the layout until the "Definicoes" global exists (Fase 2).
 * Source: answers from the owner (2026-12-21). Nothing here is invented.
 */
export const site = {
  name: 'Táxi Araújo',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://taxiaraujo.com').replace(/\/$/, ''),
  phoneE164: '+351926045402',
  whatsappNumber: '351926045402',
  email: 'booking@taxiaraujo.com',
  // Owner's decision: the street is never published (it is a private home).
  // The site only says "Viana do Castelo, Portugal" and links to the city on the map.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Viana+do+Castelo',
  facebook: 'https://www.facebook.com/vianataxiaraujo',
  instagram: 'https://www.instagram.com/viana_taxi_araujo/',
  legalName: 'JOSÉ ALEXANDRE PEREIRA DE OLIVEIRA ARAÚJO, LDA',
  licenseNumber: '115874',
  nif: '515308668',
} as const

export const telHref = `tel:${site.phoneE164}`
export const whatsappHref = `https://wa.me/${site.whatsappNumber}`
export const mailtoHref = `mailto:${site.email}`

/** WhatsApp link with a message already written (the visitor can still change it). */
export const whatsappWithText = (text?: string | null) =>
  text ? `${whatsappHref}?text=${encodeURIComponent(text)}` : whatsappHref
