import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IconArrowBackUp,
  IconArrowLeft,
  IconArrowRight,
  IconArrowsDiff,
  IconBulb,
  IconCut,
  IconFeather,
  IconPencil,
  IconSparkles,
  IconUser,
} from '@tabler/icons-react'
import { ActionBar, Shell } from '../components/Shell'
import { Button, Card, Field } from '../components/ui'
import { Cover, coverDirections } from '../components/Cover'
import { BlockView } from '../components/BookBlocks'
import { CoverUpload } from '../components/CoverUpload'
import { books } from '../data/books'
import { buildBook, closingLine, intentFromText, previousBlocks, rewriteSection } from '../data/assemble'
import type { Block, RewriteIntent, Section } from '../data/types'
import { useDraft } from '../state/draft'
import { RequireDraft } from './guards'
import './review.css'

type View = { kind: 'cover' } | { kind: 'chapter'; index: number } | { kind: 'end' }
type Selection = { kind: 'cover' } | { kind: 'section'; chapter: number; id: string } | null

const intents: { id: RewriteIntent; label: string; note: string; icon: typeof IconCut }[] = [
  { id: 'shorter', label: 'Shorter', note: 'Same point, fewer words', icon: IconCut },
  { id: 'simpler', label: 'Simpler', note: 'Plain words, short sentences', icon: IconFeather },
  { id: 'example', label: 'Add example', note: 'A real moment readers recognise', icon: IconBulb },
  { id: 'personal', label: 'More like me', note: 'Uses your angle and first person', icon: IconUser },
]

const intentLabel: Record<RewriteIntent, string> = { shorter: 'Shorter', simpler: 'Simpler', example: 'Example added', personal: 'More like you' }

function blocksToText(blocks: Block[]) {
  return blocks
    .map((b) => {
      if (b.type === 'list') return b.items.map((i) => `- ${i}`).join('\n')
      if (b.type === 'tip') return `${b.title}: ${b.text}`
      if (b.type === 'quote') return `> ${b.text}`
      return b.text
    })
    .join('\n\n')
}

function textToBlocks(text: string): Block[] {
  return text
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): Block => {
      const lines = chunk.split('\n').map((l) => l.trim())
      if (lines.every((l) => l.startsWith('- '))) return { type: 'list', items: lines.map((l) => l.slice(2)) }
      if (chunk.startsWith('> ')) return { type: 'quote', text: chunk.slice(2).replace(/\n/g, ' ') }
      return { type: 'p', text: lines.join(' ') }
    })
}

export default function Review() {
  return (
    <RequireDraft built>
      <ReviewBook />
    </RequireDraft>
  )
}

