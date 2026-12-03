import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowRight, IconPlayerTrackNext, IconRefresh } from '@tabler/icons-react'
import { PageHead, Shell } from '../components/Shell'
import { BuildRail, Button, Dialog, Message, type RailStage } from '../components/ui'
import { Cover, directionName } from '../components/Cover'
import { StreamingSections, sectionWords } from '../components/BookBlocks'
import { books } from '../data/books'
import { buildBook } from '../data/assemble'
import { useDraft } from '../state/draft'
import { RequireDraft } from './guards'
import './build.css'

const TICK = 60
const WORDS_PER_TICK = 5
const FAIL_KEY = 'quire-demo-failed-once'

export default function Build() {
  return (
    <RequireDraft>
      <Builder />
    </RequireDraft>
  )
}

type Phase = { kind: 'brief' } | { kind: 'cover' } | { kind: 'chapter'; index: number } | { kind: 'bind' } | { kind: 'done' }

function Builder() {
  const { draft, update } = useDraft()
  const navigate = useNavigate()
  const book = books[draft.bookId]
  const chapters = useMemo(() => buildBook(draft), [draft.outline, draft.angle, draft.bookId])
  const totals = useMemo(() => chapters.map((c) => c.sections.reduce((n, s) => n + sectionWords(s), 0)), [chapters])
  const phases: Phase[] = useMemo(() => [{ kind: 'brief' }, { kind: 'cover' }, ...chapters.map((_, index) => ({ kind: 'chapter' as const, index })), { kind: 'bind' }, { kind: 'done' }], [chapters])

  const [step, setStep] = useState(draft.built ? phases.length - 1 : 0)
  const [words, setWords] = useState(0)
  const [failed, setFailed] = useState(false)
  const [viewing, setViewing] = useState<number | null>(null)
  const [cancel, setCancel] = useState(false)
  const failAt = useRef<number | null>(null)
  const elapsed = useRef(0)
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let already = false
    try {
      already = sessionStorage.getItem(FAIL_KEY) === '1'
    } catch {
      already = true
    }
    failAt.current = !already && chapters.length > 3 ? 3 : null
  }, [chapters.length])

  const phase = phases[step]

  useEffect(() => {
    if (phase.kind === 'done') {
      if (!draft.built) update({ built: true })
      return
    }
    if (failed || cancel) return
    const id = setInterval(() => {
      elapsed.current += TICK
      if (phase.kind === 'chapter') {
        const total = totals[phase.index]
        if (failAt.current === phase.index && words > total * 0.45) {
          setFailed(true)
          failAt.current = null
          try {
            sessionStorage.setItem(FAIL_KEY, '1')
          } catch {
            return
          }
          return
        }
        if (words >= total) {
          setWords(0)
          setStep((s) => s + 1)
        } else {
          setWords((w) => w + WORDS_PER_TICK)
        }
      } else {
        const wait = phase.kind === 'brief' ? 1400 : phase.kind === 'cover' ? 2600 : 1600
        if (elapsed.current >= wait) {
          elapsed.current = 0
          setStep((s) => s + 1)
        }
      }
    }, TICK)
    return () => clearInterval(id)
  }, [phase, words, failed, cancel, totals, draft.built, update])

  useEffect(() => {
    if (failed) {
      const t = setTimeout(() => setFailed(false), 6000)
      return () => clearTimeout(t)
    }
  }, [failed])

  const [reading, setReading] = useState(0)

  useEffect(() => {
    if (phases[step].kind === 'done') return
    if (viewing === null && pageRef.current) pageRef.current.scrollTop = pageRef.current.scrollHeight
  }, [words, viewing, step, phases])

  const jumpTo = (i: number) => {
    const page = pageRef.current
    const el = page?.querySelector<HTMLElement>(`[data-chapter="${i}"]`)
    if (page && el) page.scrollTo({ top: i === 0 ? 0 : el.offsetTop + 1, behavior: 'smooth' })
  }

  const onPageScroll = () => {
    const page = pageRef.current
    if (!page || phases[step].kind !== 'done') return
    const marks = Array.from(page.querySelectorAll<HTMLElement>('[data-chapter]'))
    let current = 0
    for (const m of marks) if (m.offsetTop - 80 <= page.scrollTop) current = Number(m.dataset.chapter)
    setReading(current)
  }

  const currentChapter = phase.kind === 'chapter' ? phase.index : -1
  const done = phase.kind === 'done'
  const writtenWords = totals.reduce((n, t, i) => n + (i < currentChapter || (currentChapter === -1 && step >= phases.length - 2) ? t : i === currentChapter ? Math.min(words, t) : 0), 0)
  const allWords = totals.reduce((a, b) => a + b, 0)
  const progress = done ? 100 : Math.min(99, Math.round(((step >= 2 ? 8 : step * 4) + (writtenWords / allWords) * 84 + (phase.kind === 'bind' ? 6 : 0))))
  const secondsLeft = Math.max(3, Math.round(((allWords - writtenWords) / WORDS_PER_TICK) * (TICK / 1000) + 2))

  const shownIndex = done ? reading : viewing !== null ? viewing : currentChapter >= 0 ? currentChapter : -1

  const stages: RailStage[] = [
    { title: 'Reading your brief', detail: `For ${draft.audience.toLowerCase()} · ${draft.tones.join(' and ').toLowerCase() || 'neutral'} voice`, state: step > 0 ? 'done' : 'active' },
    { title: draft.direction === 'own' && draft.coverImage ? 'Placing your cover' : 'Designing the cover', detail: step > 1 ? (draft.direction === 'own' && draft.coverImage ? 'Your own image' : `${book.theme.name}, ${directionName(draft.direction)}`) : draft.direction === 'own' && draft.coverImage ? 'Your own image' : 'Palette and drawing from your topic', state: step > 1 ? 'done' : step === 1 ? 'active' : 'pending' },
    ...chapters.map((c, i): RailStage => {
      const state = i < currentChapter || step > 1 + chapters.length ? 'done' : i === currentChapter ? (failed ? 'error' : 'active') : 'pending'
      const detail =
        state === 'done'
          ? `${totals[i]} words${i === 0 && draft.angle ? ' · your angle added' : ''}`
          : state === 'active'
            ? `Writing… ${Math.min(99, Math.round((words / totals[i]) * 100))}%`
            : state === 'error'
              ? 'Hit a snag. Retrying, the rest is safe'
              : undefined
      const readable = state === 'done' || (done && i === 0)
      return {
        title: `${i + 1}. ${c.item.title}`,
        detail,
        state,
        current: shownIndex === i,
        onClick: done ? () => jumpTo(i) : readable ? () => setViewing(viewing === i ? null : i) : state === 'active' && viewing !== null ? () => setViewing(null) : undefined,
      }
    }),
    { title: 'Binding the book', detail: done ? 'Contents, page numbers, last page' : undefined, state: done ? 'done' : phase.kind === 'bind' ? 'active' : 'pending' },
  ]

  const shown = viewing !== null ? chapters[viewing] : currentChapter >= 0 ? chapters[currentChapter] : done ? chapters[0] : null
  const shownWords = viewing !== null || done ? Infinity : shown ? words : 0

  const activity = done
    ? `All ${chapters.length} chapters written`
    : phase.kind === 'brief'
      ? 'Reading your brief'
      : phase.kind === 'cover'
        ? (draft.direction === 'own' && draft.coverImage ? 'Placing your cover' : 'Designing your cover')
        : phase.kind === 'bind'
          ? 'Binding the book'
          : `Writing chapter ${currentChapter + 1} of ${chapters.length}`

  return (
    <Shell step={3} wide>
      <div className="build">
        <aside className="build__rail">
          <PageHead title={done ? 'Ready to review' : 'Writing your book'} />
          <BuildRail stages={stages} />
          {(done || currentChapter > 0) && <p className="hint build__rail-hint">{done ? 'Click a chapter to jump to it.' : 'Click a finished chapter to read it while the rest is written.'}</p>}
        </aside>

        <section className="build__desk" aria-live="polite">
          <div className="build__status">
            <div className="build__status-row">
              <span className="build__activity">{activity}</span>
              <span className="t-small t-muted">{done ? `${allWords.toLocaleString()} words` : `${progress}% · about ${secondsLeft}s left`}</span>
            </div>
            <div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Book progress">
              <div className="progress__bar" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {failed && (
            <Message
              tone="error"
              title={`Chapter ${currentChapter + 1} didn't finish`}
              action={
                <Button size="sm" iconLeft={<IconRefresh size={14} />} onClick={() => setFailed(false)}>
                  Try again now
                </Button>
              }
            >
              Nothing is lost. We'll retry this chapter on its own in a few seconds.
            </Message>
          )}

          <div className="build__stage">
            <div className="build__cover">
              {phase.kind === 'brief' ? (
                <div className="blank-book" aria-hidden>
                  <span>Cover comes next</span>
                </div>
              ) : (
                <div className={`cover-draw ${phase.kind === 'cover' ? 'cover-draw--on' : ''} ${draft.built && step === phases.length - 1 ? 'cover-draw--still' : ''}`}>
                  <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} image={draft.coverImage} width="100%" />
                </div>
              )}
              {phase.kind === 'cover' && <p className="build__cover-note">{draft.direction === 'own' && draft.coverImage ? 'Placing your cover…' : 'Drawing the cover from your topic…'}</p>}
              {done && (
                <div className="stack-3" style={{ marginTop: 'var(--space-5)' }}>
                  <Button variant="primary" size="lg" iconRight={<IconArrowRight size={18} />} onClick={() => navigate('/book')}>
                    Review your book
                  </Button>
                </div>
              )}
            </div>

            <div className="build__page-wrap">
              {done ? (
                <div className="book-page build__page" ref={pageRef} onScroll={onPageScroll}>
                  {chapters.map((c) => (
                    <section key={c.item.id} className="build__chapter" data-chapter={c.index}>
                      <div className="t-eyebrow book-page__eyebrow">Chapter {c.index + 1}</div>
                      <h2 className="book-page__title">{c.item.title}</h2>
                      <div className="book-page__body">
                        <StreamingSections sections={c.sections} words={Infinity} />
                      </div>
                    </section>
                  ))}
                </div>
              ) : shown ? (
                <div className="book-page build__page" ref={pageRef}>
                  <div className="t-eyebrow book-page__eyebrow">Chapter {shown.index + 1}</div>
                  <h2 className="book-page__title">{shown.item.title}</h2>
                  <div className={`book-page__body ${shownWords !== Infinity ? 'is-streaming' : ''}`}>
                    <StreamingSections sections={shown.sections} words={shownWords} />
                  </div>
                </div>
              ) : (
                <div className="book-page build__page build__page--empty">
                  <p className="t-muted">Chapters appear here as they are written.</p>
                </div>
              )}
              {viewing !== null && !done && (
                <div className="build__viewing">
                  <span className="t-small t-secondary">You're reading chapter {viewing + 1}. Writing continues in the background.</span>
                  <Button size="sm" variant="secondary" onClick={() => setViewing(null)}>
                    Back to live writing
                  </Button>
                </div>
              )}
            </div>
          </div>

          {!done && (
            <div className="build__footer">
              <Button variant="ghost" size="sm" onClick={() => setCancel(true)}>
                Stop and edit the outline
              </Button>
              <Button variant="ghost" size="sm" iconLeft={<IconPlayerTrackNext size={14} />} onClick={() => setStep(phases.length - 1)}>
                Skip the wait
              </Button>
            </div>
          )}
        </section>
      </div>

      <Dialog open={cancel} onClose={() => setCancel(false)} title="Stop writing?">
        <p className="t-secondary" style={{ marginBottom: 'var(--space-5)' }}>
          Your brief, title, cover and outline stay as they are. You can change the outline and press Write again.
        </p>
        <div className="row-end">
          <Button variant="ghost" onClick={() => setCancel(false)}>
            Keep writing
          </Button>
          <Button variant="primary" onClick={() => navigate('/outline')}>
            Stop and edit outline
          </Button>
        </div>
      </Dialog>
    </Shell>
  )
}
