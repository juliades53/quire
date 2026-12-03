import { useLayoutEffect, useRef, useState, type TextareaHTMLAttributes } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowBackUp, IconArrowLeft, IconGripVertical, IconPlus, IconSparkles, IconX } from '@tabler/icons-react'
import { ActionBar, PageHead, Shell } from '../components/Shell'
import { Button, Message } from '../components/ui'
import { BookSoFar } from '../components/BookSoFar'
import { defaultOutline } from '../data/books'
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
  const items = draft.outline
  const [notice, setNotice] = useState('')
  const [dragId, setDragId] = useState<string | null>(null)
  const [removed, setRemoved] = useState<{ item: OutlineItem; index: number } | null>(null)
  const [beforeReset, setBeforeReset] = useState<OutlineItem[] | null>(null)
  const listRef = useRef<HTMLOListElement>(null)

  const set = (next: OutlineItem[]) => update({ outline: next, built: false, edits: {} })
  const shape = (list: OutlineItem[]) => JSON.stringify(list.map((i) => [i.title, i.summary]))
  const changed = shape(items) !== shape(defaultOutline(draft.bookId, draft.purpose))
  if (beforeReset && changed && shape(items) !== shape(beforeReset)) setBeforeReset(null)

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
      <PageHead title="Shape the chapters" lead="Quire suggested these chapters from your brief. Change anything before it's written." />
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
                <span className="outline__handle" title="Drag to reorder">
                  <span className="outline__num">{i + 1}</span>
                  <IconGripVertical size={16} className="outline__grip" aria-hidden />
                </span>
                <div className="outline__fields">
                  <input
                    className="outline__title"
                    value={item.title}
                    placeholder="Chapter title"
                    aria-label={`Chapter ${i + 1} title. Alt and arrow keys move it.`}
                    maxLength={70}
                    onChange={(e) => edit(item.id, { title: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.altKey && e.key === 'ArrowUp') {
                        e.preventDefault()
                        move(i, i - 1)
                      }
                      if (e.altKey && e.key === 'ArrowDown') {
                        e.preventDefault()
                        move(i, i + 1)
                      }
                    }}
                  />
                  <AutoTextarea
                    className="outline__summary"
                    value={item.summary}
                    placeholder="What it covers (optional)"
                    aria-label={`Chapter ${i + 1} summary`}
                    maxLength={200}
                    onChange={(e) => edit(item.id, { summary: e.target.value })}
                  />
                </div>
                <button type="button" className="outline__remove" aria-label={`Remove chapter ${i + 1}`} onClick={() => remove(i)}>
                  <IconX size={14} aria-hidden /> Remove
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="outline__add" onClick={add}>
            <IconPlus size={16} aria-hidden /> Add a chapter
          </button>
          {removed && (
            <Message tone="info" action={<Button size="sm" onClick={undoRemove}>Undo</Button>}>
              Removed &ldquo;{removed.item.title || 'Untitled chapter'}&rdquo;.
            </Message>
          )}
          {beforeReset ? (
            <Message
              tone="info"
              action={
                <Button
                  size="sm"
                  onClick={() => {
                    set(beforeReset)
                    setBeforeReset(null)
                  }}
                >
                  Undo
                </Button>
              }
            >
              Back to the suggested chapters.
            </Message>
          ) : (
            changed && (
              <Button
                variant="ghost"
                size="sm"
                iconLeft={<IconArrowBackUp size={16} />}
                onClick={() => {
                  setBeforeReset(items)
                  setRemoved(null)
                  set(defaultOutline(draft.bookId, draft.purpose))
                }}
              >
                Reset to the suggested chapters
              </Button>
            )
          )}
        </div>

        <BookSoFar chapters={items.length} />
      </div>
      <ActionBar note="About a minute to write.">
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

function AutoTextarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = '0px'
    el.style.height = `${el.scrollHeight}px`
  }, [props.value])
  return <textarea ref={ref} rows={1} {...props} />
}