function ReviewBook() {
  const { draft, update, setSectionBlocks, undoSection } = useDraft()
  const navigate = useNavigate()
  const book = books[draft.bookId]
  const chapters = useMemo(() => buildBook(draft), [draft])
  const [view, setView] = useState<View>({ kind: 'chapter', index: 0 })
  const [sel, setSel] = useState<Selection>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [labels, setLabels] = useState<Record<string, string>>({})
  const [compare, setCompare] = useState<string | null>(null)
  const [instruction, setInstruction] = useState('')
  const [instructionError, setInstructionError] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [editText, setEditText] = useState('')

  const startEditing = (section: Section) => {
    setCompare(null)
    setEditing(section.id)
    setEditText(blocksToText(section.blocks))
  }

  const saveEditing = (id: string) => {
    const blocks = textToBlocks(editText)
    if (!blocks.length) {
      setEditing(null)
      return
    }
    setSectionBlocks(id, blocks)
    setLabels((l) => ({ ...l, [id]: 'Edited by you' }))
    setEditing(null)
  }

  const pages: View[] = [{ kind: 'cover' }, ...chapters.map((_, index) => ({ kind: 'chapter' as const, index })), { kind: 'end' }]
  const pageIndex = pages.findIndex((p) => p.kind === view.kind && (p.kind !== 'chapter' || (view.kind === 'chapter' && p.index === view.index)))
  const nextPage = pages[pageIndex + 1]
  const nextTitle = !nextPage ? '' : nextPage.kind === 'chapter' ? `${nextPage.index + 1}. ${chapters[nextPage.index].item.title}` : nextPage.kind === 'end' ? 'The last page' : 'Cover'
  const go = (d: number) => {
    const next = pages[pageIndex + d]
    if (next) {
      setView(next)
      setSel(next.kind === 'cover' ? { kind: 'cover' } : null)
      setCompare(null)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const selectedSection: Section | undefined = sel?.kind === 'section' ? chapters[sel.chapter]?.sections.find((s) => s.id === sel.id) : undefined

  const rewrite = (intent: RewriteIntent, note?: string) => {
    if (!selectedSection || sel?.kind !== 'section') return
    const target = selectedSection
    setBusy(target.id)
    setCompare(null)
    setTimeout(() => {
      setSectionBlocks(target.id, rewriteSection(draft, target, intent))
      setLabels((l) => ({ ...l, [target.id]: note ? `Rewritten: “${note}”` : `Rewritten: ${intentLabel[intent].toLowerCase()}` }))
      setBusy(null)
    }, 1300)
  }

  const runInstruction = () => {
    const text = instruction.trim()
    if (text.length < 4) {
      setInstructionError('Say what to change, for example “make it warmer” or “add a story about my kids”.')
      return
    }
    setInstructionError('')
    rewrite(intentFromText(text), text)
    setInstruction('')
  }

  return (
    <Shell step={4} wide>
      <div className="review">
        <nav className="review__toc" aria-label="Contents">
          <div className="t-eyebrow" style={{ marginBottom: 'var(--space-3)' }}>
            Contents
          </div>
          <button type="button" className={`toc-item ${view.kind === 'cover' ? 'toc-item--on' : ''}`} onClick={() => { setView({ kind: 'cover' }); setSel({ kind: 'cover' }) }}>
            Cover
          </button>
          {chapters.map((c) => (
            <button key={c.item.id} type="button" className={`toc-item ${view.kind === 'chapter' && view.index === c.index ? 'toc-item--on' : ''}`} onClick={() => { setView({ kind: 'chapter', index: c.index }); setSel(null); setCompare(null) }}>
              <span className="toc-item__num">{c.index + 1}</span>
              <span className="toc-item__text">{c.item.title}</span>
              {c.sections.some((s) => draft.edits[s.id]) && (
                <span className="toc-item__edited" title="Changed by you" aria-label="Changed by you">
                  <IconPencil size={15} aria-hidden />
                </span>
              )}
            </button>
          ))}
          <button type="button" className={`toc-item ${view.kind === 'end' ? 'toc-item--on' : ''}`} onClick={() => { setView({ kind: 'end' }); setSel(null) }}>
            Last page
          </button>
        </nav>

        <div className="review__pages">
          <div className="review__pager">
            <Button variant="ghost" size="sm" iconLeft={<IconArrowLeft size={16} />} disabled={pageIndex <= 0} onClick={() => go(-1)}>
              Previous
            </Button>
            <span className="t-small t-muted">
              {(() => {
                const cur = pages[pageIndex]
                if (!cur) return ''
                if (cur.kind === 'chapter') return `Chapter ${cur.index + 1} of ${chapters.length}`
                return cur.kind === 'end' ? 'Last page' : 'Cover'
              })()}
            </span>
            <Button variant="ghost" size="sm" iconRight={<IconArrowRight size={16} />} disabled={pageIndex >= pages.length - 1} onClick={() => go(1)}>
              Next
            </Button>
          </div>
          {view.kind === 'cover' && (
            <div className="review__cover">
              <button type="button" className={`review__cover-btn ${sel?.kind === 'cover' ? 'is-selected' : ''}`} onClick={() => setSel({ kind: 'cover' })} aria-label="Edit cover">
                <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} image={draft.coverImage} width={340} />
              </button>
              <p className="hint">Click the cover to change its style or title.</p>
            </div>
          )}

          {view.kind === 'chapter' && chapters[view.index] && (
            <article className="book-page review__page">
              <div className="t-eyebrow book-page__eyebrow">Chapter {view.index + 1}</div>
              <h2 className="book-page__title">{chapters[view.index].item.title}</h2>
              <div className="book-page__body">
                {chapters[view.index].sections.map((s) => {
                  const isSel = sel?.kind === 'section' && sel.id === s.id
                  const edited = Boolean(draft.edits[s.id])
                  const prev = compare === s.id ? previousBlocks(draft, view.index, s.id) : undefined
                  return (
                    <div
                      key={s.id}
                      className={`sec ${isSel ? 'sec--on' : ''} ${busy === s.id ? 'sec--busy' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSel}
                      aria-label={`Select section${s.heading ? `: ${s.heading}` : ''}`}
                      onClick={() => setSel({ kind: 'section', chapter: view.index, id: s.id })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSel({ kind: 'section', chapter: view.index, id: s.id })
                        }
                      }}
                    >
                      {edited && editing !== s.id && (
                        <div className="sec__tag">
                          <IconSparkles size={12} aria-hidden /> {labels[s.id] ?? 'Changed'}
                        </div>
                      )}
                      {s.heading && <h3>{s.heading}</h3>}
                      {prev && (
                        <div className="sec__before">
                          <div className="sec__before-label">Before</div>
                          {prev.map((b, i) => (
                            <BlockView key={i} block={b} />
                          ))}
                        </div>
                      )}
                      {editing === s.id ? (
                        <div className="sec__editor" onClick={(e) => e.stopPropagation()}>
                          <textarea
                            className="sec__textarea"
                            value={editText}
                            autoFocus
                            aria-label="Section text"
                            onChange={(e) => {
                              setEditText(e.target.value)
                              e.target.style.height = 'auto'
                              e.target.style.height = `${e.target.scrollHeight}px`
                            }}
                            ref={(el) => {
                              if (el && !el.dataset.sized) {
                                el.dataset.sized = '1'
                                el.style.height = `${el.scrollHeight}px`
                              }
                            }}
                          />
                          <div className="sec__editor-bar">
                            <span className="hint">Blank line = new paragraph. Start a line with &ldquo;- &rdquo; for a list.</span>
                            <div className="row" style={{ gap: 'var(--space-2)' }}>
                              <Button size="sm" variant="ghost" onClick={() => setEditing(null)}>
                                Cancel
                              </Button>
                              <Button size="sm" variant="primary" onClick={() => saveEditing(s.id)}>
                                Save
                              </Button>
                            </div>
                          </div>
                        </div>
                      ) : busy === s.id ? (
                        <div className="sec__loading" aria-live="polite">
                          <span className="btn__spinner" aria-hidden /> Rewriting this section…
                        </div>
                      ) : (
                        s.blocks.map((b, i) => <BlockView key={i} block={b} />)
                      )}
                      {!isSel && !busy && editing !== s.id && (
                        <span className="sec__hint">
                          <IconPencil size={13} aria-hidden /> Edit
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            </article>
          )}

          {view.kind === 'end' && (
            <article className="book-page review__page review__end">
              <div className="t-eyebrow book-page__eyebrow">The last page</div>
              <h2 className="book-page__title">Thank you for reading</h2>
              <div className="book-page__body">
                <p>{closingLine(draft)}</p>
                <p className="t-muted">— {draft.author}</p>
              </div>
              <div className="made-with">Made with Quire</div>
            </article>
          )}

          {pageIndex < pages.length - 1 && (
            <button type="button" className="review__next" onClick={() => go(1)}>
              <span className="t-small t-muted">Next</span>
              <span className="review__next-title">{nextTitle}</span>
              <IconArrowRight size={18} aria-hidden />
            </button>
          )}
        </div>

        <aside className="review__panel">
          {sel?.kind === 'cover' && (
            <Card>
              <div className="stack-6">
              <div className="stack-3">
                <div className="t-h3">Cover</div>
                <div className="panel-covers">
                  {coverDirections.map((d) => (
                    <button key={d.id} type="button" className={`panel-cover ${draft.direction === d.id ? 'panel-cover--on' : ''}`} aria-pressed={draft.direction === d.id} onClick={() => update({ direction: d.id })}>
                      <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={d.id} width="100%" />
                      <span>{d.name}</span>
                    </button>
                  ))}
                  {draft.coverImage && (
                    <button type="button" className={`panel-cover ${draft.direction === 'own' ? 'panel-cover--on' : ''}`} aria-pressed={draft.direction === 'own'} onClick={() => update({ direction: 'own' })}>
                      <Cover title={draft.title} author={draft.author} theme={book.theme} direction="own" image={draft.coverImage} width="100%" />
                      <span>Your own</span>
                    </button>
                  )}
                </div>
                <CoverUpload compact />
              </div>
              <div className="stack-4">
                <Field label="Title" value={draft.title} maxLength={60} onChange={(v) => update({ title: v })} error={draft.title.trim() ? undefined : 'The book needs a title.'} />
                <Field label="Subtitle" optional value={draft.subtitle} maxLength={70} onChange={(v) => update({ subtitle: v })} />
              </div>
              </div>
            </Card>
          )}

          {sel?.kind === 'section' && selectedSection && (
            <div className="panel">
              {draft.edits[selectedSection.id] && !busy && editing !== selectedSection.id && (
                <div className="panel__status">
                  <div className="t-small" style={{ fontWeight: 600 }}>
                    <IconSparkles size={14} aria-hidden style={{ verticalAlign: -2 }} /> {labels[selectedSection.id] ?? 'Changed'}
                  </div>
                  <div className="row" style={{ gap: 'var(--space-2)' }}>
                    <Button size="sm" iconLeft={<IconArrowsDiff size={14} />} onClick={() => setCompare(compare === selectedSection.id ? null : selectedSection.id)}>
                      {compare === selectedSection.id ? 'Hide before' : 'Show before'}
                    </Button>
                    <Button size="sm" variant="ghost" iconLeft={<IconArrowBackUp size={14} />} onClick={() => { undoSection(selectedSection.id); setCompare(null) }}>
                      Undo
                    </Button>
                  </div>
                </div>
              )}
              <div className="panel__block">
                <div className="t-h3">{selectedSection.heading ?? 'This section'}</div>
                <Button iconLeft={<IconPencil size={16} />} disabled={Boolean(busy)} onClick={() => startEditing(selectedSection)}>
                  Edit the text yourself
                </Button>
                <div className="panel__or">or let AI rewrite it</div>
                <div className="intent-grid">
                  {intents.map((it) => {
                    return (
                      <button key={it.id} type="button" className="intent" title={it.note} disabled={Boolean(busy)} onClick={() => rewrite(it.id)}>
                        <span className="intent__label">{it.label}</span>
                      </button>
                    )
                  })}
                </div>
                <form
                  className="instruction"
                  onSubmit={(e) => {
                    e.preventDefault()
                    runInstruction()
                  }}
                >
                  <input
                    className="field__control"
                    value={instruction}
                    placeholder="Describe a change…"
                    aria-label="Say what to change"
                    maxLength={140}
                    onChange={(e) => {
                      setInstruction(e.target.value)
                      if (instructionError) setInstructionError('')
                    }}
                  />
                  <Button type="submit" variant="primary" disabled={Boolean(busy)} aria-label="Rewrite">
                    <IconArrowRight size={16} />
                  </Button>
                </form>
                {instructionError && <p className="field__error t-small">{instructionError}</p>}
              </div>
            </div>
          )}
          {!sel && view.kind === 'end' && (
            <Card>
              <div className="stack-4">
                <div className="stack-1">
                  <div className="t-h3">Last page</div>
                  <p className="t-small t-secondary">Readers see this after the last chapter. Tell them what to do next.</p>
                </div>
                <Field label="Closing note" multiline value={closingLine(draft)} maxLength={240} onChange={(v) => update({ closing: v })} />
              </div>
            </Card>
          )}
          {!sel && view.kind !== 'end' && (
            <Card>
              <div className="stack-3">
                <div className="t-h3">Make it yours</div>
                <p className="t-small t-secondary">Click a section to change it: edit the text yourself or let AI rewrite it. Click the cover to change its style.</p>
                <p className="t-small t-secondary">Every change can be compared and undone. Nothing is lost.</p>
              </div>
            </Card>
          )}

        </aside>
      </div>

      <ActionBar note={`${chapters.length} chapters · ${draft.title}`}>
        <Button variant="ghost" iconLeft={<IconArrowLeft size={16} />} onClick={() => navigate('/outline')}>
          Outline
        </Button>
        <Button variant="primary" size="lg" iconRight={<IconArrowRight size={18} />} onClick={() => navigate('/finish')}>
          Finish and share
        </Button>
      </ActionBar>
    </Shell>
  )
}
