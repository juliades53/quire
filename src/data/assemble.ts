import { books, findChapter } from './books'
import type { Block, Draft, OutlineItem, RewriteIntent, Section } from './types'

export type BuiltChapter = {
  item: OutlineItem
  index: number
  full: boolean
  sections: Section[]
}

function placeholderSections(item: OutlineItem, draft: Draft): Section[] {
  const summary = item.summary.trim() || `What ${draft.audience ? draft.audience.toLowerCase() : 'readers'} need to know about ${item.title.toLowerCase()}.`
  return [
    {
      id: `${item.id}-s1`,
      blocks: [
        { type: 'p', text: summary },
        { type: 'tip', title: 'Prototype note', text: 'In this prototype the AI is simulated, so only some chapters are written out in full. In the real product this chapter would be written from its title and summary, like the others.' },
      ],
    },
  ]
}

export function buildChapter(draft: Draft, item: OutlineItem, index: number): BuiltChapter {
  const def = item.custom ? undefined : findChapter(draft.bookId, item.id)
  const base = def?.sections ?? placeholderSections(item, draft)
  const sections: Section[] = base.map((s) => ({ ...s }))
  if (index === 0 && draft.angle.trim()) {
    sections.splice(1, 0, {
      id: `${item.id}-angle`,
      heading: 'Where this book started',
      blocks: [
        { type: 'quote', text: draft.angle.trim() },
        { type: 'p', text: 'That moment is the reason this book exists. Everything that follows is what I wish I had known then.' },
      ],
      rewrites: {
        shorter: [{ type: 'quote', text: draft.angle.trim() }],
      },
    })
  }
  return {
    item,
    index,
    full: Boolean(def?.sections),
    sections: sections.map((s) => {
      const stack = draft.edits[s.id]
      return stack?.length ? { ...s, blocks: stack[stack.length - 1] } : s
    }),
  }
}

export function buildBook(draft: Draft) {
  return draft.outline.map((item, i) => buildChapter(draft, item, i))
}

export function originalSection(draft: Draft, chapterIndex: number, sectionId: string) {
  const item = draft.outline[chapterIndex]
  const clean = { ...draft, edits: {} }
  return buildChapter(clean, item, chapterIndex).sections.find((s) => s.id === sectionId)
}

export function previousBlocks(draft: Draft, chapterIndex: number, sectionId: string): Block[] | undefined {
  const stack = draft.edits[sectionId] ?? []
  if (stack.length >= 2) return stack[stack.length - 2]
  return originalSection(draft, chapterIndex, sectionId)?.blocks
}

function sentences(text: string) {
  return text.match(/[^.!?]+[.!?]+/g) ?? [text]
}

export function intentFromText(text: string): RewriteIntent {
  const t = text.toLowerCase()
  if (/short|cut|brief|trim|less|tight/.test(t)) return 'shorter'
  if (/example|story|case|show|real/.test(t)) return 'example'
  if (/\bme\b|my |personal|voice|like i|myself/.test(t)) return 'personal'
  return 'simpler'
}

export function rewriteSection(draft: Draft, section: Section, intent: RewriteIntent): Block[] {
  const prepared = section.rewrites?.[intent]
  if (prepared && intent !== 'personal') return prepared
  const current = section.blocks
  if (intent === 'personal') {
    const angle = draft.angle.trim()
    const opener: Block = angle ? { type: 'quote', text: angle } : { type: 'p', text: 'I learned this the slow way, so you do not have to.' }
    const rest = current.filter((b) => b.type !== 'quote')
    const first = rest[0]
    const personal: Block[] =
      first && first.type === 'p'
        ? [{ type: 'p', text: `Here is what I have seen again and again: ${first.text.charAt(0).toLowerCase()}${first.text.slice(1)}` }, ...rest.slice(1)]
        : rest
    return [opener, ...personal]
  }
  if (intent === 'shorter') {
    const out = current
      .map((b): Block | null => (b.type === 'p' ? { type: 'p', text: sentences(b.text).slice(0, 1).join('').trim() } : b.type === 'list' ? { type: 'list', items: b.items.slice(0, 2) } : null))
      .filter((b): b is Block => b !== null)
    return out.length ? out : current
  }
  if (intent === 'example') {
    const audience = draft.audience ? draft.audience.toLowerCase() : 'readers'
    const tip: Block = { type: 'tip', title: 'For example', text: `Picture one of your readers, ${audience}, trying this on an ordinary Tuesday. Start with the smallest version and notice what changes by Friday.` }
    return [current[0], tip, ...current.slice(1)]
  }
  return current.map((b) => (b.type === 'p' ? { type: 'p', text: sentences(b.text).map((s) => s.replace(/, (and|but|so) /g, '. ').trim()).join(' ') } : b))
}

export function wordCount(blocks: Block[]) {
  return blocks.reduce((n, b) => {
    if (b.type === 'list') return n + b.items.join(' ').split(/\s+/).length
    if (b.type === 'tip') return n + `${b.title} ${b.text}`.split(/\s+/).length
    return n + b.text.split(/\s+/).length
  }, 0)
}

export function closingLine(draft: Draft) {
  return books[draft.bookId].closing[draft.purpose]
}
