import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IconArrowLeft,
  IconBrandLinkedin,
  IconBrandX,
  IconCheck,
  IconCopy,
  IconDownload,
  IconExternalLink,
  IconLink,
  IconMail,
  IconPhoto,
} from '@tabler/icons-react'
import { ActionBar, Shell } from '../components/Shell'
import { Button, Message, Toggle } from '../components/ui'
import { Cover } from '../components/Cover'
import { SignInDialog } from '../components/SignIn'
import { books } from '../data/books'
import { buildBook, closingLine } from '../data/assemble'
import { downloadCoverPng, downloadEpub, slugify } from '../data/export'
import { bookSize } from '../data/purpose'
import { useDraft } from '../state/draft'
import { RequireDraft } from './guards'
import './finish.css'

type Pending = 'pdf' | 'epub' | 'publish' | 'png' | null

export default function Finish() {
  return (
    <RequireDraft built>
      <FinishBook />
    </RequireDraft>
  )
}

function FinishBook() {
  const { draft, update } = useDraft()
  const navigate = useNavigate()
  const book = books[draft.bookId]
  const chapters = useMemo(() => buildBook(draft), [draft])
  const coverRef = useRef<HTMLDivElement>(null)
  const [pending, setPending] = useState<Pending>(null)
  const [signIn, setSignIn] = useState(false)
  const [busy, setBusy] = useState<Pending>(null)
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [copied, setCopied] = useState<string | null>(null)
  const [error, setError] = useState('')
  const size = bookSize(chapters.length)
  const [slug] = useState(() => draft.slug || `${slugify(draft.title)}-${Math.random().toString(36).slice(2, 6)}`)
  const link = `${window.location.origin}${window.location.pathname}#/read/${slug}`
  const isSell = draft.purpose === 'sell'
  const editedCount = Object.keys(draft.edits).length
  const mainAction: 'download' | 'publish' = draft.purpose === 'list' ? 'publish' : 'download'
  const formats: { id: 'pdf' | 'epub'; label: string }[] = isSell
    ? [
        { id: 'epub', label: 'Download EPUB' },
        { id: 'pdf', label: 'PDF' },
      ]
    : [
        { id: 'pdf', label: 'Download PDF' },
        { id: 'epub', label: 'EPUB' },
      ]
  const coverSvg = () => coverRef.current?.querySelector('svg') ?? null

  const run = async (what: Exclude<Pending, null>, authed = draft.signedIn) => {
    setError('')
    if (!authed) {
      setPending(what)
      setSignIn(true)
      return
    }
    setBusy(what)
    try {
      if (what === 'pdf') {
        window.open(`${window.location.pathname}#/print`, '_blank')
      } else if (what === 'epub') {
        await downloadEpub(draft, chapters, closingLine(draft), coverSvg())
      } else if (what === 'png') {
        const svg = coverSvg()
        if (svg) await downloadCoverPng(svg, draft)
      } else if (what === 'publish') {
        await new Promise((r) => setTimeout(r, 900))
        update({ published: true, slug })
      }
      setDone((d) => ({ ...d, [what]: true }))
    } catch {
      setError('That download did not finish. Try again; your book is safe.')
    } finally {
      setBusy(null)
    }
  }

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 1800)
    } catch {
      setError('Copy is blocked in this browser. Select the text and copy it by hand.')
    }
  }

  const shareText = encodeURIComponent(`${draft.title}: ${draft.subtitle}`)
  const shareUrl = encodeURIComponent(link)

  return (
    <Shell step={5}>
      <div className="finish">
        <div className="finish__stage" ref={coverRef}>
          <div className="finish__cover">
            <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} image={draft.coverImage} width="100%" />
          </div>
          <p className="finish__meta">
            {chapters.length} chapters · about {size.pages} pages
            <br />
            {editedCount ? `${editedCount} ${editedCount === 1 ? 'section' : 'sections'} changed by you` : 'Written from your brief'}
          </p>
        </div>

        <div className="finish__body">
          <div className="page-head">
            <h1 className="t-h1">Your book is ready</h1>
          </div>

          {error && (
            <Message tone="error" title="Something went wrong">
              {error}
            </Message>
          )}

          <section className="finish__section">
            <h2 className="t-h3">Download</h2>
            <div className="row">
              {formats.map((f, i) => (
                <Button
                  key={f.id}
                  variant={i === 0 && mainAction === 'download' ? 'primary' : 'secondary'}
                  size="lg"
                  loading={busy === f.id}
                  disabled={busy !== null && busy !== f.id}
                  iconLeft={done[f.id] ? <IconCheck size={18} /> : <IconDownload size={18} />}
                  onClick={() => run(f.id)}
                >
                  {f.label}
                </Button>
              ))}
            </div>
            <p className="hint">{draft.signedIn ? (isSell ? 'EPUB is what Kindle and Apple Books ask for.' : 'PDF opens the print dialog: choose Save as PDF.') : "Free. You'll sign in first, so the book is saved."}</p>
          </section>

          <section className="finish__section">
            <div className="finish__head">
              <h2 className="t-h3">Share a reading link</h2>
              <p className="t-small t-secondary">A page anyone can open on a phone or laptop.</p>
            </div>
            <Toggle
              label="Ask for an email before reading"
              hint={draft.purpose === 'list' ? 'Readers leave their email to open the book.' : undefined}
              checked={draft.gate}
              onChange={(gate) => update({ gate })}
            />
            {!draft.published ? (
              <div className="row">
                <Button variant={mainAction === 'publish' ? 'primary' : 'secondary'} size="lg" loading={busy === 'publish'} iconLeft={<IconLink size={18} />} onClick={() => run('publish')}>
                  Publish link
                </Button>
              </div>
            ) : (
            <div className="published fade-in">
              <div className="link-box">
                <input className="link-box__input" readOnly value={link} aria-label="Reading link" onFocus={(e) => e.target.select()} />
                <Button size="sm" iconLeft={copied === 'link' ? <IconCheck size={14} /> : <IconCopy size={14} />} onClick={() => copy(link, 'link')}>
                  {copied === 'link' ? 'Copied' : 'Copy'}
                </Button>
              </div>
              <div className="row">
                <a className="btn btn--secondary btn--sm" href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer">
                  <IconBrandLinkedin size={16} /> LinkedIn
                </a>
                <a className="btn btn--secondary btn--sm" href={`https://x.com/intent/post?text=${shareText}&url=${shareUrl}`} target="_blank" rel="noreferrer">
                  <IconBrandX size={16} /> X
                </a>
                <a className="btn btn--secondary btn--sm" href={`mailto:?subject=${shareText}&body=${shareUrl}`}>
                  <IconMail size={16} /> Email
                </a>
                <a className="btn btn--ghost btn--sm" href={link} target="_blank" rel="noreferrer">
                  <IconExternalLink size={16} /> Open reader page
                </a>
              </div>
              <div className="published__preview">
              <div className="social-card">
                <div className="social-card__img" style={{ background: book.theme.bg }}>
                  <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} image={draft.coverImage} width={88} />
                </div>
                <div className="social-card__text">
                  <div className="t-caption">{window.location.host}</div>
                  <div className="t-small" style={{ fontWeight: 600 }}>{draft.title}</div>
                  <div className="t-caption">{draft.subtitle || `A book by ${draft.author}`}</div>
                </div>
              </div>
              <p className="hint">How the link looks when you post it.</p>
              </div>
            </div>
            )}
          </section>

          {isSell && (
            <section className="finish__section">
              <div className="finish__head">
                <h2 className="t-h3">Store kit</h2>
                <p className="t-small t-secondary">For Amazon, Apple Books and Gumroad.</p>
              </div>
              <p className="store-blurb">{book.storeBlurb}</p>
              <div className="row">
                <Button iconLeft={copied === 'blurb' ? <IconCheck size={16} /> : <IconCopy size={16} />} onClick={() => copy(book.storeBlurb, 'blurb')}>
                  {copied === 'blurb' ? 'Copied' : 'Copy description'}
                </Button>
                <Button iconLeft={<IconPhoto size={16} />} onClick={() => run('png')} loading={busy === 'png'}>
                  Download cover (PNG)
                </Button>
              </div>
              <p className="hint">
                Amazon asks if AI wrote the text. If you rewrote it yourself, you don&rsquo;t need to say so.{' '}
                <a href="https://kdp.amazon.com/help/topic/G200672390" target="_blank" rel="noreferrer">
                  KDP guidelines
                </a>
              </p>
            </section>
          )}
        </div>
      </div>

      <SignInDialog
        open={signIn}
        onClose={() => setSignIn(false)}
        reason={pending === 'publish' ? 'Sign in to publish the link, so you can update the book and see who signed up.' : 'Sign in to download, so you can come back and edit the book later.'}
        onDone={() => {
          setSignIn(false)
          const what = pending
          setPending(null)
          if (what) setTimeout(() => run(what, true), 50)
        }}
      />

      <ActionBar
        note={
          <Button variant="ghost" iconLeft={<IconArrowLeft size={16} />} onClick={() => navigate('/book')}>
            Back to editing
          </Button>
        }
      >
        <Button onClick={() => navigate('/')}>Done</Button>
      </ActionBar>
    </Shell>
  )
}
