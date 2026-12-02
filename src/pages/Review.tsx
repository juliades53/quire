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
  IconMoodSmile,
  IconPencil,
  IconSparkles,
  IconUser,
} from '@tabler/icons-react'
import { ActionBar, Shell } from '../components/Shell'
import { Button, Card, Field, Message } from '../components/ui'
import { Cover, coverDirections } from '../components/Cover'
import { BlockView } from '../components/BookBlocks'
import { books } from '../data/books'
import { buildBook, closingLine, intentFromText, previousBlocks, rewriteSection } from '../data/assemble'
import type { RewriteIntent, Section } from '../data/types'
import { useDraft } from '../state/draft'
import { RequireDraft } from './guards'
import './review.css'

type View = { kind: 'cover' } | { kind: 'chapter'; index: number } | { kind: 'end' }
type Selection = { kind: 'cover' } | { kind: 'section'; chapter: number; id: string } | null

const intents: { id: RewriteIntent; label: string; note: string; icon: typeof IconCut }[] = [
  { id: 'shorter', label: 'Shorter', note: 'Same point, fewer words', icon: IconCut },
  { id: 'simpler', label: 'Simpler', note: 'Plain words, short sentences', icon: IconFeather },
  { id: 'example', label: 'Add an example', note: 'A real moment readers recognise', icon: IconBulb },
  { id: 'personal', label: 'More like me', note: 'Uses your angle and first person', icon: IconUser },
]

const intentLabel: Record<RewriteIntent, string> = { shorter: 'Shorter', simpler: 'Simpler', example: 'Example added', personal: 'More like you' }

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
  const editedCount = Object.keys(draft.edits).length

  const pages: View[] = [{ kind: 'cover' }, ...chapters.map((_, index) => ({ kind: 'chapter' as const, index })), { kind: 'end' }]
  const pageIndex = pages.findIndex((p) => p.kind === view.kind && (p.kind !== 'chapter' || (view.kind === 'chapter' && p.index === view.index)))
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
      setLabels((l) => ({ ...l, [target.id]: note ? `“${note}”` : intentLabel[intent] }))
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
              <span>{c.item.title}</span>
              {c.sections.some((s) => draft.edits[s.id]) && <span className="toc-item__dot" title="Edited" />}
            </button>
          ))}
          <button type="button" className={`toc-item ${view.kind === 'end' ? 'toc-item--on' : ''}`} onClick={() => { setView({ kind: 'end' }); setSel(null) }}>
            Last page
          </button>
        </nav>

        <div className="review__pages">
          {view.kind === 'cover' && (
            <div className="review__cover">
              <button type="button" className={`review__cover-btn ${sel?.kind === 'cover' ? 'is-selected' : ''}`} onClick={() => setSel({ kind: 'cover' })} aria-label="Edit cover">
                <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} width={340} />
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
                      {edited && (
                        <div className="sec__tag">
                          <IconSparkles size={12} aria-hidden /> Rewritten{labels[s.id] ? ` · ${labels[s.id]}` : ''}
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
                      {busy === s.id ? (
                        <div className="sec__loading" aria-live="polite">
                          <span className="btn__spinner" aria-hidden /> Rewriting this section…
                        </div>
                      ) : (
                        s.blocks.map((b, i) => <BlockView key={i} block={b} />)
                      )}
                      {!isSel && !busy && (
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

          <div className="review__pager">
            <Button variant="ghost" iconLeft={<IconArrowLeft size={16} />} disabled={pageIndex <= 0} onClick={() => go(-1)}>
              Previous
            </Button>
            <span className="t-small t-muted">
              {pageIndex + 1} / {pages.length}
            </span>
            <Button variant="ghost" iconRight={<IconArrowRight size={16} />} disabled={pageIndex >= pages.length - 1} onClick={() => go(1)}>
              Next
            </Button>
          </div>
        </div>

        <aside className="review__panel">
          {sel?.kind === 'cover' && (
            <Card>
              <div className="stack-5">
                <div className="t-h3">Cover</div>
                <div className="panel-covers">
                  {coverDirections.map((d) => (
                    <button key={d.id} type="button" className={`panel-cover ${draft.direction === d.id ? 'panel-cover--on' : ''}`} aria-pressed={draft.direction === d.id} onClick={() => update({ direction: d.id })}>
                      <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={d.id} width="100%" />
                      <span>{d.name}</span>
                    </button>
                  ))}
                </div>
                <Field label="Title" value={draft.title} maxLength={60} onChange={(v) => update({ title: v })} error={draft.title.trim() ? undefined : 'The book needs a title.'} />
                <Field label="Subtitle" optional value={draft.subtitle} maxLength={70} onChange={(v) => update({ subtitle: v })} />
              </div>
            </Card>
          )}

          {sel?.kind === 'section' && selectedSection && (
            <Card>
              <div className="stack-5">
                <div>
                  <div className="t-h3">Rewrite this section</div>
                  <p className="t-small t-secondary" style={{ marginTop: 4 }}>
                    {selectedSection.heading ?? 'Selected text'}. The rest of the chapter stays as it is.
                  </p>
                </div>
                <div className="intent-list">
                  {intents.map((it) => {
                    const Icon = it.icon
                    const needsAngle = it.id === 'personal' && !draft.angle.trim()
                    return (
                      <button key={it.id} type="button" className="intent" disabled={Boolean(busy)} onClick={() => rewrite(it.id)}>
                        <Icon size={18} aria-hidden />
                        <span>
                          <span className="intent__label">{it.label}</span>
                          <span className="intent__note">{needsAngle ? 'Works best with your angle from the brief' : it.note}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
                <div className="stack-3">
                  <Field label="Or say what to change" value={instruction} onChange={(v) => { setInstruction(v); if (instructionError) setInstructionError('') }} placeholder="Make it warmer and mention my kids" maxLength={140} error={instructionError} />
                  <Button iconLeft={<IconSparkles size={16} />} disabled={Boolean(busy)} onClick={runInstruction}>
                    Rewrite
                  </Button>
                </div>
                {draft.edits[selectedSection.id] && !busy && (
                  <>
                    <hr className="divider" />
                    <div className="stack-3">
                      <div className="t-small" style={{ fontWeight: 500 }}>Not quite right?</div>
                      <div className="row">
                        <Button size="sm" iconLeft={<IconArrowsDiff size={14} />} onClick={() => setCompare(compare === selectedSection.id ? null : selectedSection.id)}>
                          {compare === selectedSection.id ? 'Hide before' : 'Compare with before'}
                        </Button>
                        <Button size="sm" variant="ghost" iconLeft={<IconArrowBackUp size={14} />} onClick={() => { undoSection(selectedSection.id); setCompare(null) }}>
                          Undo
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>
          )}

          {!sel && (
            <Card>
              <div className="stack-3">
                <IconMoodSmile size={22} style={{ color: 'var(--accent)' }} aria-hidden />
                <div className="t-h3">Make it yours</div>
                <p className="t-small t-secondary">Click any part of a chapter to rewrite it: shorter, simpler, with an example, or in your own words. Click the cover to change its style.</p>
                <p className="t-small t-secondary">Every change can be compared and undone. Nothing is lost.</p>
              </div>
            </Card>
          )}

          {editedCount > 0 && (
            <div style={{ marginTop: 'var(--space-4)' }}>
              <Message tone="success">
                {editedCount} {editedCount === 1 ? 'section' : 'sections'} rewritten. Saved in this browser.
              </Message>
            </div>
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
