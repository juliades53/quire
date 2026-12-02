import type { ReactNode } from 'react'
import type { Block, Section } from '../data/types'

function cut(text: string, words: number) {
  const parts = text.split(/(\s+)/)
  let n = 0
  let out = ''
  for (const p of parts) {
    if (/\S/.test(p)) {
      if (n >= words) break
      n++
    }
    out += p
  }
  return out
}

function count(text: string) {
  return text.split(/\s+/).filter(Boolean).length
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>
    case 'h':
      return <h3>{block.text}</h3>
    case 'quote':
      return <blockquote>{block.text}</blockquote>
    case 'list':
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )
    case 'tip':
      return (
        <aside className="book-tip">
          <div className="book-tip__title">{block.title}</div>
          <p>{block.text}</p>
        </aside>
      )
  }
}

export function sectionWords(s: Section) {
  return (s.heading ? count(s.heading) : 0) + s.blocks.reduce((n, b) => n + (b.type === 'list' ? count(b.items.join(' ')) : b.type === 'tip' ? count(`${b.title} ${b.text}`) : count(b.text)), 0)
}

export function StreamingSections({ sections, words }: { sections: Section[]; words: number }) {
  let left = words
  const out: ReactNode[] = []
  for (const s of sections) {
    if (left <= 0) break
    if (s.heading) {
      const c = count(s.heading)
      out.push(<h3 key={`${s.id}-h`}>{cut(s.heading, left)}</h3>)
      left -= c
    }
    s.blocks.forEach((b, i) => {
      if (left <= 0) return
      const key = `${s.id}-${i}`
      if (b.type === 'list') {
        const items: string[] = []
        for (const it of b.items) {
          if (left <= 0) break
          items.push(cut(it, left))
          left -= count(it)
        }
        out.push(
          <ul key={key}>
            {items.map((it, j) => (
              <li key={j}>{it}</li>
            ))}
          </ul>,
        )
      } else if (b.type === 'tip') {
        out.push(
          <aside key={key} className="book-tip">
            <div className="book-tip__title">{b.title}</div>
            <p>{cut(b.text, left)}</p>
          </aside>,
        )
        left -= count(`${b.title} ${b.text}`)
      } else {
        const text = cut(b.text, left)
        out.push(b.type === 'quote' ? <blockquote key={key}>{text}</blockquote> : b.type === 'h' ? <h3 key={key}>{text}</h3> : <p key={key}>{text}</p>)
        left -= count(b.text)
      }
    })
  }
  return <>{out}</>
}
