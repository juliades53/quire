import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { books, defaultOutline, matchBook, topicFromIdea } from '../data/books'
import type { Block, Draft } from '../data/types'

const KEY = 'quire-draft-v1'

export const emptyDraft: Draft = {
  idea: '',
  topic: '',
  audience: '',
  purpose: 'list',
  tones: [],
  angle: '',
  bookId: 'morning',
  demoMatch: 'close',
  title: '',
  subtitle: '',
  author: '',
  direction: 'motif',
  coverImage: '',
  colorway: 0,
  outline: [],
  built: false,
  edits: {},
  signedIn: false,
  published: false,
  gate: true,
  slug: '',
  updatedAt: 0,
}

function load(): Draft {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...emptyDraft, ...JSON.parse(raw) }
  } catch {
    return emptyDraft
  }
  return emptyDraft
}

type DraftApi = {
  draft: Draft
  update: (patch: Partial<Draft>) => void
  startFromIdea: (idea: string) => void
  reset: () => void
  setSectionBlocks: (sectionId: string, blocks: Block[]) => void
  undoSection: (sectionId: string) => void
}

const Ctx = createContext<DraftApi | null>(null)

export function DraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(draft))
    } catch {
      return
    }
  }, [draft])

  const update = useCallback((patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch, updatedAt: Date.now() }))
  }, [])

  const startFromIdea = useCallback((idea: string) => {
    const match = matchBook(idea)
    const book = books[match.id]
    setDraft({
      ...emptyDraft,
      idea,
      topic: topicFromIdea(idea),
      bookId: match.id,
      demoMatch: match.close ? 'close' : 'far',
      purpose: book.defaultPurpose,
      gate: book.defaultPurpose === 'list',
      tones: book.defaultTones,
      audience: book.audienceIdeas[0],
      title: book.titleIdeas[0].title,
      subtitle: book.titleIdeas[0].subtitle,
      outline: defaultOutline(match.id, book.defaultPurpose),
      updatedAt: Date.now(),
    })
  }, [])

  const reset = useCallback(() => setDraft({ ...emptyDraft, updatedAt: Date.now() }), [])

  const setSectionBlocks = useCallback((sectionId: string, blocks: Block[]) => {
    setDraft((d) => ({ ...d, edits: { ...d.edits, [sectionId]: [...(d.edits[sectionId] ?? []), blocks] }, updatedAt: Date.now() }))
  }, [])

  const undoSection = useCallback((sectionId: string) => {
    setDraft((d) => {
      const stack = d.edits[sectionId] ?? []
      const next = { ...d.edits }
      if (stack.length <= 1) delete next[sectionId]
      else next[sectionId] = stack.slice(0, -1)
      return { ...d, edits: next, updatedAt: Date.now() }
    })
  }, [])

  const api = useMemo(() => ({ draft, update, startFromIdea, reset, setSectionBlocks, undoSection }), [draft, update, startFromIdea, reset, setSectionBlocks, undoSection])
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useDraft() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useDraft must be used inside DraftProvider')
  return ctx
}
