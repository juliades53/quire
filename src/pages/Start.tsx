import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowRight, IconBook2, IconListDetails, IconSend } from '@tabler/icons-react'
import { Shell } from '../components/Shell'
import { Button, Chip } from '../components/ui'
import { Cover } from '../components/Cover'
import { sampleBooks } from '../data/themes'
import { checkIdea } from '../data/books'
import { useDraft } from '../state/draft'
import './start.css'

const examples = ['A calm morning routine for busy parents', 'How new freelancers can set their rates', "Our family recipes from Nana's kitchen"]

export default function Start() {
  const { draft, startFromIdea } = useDraft()
  const navigate = useNavigate()
  const [idea, setIdea] = useState('')
  const [error, setError] = useState('')
  const hasDraft = Boolean(draft.idea)

  const submit = (value: string) => {
    const check = checkIdea(value)
    if (!check.ok) {
      setError(check.message)
      return
    }
    startFromIdea(value.trim())
    navigate('/brief')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    submit(idea)
  }

  return (
    <Shell wide>
      <section className="hero">
        <div className="hero__text">
          <div className="t-eyebrow">AI ebook studio</div>
          <h1 className="t-display hero__title">Turn an idea into a book you're proud to share</h1>
          <p className="hero__lead">Describe it in one line. Quire drafts the chapters, designs the cover and binds it into a book you can download or share, in about two minutes.</p>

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
                aria-describedby="idea-help"
                onChange={(e) => {
                  setIdea(e.target.value)
                  if (error) setError('')
                }}
              />
              <Button variant="primary" size="lg" type="submit" iconRight={<IconArrowRight size={18} />}>
                Start my book
              </Button>
            </div>
            <div id="idea-help" className={error ? 'idea__error' : 'idea__help'} role={error ? 'alert' : undefined}>
              {error || 'Free to try. No account until you want to keep your book.'}
            </div>
          </form>

          <div className="idea__examples">
            <span className="t-small t-muted">Or try</span>
            {examples.map((ex) => (
              <Chip key={ex} onClick={() => submit(ex)}>
                {ex}
              </Chip>
            ))}
          </div>

          {hasDraft && (
            <div className="resume">
              <span className="t-small">
                You have a book in progress: <strong>{draft.title || draft.topic}</strong>
              </span>
              <Button size="sm" onClick={() => navigate(draft.built ? '/book' : '/brief')}>
                Continue it
              </Button>
            </div>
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

      <section className="how">
        {[
          { icon: <IconListDetails size={22} />, title: 'Describe it', text: 'Who it is for, what it is for, and the one story only you can tell.' },
          { icon: <IconBook2 size={22} />, title: 'Shape it', text: 'Pick a title and a cover, change the chapters before a word is written.' },
          { icon: <IconSend size={22} />, title: 'Share it', text: 'Watch it being written, fix what you want, then download or share a link.' },
        ].map((s, i) => (
          <div key={s.title} className="how__step">
            <div className="how__icon">{s.icon}</div>
            <div className="t-caption">Step {i + 1}</div>
            <div className="t-h3">{s.title}</div>
            <p className="t-small t-secondary">{s.text}</p>
          </div>
        ))}
      </section>
    </Shell>
  )
}
