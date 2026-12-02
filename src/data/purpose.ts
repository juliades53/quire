import type { Purpose } from './types'

export const purposeInfo: Record<Purpose, { label: string; short: string; gets: string[] }> = {
  list: {
    label: 'Grow my list',
    short: 'A free guide people get for their email.',
    gets: ['A PDF to send or attach', 'A reading link that asks for an email first', 'A last page that points readers to you'],
  },
  sell: {
    label: 'Sell it',
    short: 'A paid guide for Gumroad, Kindle or Apple Books.',
    gets: ['EPUB for Kindle and Apple Books, plus PDF', 'A store kit: description, cover image, mockup', 'A note on what Amazon asks about AI'],
  },
  self: {
    label: 'Just for me',
    short: 'For family, friends or yourself.',
    gets: ['A PDF ready to print', 'A private link for family and friends'],
  },
}

export function bookSize(chapters: number) {
  const pages = Math.round(chapters * 1.5 + 3)
  return { pages, minutes: Math.max(5, Math.round(chapters * 1.3)) }
}
