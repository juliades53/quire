import type { CoverDirection, CoverTheme } from '../components/Cover'

export type BookId = 'morning' | 'pricing' | 'kitchen'
export type Purpose = 'list' | 'sell' | 'self'
export type RewriteIntent = 'shorter' | 'simpler' | 'example' | 'personal'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'tip'; title: string; text: string }

export type Section = {
  id: string
  heading?: string
  blocks: Block[]
  rewrites?: Partial<Record<RewriteIntent, Block[]>>
}

export type ChapterDef = {
  id: string
  title: string
  summary: string
  sections?: Section[]
}

export type SampleBook = {
  id: BookId
  theme: CoverTheme & { name: string }
  keywords: string[]
  titleIdeas: { title: string; subtitle: string }[]
  audienceIdeas: string[]
  defaultPurpose: Purpose
  defaultTones: string[]
  sampleAuthor: string
  outline: ChapterDef[]
  extraChapters: ChapterDef[]
  closing: { list: string; sell: string; self: string }
  storeBlurb: string
}

export type OutlineItem = { id: string; title: string; summary: string; custom?: boolean }

export type Draft = {
  idea: string
  topic: string
  audience: string
  purpose: Purpose
  tones: string[]
  angle: string
  bookId: BookId
  demoMatch: 'close' | 'far'
  title: string
  subtitle: string
  author: string
  direction: CoverDirection
  coverImage: string
  closing?: string
  colorway: number
  outline: OutlineItem[]
  built: boolean
  edits: Record<string, Block[][]>
  signedIn: boolean
  published: boolean
  gate: boolean
  slug: string
  updatedAt: number
}
