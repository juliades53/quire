import type { CoverTheme } from '../components/Cover'

export const themes: Record<'morning' | 'pricing' | 'kitchen', CoverTheme & { name: string }> = {
  morning: {
    name: 'Morning light',
    motif: 'sun',
    bg: '#2f3b2c',
    onBg: '#f1e7d3',
    accent: '#d9a441',
    soft: '#e8dcc2',
    paper: '#f4ecdd',
    ink: '#1f2a1d',
  },
  pricing: {
    name: 'Studio red',
    motif: 'steps',
    bg: '#e0533a',
    onBg: '#1b1b1b',
    accent: '#fff3e8',
    soft: '#f6c7b6',
    paper: '#f5efe6',
    ink: '#1b1b1b',
  },
  kitchen: {
    name: 'Willow china',
    motif: 'table',
    bg: '#2e4a6b',
    onBg: '#faf6ee',
    accent: '#c8553d',
    soft: '#dce6ee',
    paper: '#faf6ee',
    ink: '#1d2b3c',
  },
}

export const sampleBooks = [
  { id: 'morning', title: 'The 10-Minute Morning', subtitle: 'A calmer start for busy people', author: 'Maya Lin', theme: themes.morning },
  { id: 'pricing', title: 'Price Like a Pro', subtitle: "A freelancer's guide to setting rates", author: 'Sam Okafor', theme: themes.pricing },
  { id: 'kitchen', title: "Sunday at Nana's", subtitle: 'Our family recipes', author: 'The Novak family', theme: themes.kitchen },
]
