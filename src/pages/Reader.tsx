import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { IconArrowRight, IconLock } from '@tabler/icons-react'
import { Button, Field, Logo } from '../components/ui'
import { Cover } from '../components/Cover'
import { BlockView } from '../components/BookBlocks'
import { books, defaultOutline } from '../data/books'
import { buildBook, closingLine } from '../data/assemble'
import type { Draft } from '../data/types'
import { emptyDraft, useDraft } from '../state/draft'
import './reader.css'

const demoDraft: Draft = {
  ...emptyDraft,
  idea: 'A calm morning routine for busy parents',
  topic: 'A calm morning routine for busy parents',
  audience: 'Busy parents with young kids',
  purpose: 'list',
  bookId: 'morning',
  title: books.morning.titleIdeas[0].title,
  subtitle: books.morning.titleIdeas[0].subtitle,
  author: books.morning.sampleAuthor,
  outline: defaultOutline('morning', 'list'),
  built: true,
  gate: true,
}

const UNLOCK = 'quire-reader-unlocked'

export default function Reader() {
  const { draft: local } = useDraft()
  const draft = local.built ? local : demoDraft
  const book = books[draft.bookId]
  const chapters = useMemo(() => buildBook(draft), [draft])
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(UNLOCK) === '1'
    } catch {
      return false
    }
  })
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const locked = draft.gate && !unlocked

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Check your email address. It looks incomplete.')
      return
    }
    try {
      sessionStorage.setItem(UNLOCK, '1')
    } catch {
      setUnlocked(true)
    }
    setUnlocked(true)
  }

  return (
    <div className="reader">
      <header className="reader__bar">
        <span className="t-small t-muted">
          {draft.title} · {draft.author}
        </span>
        <Link to="/" className="reader__made">
          Made with <Logo />
        </Link>
      </header>

      <section className="reader__hero" style={{ background: book.theme.bg, color: book.theme.onBg }}>
        <div className="reader__hero-inner">
          <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} image={draft.coverImage} width={240} />
          <div className="reader__hero-text">
            <h1 className="reader__title">{draft.title}</h1>
            {draft.subtitle && <p className="reader__subtitle">{draft.subtitle}</p>}
            <p className="reader__by">by {draft.author} · {chapters.length} chapters</p>
            {locked ? (
              <form className="gate" onSubmit={submit} noValidate>
                <div className="gate__head">
                  <IconLock size={16} aria-hidden /> Free to read. Leave your email to open the book.
                </div>
                <div className="gate__row">
                  <Field label="Your email" value={email} onChange={(v) => { setEmail(v); if (error) setError('') }} placeholder="you@example.com" error={error} type="email" autoComplete="email" />
                  <Button variant="primary" size="lg" type="submit" iconRight={<IconArrowRight size={18} />}>
                    Read the book
                  </Button>
                </div>
                <p className="gate__note">{draft.author} will get your email. No spam, unsubscribe any time.</p>
              </form>
            ) : (
              <a className="btn btn--primary btn--lg" href="#start-reading" onClick={(e) => { e.preventDefault(); document.getElementById('contents')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Start reading
              </a>
            )}
          </div>
        </div>
      </section>

      {locked && (
        <main className="reader__book">
          <nav className="reader__toc reader__toc--locked">
            <div className="t-eyebrow">Inside the book</div>
            <ol>
              {chapters.map((c) => (
                <li key={c.item.id}>{c.item.title}</li>
              ))}
            </ol>
          </nav>
        </main>
      )}

      {!locked && (
        <main className="reader__book">
          <nav id="contents" className="reader__toc">
            <div className="t-eyebrow">Contents</div>
            <ol>
              {chapters.map((c) => (
                <li key={c.item.id}>
                  <a href={`#ch-${c.index + 1}`} onClick={(e) => { e.preventDefault(); document.getElementById(`ch-${c.index + 1}`)?.scrollIntoView({ behavior: 'smooth' }) }}>
                    {c.item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {chapters.map((c) => (
            <article key={c.item.id} id={`ch-${c.index + 1}`} className="reader__chapter book-page__body">
              <div className="t-eyebrow">Chapter {c.index + 1}</div>
              <h2 className="book-page__title">{c.item.title}</h2>
              {c.sections.map((s) => (
                <div key={s.id}>
                  {s.heading && <h3>{s.heading}</h3>}
                  {s.blocks.map((b, i) => (
                    <BlockView key={i} block={b} />
                  ))}
                </div>
              ))}
            </article>
          ))}
          <footer className="reader__end">
            <p className="reader__closing">{closingLine(draft)}</p>
            <p className="t-muted">— {draft.author}</p>
            <div className="reader__cta">
              <span className="t-small t-secondary">This book was made with Quire in a few minutes.</span>
              <Link to="/" className="btn btn--secondary btn--sm">
                Make your own book
              </Link>
            </div>
          </footer>
        </main>
      )}
    </div>
  )
}
