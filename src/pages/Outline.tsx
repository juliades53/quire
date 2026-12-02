import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconArrowDown, IconArrowUp, IconGripVertical, IconPlus, IconRotate, IconSparkles, IconTrash } from '@tabler/icons-react'
import { ActionBar, PageHead, Shell } from '../components/Shell'
import { Button, Card, Message } from '../components/ui'
import { Cover } from '../components/Cover'
import { books, defaultOutline } from '../data/books'
import { bookSize, purposeInfo } from '../data/purpose'
import type { OutlineItem } from '../data/types'
import { useDraft } from '../state/draft'
import { RequireDraft } from './guards'
import './outline.css'

const MIN = 3
const MAX = 10

export default function Outline() {
  return (
    <RequireDraft>
      <OutlineEditor />
    </RequireDraft>
  )
}

function OutlineEditor() {
  const { draft, update } = useDraft()
  const navigate = useNavigate()
  const book = books[draft.bookId]
  const items = draft.outline
  const [notice, setNotice] = useState('')
  const [dragId, setDragId] = useState<string | null>(null)
  const [removed, setRemoved] = useState<{ item: OutlineItem; index: number } | null>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const size = bookSize(items.length)

  const set = (next: OutlineItem[]) => update({ outline: next, built: false, edits: {} })

  const edit = (id: string, patch: Partial<OutlineItem>) => set(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return
    const next = [...items]
    const [it] = next.splice(from, 1)
    next.splice(to, 0, it)
    set(next)
  }

  const remove = (index: number) => {
    if (items.length <= MIN) {
      setNotice(`A book needs at least ${MIN} chapters.`)
      return
    }
    setRemoved({ item: items[index], index })
    set(items.filter((_, i) => i !== index))
  }

  const undoRemove = () => {
    if (!removed) return
    const next = [...items]
    next.splice(removed.index, 0, removed.item)
    set(next)
    setRemoved(null)
  }

  const add = () => {
    if (items.length >= MAX) {
      setNotice(`Ten chapters is the limit for now. Short books get read.`)
      return
    }
    const id = `c${Date.now()}`
    set([...items, { id, title: '', summary: '', custom: true }])
    setTimeout(() => listRef.current?.querySelector<HTMLInputElement>(`[data-id="${id}"] input`)?.focus(), 30)
  }

  const write = () => {
    const empty = items.findIndex((i) => !i.title.trim())
    if (empty >= 0) {
      setNotice(`Chapter ${empty + 1} needs a title, or remove it.`)
      listRef.current?.querySelectorAll<HTMLInputElement>('input')[empty]?.focus()
      return
    }
    update({ built: false, edits: {} })
    navigate('/build')
  }

  return (
    <Shell step={2}>
      <PageHead eyebrow="Step 3 of 6" title="Shape the chapters" lead="This is the cheapest moment to change the book. Rename, reorder, add or remove chapters before anything is written." />
      <div className="split">
        <div className="stack-5">
          {notice && (
            <Message tone="warning" action={<Button size="sm" variant="ghost" onClick={() => setNotice('')}>Dismiss</Button>}>
              {notice}
            </Message>
          )}
          <ol className="outline" ref={listRef}>
            {items.map((item, i) => (
              <li
                key={item.id}
                data-id={item.id}
                className={`outline__item ${dragId === item.id ? 'outline__item--drag' : ''}`}
                draggable
                onDragStart={() => setDragId(item.id)}
                onDragEnd={() => setDragId(null)}
                onDragOver={(e) => {
                  e.preventDefault()
                  if (!dragId || dragId === item.id) return
                  const from = items.findIndex((x) => x.id === dragId)
                  move(from, i)
                }}
              >
                <span className="outline__grip" aria-hidden>
                  <IconGripVertical size={16} />
                </span>
                <span className="outline__num">{String(i + 1).padStart(2, '0')}</span>
                <div className="outline__fields">
                  <input className="outline__title" value={item.title} placeholder="Chapter title" aria-label={`Chapter ${i + 1} title`} maxLength={70} onChange={(e) => edit(item.id, { title: e.target.value })} />
                  <textarea
                    className="outline__summary"
                    value={item.summary}
                    rows={2}
                    placeholder="What should this chapter cover? Optional, we'll work it out from the title."
                    aria-label={`Chapter ${i + 1} summary`}
                    maxLength={200}
                    onChange={(e) => edit(item.id, { summary: e.target.value })}
                  />
                </div>
                <div className="outline__tools">
                  <button type="button" className="icon-btn" aria-label="Move up" disabled={i === 0} onClick={() => move(i, i - 1)}>
                    <IconArrowUp size={16} />
                  </button>
                  <button type="button" className="icon-btn" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>
                    <IconArrowDown size={16} />
                  </button>
                  <button type="button" className="icon-btn" aria-label={`Remove chapter ${i + 1}`} onClick={() => remove(i)}>
                    <IconTrash size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ol>
          {removed && (
            <Message tone="info" action={<Button size="sm" onClick={undoRemove}>Undo</Button>}>
              Removed &ldquo;{removed.item.title || 'Untitled chapter'}&rdquo;.
            </Message>
          )}
          <div className="row">
            <Button iconLeft={<IconPlus size={16} />} onClick={add}>
              Add a chapter
            </Button>
            <Button variant="ghost" iconLeft={<IconRotate size={16} />} onClick={() => set(defaultOutline(draft.bookId, draft.purpose))}>
              Back to the suggested outline
            </Button>
          </div>
        </div>

        <aside className="aside-sticky">
          <Card>
            <div className="stack-5">
              <div className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
                <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} width={88} />
                <div className="stack-3">
                  <div className="t-small" style={{ fontWeight: 600 }}>{draft.title}</div>
                  <div className="t-small t-secondary">
                    {items.length} chapters · about {size.pages} pages
                  </div>
                  <div className="t-small t-secondary">For {draft.audience.toLowerCase()}</div>
                </div>
              </div>
              <hr className="divider" />
              <div className="stack-3">
                <div className="t-small" style={{ fontWeight: 500 }}>When you press Write</div>
                <ul className="check-list">
                  <li>The cover is set first, then each chapter in order</li>
                  <li>You can read chapter 1 while the rest is written</li>
                  {draft.angle && <li>Your angle goes into chapter 1</li>}
                  <li>Last page: {purposeInfo[draft.purpose].label.toLowerCase()}</li>
                </ul>
                {!draft.angle && (
                  <p className="hint">
                    No personal angle yet. Books with one sound less generic.{' '}
                    <a href="#/brief">Add it in the brief</a>
                  </p>
                )}
              </div>
            </div>
          </Card>
        </aside>
      </div>
      <ActionBar note="About 90 seconds to write.">
        <Button variant="ghost" iconLeft={<IconArrowLeft size={16} />} onClick={() => navigate('/title')}>
          Back
        </Button>
        <Button variant="primary" size="lg" iconLeft={<IconSparkles size={18} />} onClick={write}>
          Write my book
        </Button>
      </ActionBar>
    </Shell>
  )
}
