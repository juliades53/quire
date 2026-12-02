import type { Purpose } from './types'

export const purposeInfo: Record<Purpose, { label: string; short: string; summary: string; gets: string[] }> = {
  list: {
    label: 'Grow my list',
    short: 'Free guide for emails',
    summary: 'A PDF and a reading link that collects emails',
    gets: ['A PDF to send or attach', 'A reading link that asks for an email first', 'A last page that points readers to you'],
  },
  sell: {
    label: 'Sell it',
    short: 'Paid guide or Kindle book',
    summary: 'EPUB for Kindle and Apple Books, PDF and a store kit',
    gets: ['EPUB for Kindle and Apple Books, plus PDF', 'A store kit: description, cover image, mockup', 'A note on what Amazon asks about AI'],
  },
  self: {
    label: 'Just for me',
    short: 'For family and friends',
    summary: 'A PDF to print and a private link',
    gets: ['A PDF ready to print', 'A private link for family and friends'],
  },
}

export function bookSize(chapters: number) {
  const pages = Math.round(chapters * 1.5 + 3)
  return { pages, minutes: Math.max(5, Math.round(chapters * 1.3)) }
}
