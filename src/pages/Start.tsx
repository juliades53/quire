import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowRight } from '@tabler/icons-react'
import { Shell } from '../components/Shell'
import { Button, Chip, Dialog } from '../components/ui'
import { Cover } from '../components/Cover'
import { sampleBooks } from '../data/themes'
import { checkIdea, matchBook } from '../data/books'
import { useDraft } from '../state/draft'
import './start.css'

const examples = [
  { id: 'morning', label: 'Morning routine for parents', idea: 'A calm morning routine for busy parents', kind: 'Lead magnet for a coach' },
  { id: 'pricing', label: 'Pricing for freelancers', idea: 'How new freelancers can set their rates', kind: 'A guide to sell' },
  { id: 'kitchen', label: 'Family recipes', idea: "Our family recipes from Nana's kitchen", kind: 'A gift for the family' },
]

export default function Start() {
  const { draft, startFromIdea } = useDraft()
  const navigate = useNavigate()
  const [idea, setIdea] = useState('')
  const [error, setError] = useState('')
  const [replace, setReplace] = useState<string | null>(null)
  const [far, setFar] = useState<string | null>(null)
  const hasDraft = Boolean(draft.idea)

  const begin = (value: string) => {
    startFromIdea(value.trim())
    navigate('/brief')
  }

  const proceed = (value: string) => {
    if (hasDraft) setReplace(value)
    else begin(value)
  }

  const submit = (value: string) => {
    const check = checkIdea(value)
    if (!check.ok) {
      setError(check.message)
      return
    }
    if (!matchBook(value).close) {
      setFar(value.trim())
      return
    }
    proceed(value)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    submit(idea)
  }

  return (
    <Shell wide home>
      <section className="hero">
        <div className="hero__text">
          <h1 className="t-display hero__title">Turn an idea into a book</h1>
          <p className="hero__lead">Describe it in one sentence. Quire writes it, designs the cover and gets it ready to share.</p>

          <form className="idea" onSubmit={onSubmit} noValidate>
            <label htmlFor="idea" className="sr-only">
              What is your book about?
            </label>
            <div className={`idea__box ${error ? 'idea__box--error' : ''}`}>
              <input
                id="idea"
                className="idea__input"
                value={idea}
                maxLength={200}
                autoComplete="off"
                placeholder="What is your book about?"
                aria-invalid={Boolean(error) || undefined}
                aria-describedby={error ? 'idea-error' : undefined}
                onChange={(e) => {
                  setIdea(e.target.value)
                  if (error) setError('')
                  if (far) setFar(null)
                }}
              />
              <Button variant="primary" size="lg" type="submit" iconRight={<IconArrowRight size={18} />}>
                Start
              </Button>
            </div>
            {error && (
              <div id="idea-error" className="idea__error" role="alert">
                {error}
              </div>
            )}
          </form>

          {far ? (
            <div className="far" role="status">
              <p className="far__text">
                In this prototype the writing is simulated, so Quire can&rsquo;t write about &ldquo;{far}&rdquo; yet. Pick one of the sample books to see the whole flow:
              </p>
              <div className="far__books">
                {examples.map((ex) => {
                  const b = sampleBooks.find((x) => x.id === ex.id)!
                  return (
                    <button key={ex.id} type="button" className="far__book" onClick={() => proceed(ex.idea)}>
                      <Cover title={b.title} subtitle={b.subtitle} author={b.author} theme={b.theme} direction="motif" width={36} />
                      <span className="far__meta">
                        <span className="far__title">{b.title}</span>
                        <span className="far__kind">{ex.kind}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
              <button type="button" className="far__anyway" onClick={() => proceed(far)}>
                Continue with my idea anyway
              </button>
            </div>
          ) : (
            <div className="idea__examples">
              {examples.map((ex) => (
                <Chip key={ex.label} onClick={() => submit(ex.idea)}>
                  {ex.label}
                </Chip>
              ))}
            </div>
          )}

          <ol className="how">
            <li>
              <span className="how__num">1</span>Answer a few questions
            </li>
            <li>
              <span className="how__num">2</span>Quire writes and designs it
            </li>
            <li>
              <span className="how__num">3</span>Download or share
            </li>
          </ol>
          <p className="how__note">About three minutes. Your first book is free.</p>

          {hasDraft && (
            <button type="button" className="resume" onClick={() => navigate(draft.built ? '/book' : '/brief')}>
              <span className="t-small t-muted">Continue</span>
              <span className="resume__title">{draft.title || draft.topic}</span>
              <IconArrowRight size={16} aria-hidden />
            </button>
          )}
        </div>

        <div className="hero__books" aria-hidden>
          {sampleBooks.map((b, i) => (
            <div key={b.id} className={`hero__book hero__book--${i}`}>
              <Cover title={b.title} subtitle={b.subtitle} author={b.author} theme={b.theme} direction="motif" width="100%" />
            </div>
          ))}
        </div>
      </section>

      <Dialog open={replace !== null} onClose={() => setReplace(null)} title="Start a new book?">
        <p className="t-secondary" style={{ marginBottom: 'var(--space-5)' }}>
          This replaces &ldquo;{draft.title || draft.topic}&rdquo;, the book you have in progress in this browser.
        </p>
        <div className="row-end">
          <Button variant="ghost" onClick={() => setReplace(null)}>
            Keep it
          </Button>
          <Button variant="primary" onClick={() => replace && begin(replace)}>
            Start new book
          </Button>
        </div>
      </Dialog>
    </Shell>
  )
}
