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
  IconFileTypePdf,
  IconLink,
  IconMail,
  IconPhoto,
  IconBook,
} from '@tabler/icons-react'
import { ActionBar, PageHead, Shell } from '../components/Shell'
import { Button, Card, Message, Toggle } from '../components/ui'
import { Cover } from '../components/Cover'
import { SignInDialog } from '../components/SignIn'
import { books } from '../data/books'
import { buildBook, closingLine } from '../data/assemble'
import { downloadCoverPng, downloadEpub, slugify } from '../data/export'
import { bookSize, purposeInfo } from '../data/purpose'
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
      <PageHead eyebrow="Step 6 of 6" title="Your book is ready" lead={`${chapters.length} chapters, about ${size.pages} pages. Download it, share a link, or both.`} />

      {error && (
        <div style={{ marginBottom: 'var(--space-5)' }}>
          <Message tone="error" title="Something went wrong">
            {error}
          </Message>
        </div>
      )}

      <div className="finish">
        <div className="finish__cover" ref={coverRef}>
          <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} width="100%" />
          <div className="stack-3" style={{ marginTop: 'var(--space-5)' }}>
            <div className="t-small" style={{ fontWeight: 600 }}>{draft.title}</div>
            <div className="t-small t-secondary">by {draft.author}</div>
            <ul className="check-list">
              <li>{chapters.length} chapters, contents page</li>
              <li>Last page: {purposeInfo[draft.purpose].label.toLowerCase()}</li>
              <li>{Object.keys(draft.edits).length ? `${Object.keys(draft.edits).length} sections rewritten by you` : 'Written from your brief'}</li>
            </ul>
            <Button variant="ghost" size="sm" iconLeft={<IconArrowLeft size={14} />} onClick={() => navigate('/book')}>
              Back to editing
            </Button>
          </div>
        </div>

        <div className="stack-5">
          <Card>
            <div className="finish__card-head">
              <IconDownload size={20} aria-hidden />
              <div>
                <div className="t-h3">Download</div>
                <p className="t-small t-secondary">{isSell ? 'EPUB is what Kindle and Apple Books ask for. PDF works everywhere else.' : 'PDF opens on any device and prints well.'}</p>
              </div>
            </div>
            <div className="finish__downloads">
              <button type="button" className={`dl ${!isSell ? 'dl--main' : ''}`} onClick={() => run('pdf')} disabled={busy !== null}>
                <IconFileTypePdf size={26} aria-hidden />
                <span>
                  <span className="dl__name">PDF</span>
                  <span className="dl__note">Opens the print dialog: choose Save as PDF</span>
                </span>
                {done.pdf ? <IconCheck size={18} className="dl__done" /> : busy === 'pdf' ? <span className="btn__spinner" /> : null}
              </button>
              <button type="button" className={`dl ${isSell ? 'dl--main' : ''}`} onClick={() => run('epub')} disabled={busy !== null}>
                <IconBook size={26} aria-hidden />
                <span>
                  <span className="dl__name">EPUB</span>
                  <span className="dl__note">For Kindle, Apple Books and e-readers</span>
                </span>
                {done.epub ? <IconCheck size={18} className="dl__done" /> : busy === 'epub' ? <span className="btn__spinner" /> : null}
              </button>
            </div>
            {!draft.signedIn && <p className="hint" style={{ marginTop: 'var(--space-3)' }}>Free. We'll ask you to sign in so your book is kept safe.</p>}
          </Card>

          <Card>
            <div className="finish__card-head">
              <IconLink size={20} aria-hidden />
              <div>
                <div className="t-h3">Share a reading link</div>
                <p className="t-small t-secondary">A clean page anyone can read on phone or laptop. You can update the book later and the link stays the same.</p>
              </div>
            </div>
            <div className="stack-5">
              <Toggle
                label="Ask for an email before reading"
                hint={draft.purpose === 'list' ? 'On for lead magnets. Readers leave their email to open the book.' : 'Turn on to collect emails from readers.'}
                checked={draft.gate}
                onChange={(gate) => update({ gate })}
              />
              {!draft.published ? (
                <Button variant={isSell ? 'secondary' : 'primary'} size="lg" loading={busy === 'publish'} iconLeft={<IconLink size={18} />} onClick={() => run('publish')}>
                  Publish link
                </Button>
              ) : (
                <div className="stack-3 fade-in">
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
                  <div className="social-card">
                    <div className="social-card__img" style={{ background: book.theme.bg }}>
                      <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} width={88} />
                    </div>
                    <div className="social-card__text">
                      <div className="t-caption">{window.location.host}</div>
                      <div className="t-small" style={{ fontWeight: 600 }}>{draft.title}</div>
                      <div className="t-caption">{draft.subtitle || `A book by ${draft.author}`}</div>
                    </div>
                  </div>
                  <p className="hint">How the link looks when you post it.</p>
                </div>
              )}
            </div>
          </Card>

          {isSell && (
            <Card>
              <div className="finish__card-head">
                <IconPhoto size={20} aria-hidden />
                <div>
                  <div className="t-h3">Store kit</div>
                  <p className="t-small t-secondary">What Gumroad, Amazon and Apple Books ask for when you list the book.</p>
                </div>
              </div>
              <div className="stack-5">
                <div>
                  <div className="label">Book description</div>
                  <p className="store-blurb">{book.storeBlurb}</p>
                  <Button size="sm" iconLeft={copied === 'blurb' ? <IconCheck size={14} /> : <IconCopy size={14} />} onClick={() => copy(book.storeBlurb, 'blurb')}>
                    {copied === 'blurb' ? 'Copied' : 'Copy description'}
                  </Button>
                </div>
                <Button iconLeft={<IconPhoto size={16} />} onClick={() => run('png')} loading={busy === 'png'}>
                  Download cover image (PNG, 1200 × 1800)
                </Button>
                <Message tone="warning" title="Selling on Amazon?">
                  Kindle Direct Publishing asks you to say whether text or images were generated by AI when you publish. If you rewrote the book yourself and only used AI to edit, you don't need to declare it.{' '}
                  <a href="https://kdp.amazon.com/help/topic/G200672390" target="_blank" rel="noreferrer">
                    KDP content guidelines
                  </a>
                </Message>
              </div>
            </Card>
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

      <ActionBar note={draft.signedIn ? 'Signed in. Your book is saved to your account.' : 'Saved in this browser.'}>
        <Button variant="ghost" onClick={() => navigate('/')}>
          Done
        </Button>
      </ActionBar>
    </Shell>
  )
}
