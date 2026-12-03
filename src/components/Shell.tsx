import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconCheck } from '@tabler/icons-react'
import { Button, Logo } from './ui'
import { SignInDialog } from './SignIn'
import { useDraft } from '../state/draft'

const phases = ['Plan', 'Write', 'Share']

function phaseOf(step: number) {
  if (step <= 2) return 0
  if (step <= 4) return 1
  return 2
}

export function Phases({ current }: { current: number }) {
  return (
    <ol className="phases" aria-label="Progress">
      {phases.map((p, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li key={p} className={`phases__item phases__item--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="phases__dot" aria-hidden>
              {state === 'done' ? <IconCheck size={11} stroke={3} /> : null}
            </span>
            {p}
          </li>
        )
      })}
    </ol>
  )
}

function SavedFlash() {
  const { draft } = useDraft()
  const [on, setOn] = useState(false)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setOn(true)
    const t = setTimeout(() => setOn(false), 1400)
    return () => clearTimeout(t)
  }, [draft.updatedAt])
  return (
    <span className={`saved-flash ${on ? 'saved-flash--on' : ''}`} aria-live="polite">
      {on ? 'Saved' : ''}
    </span>
  )
}

function useOutside(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])
  return ref
}

function PrototypeNote() {
  const [open, setOpen] = useState(false)
  const ref = useOutside(open, () => setOpen(false))
  return (
    <div className="proto" ref={ref}>
      <button type="button" className="proto__badge" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Prototype
      </button>
      {open && (
        <div className="proto__panel" role="dialog" aria-label="About this prototype">
          <div className="t-h3">About this prototype</div>
          <p className="t-small t-secondary">Made by Julia Kryshyna for the Contrast UX design task. What is simulated:</p>
          <ul>
            <li>AI writing: three sample books, written in full. Chapters you add yourself show a note.</li>
            <li>Sign-in and publishing: no real account or server.</li>
            <li>Chapter 4 fails once per session to show the error state.</li>
            <li>On the writing screen, Skip the wait jumps to the end.</li>
          </ul>
          <p className="t-small t-secondary">PDF, EPUB and the cover image are real files.</p>
          <div className="proto__links">
            <a href="https://github.com/juliades53/quire#how-i-worked-with-ai" target="_blank" rel="noreferrer">
              Process and AI
            </a>
            <a href="https://github.com/juliades53/quire/blob/main/docs/research.md" target="_blank" rel="noreferrer">
              Research
            </a>
            <a href="#/design-system">Design system</a>
            <a href="https://github.com/juliades53/quire" target="_blank" rel="noreferrer">
              Code
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

function Account() {
  const { draft, update } = useDraft()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const menuRef = useOutside(menu, () => setMenu(false))
  if (!draft.signedIn) {
    return (
      <>
        <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
          Sign in
        </Button>
        <SignInDialog open={open} onClose={() => setOpen(false)} onDone={() => setOpen(false)} title="Sign in to Quire" reason="Keep your books in one place and open them on any device." note="New here? The same buttons create a free account." />
      </>
    )
  }
  const initial = (draft.author || 'You').trim().charAt(0).toUpperCase()
  return (
    <div className="account" ref={menuRef}>
      <button type="button" className="account__avatar" aria-label="Account" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
        {initial}
      </button>
      {menu && (
        <div className="account__menu" role="menu">
          <div className="t-small t-muted account__menu-note">Signed in</div>
          <button
            type="button"
            role="menuitem"
            className="account__item"
            onClick={() => {
              update({ signedIn: false })
              setMenu(false)
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}

export function Shell({ children, step, wide = false, home = false }: { children: ReactNode; step?: number; wide?: boolean; home?: boolean }) {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="app">
      <header className={`topbar ${scrolled ? 'topbar--scrolled' : ''}`}>
        <Link to="/" aria-label="Quire home" style={{ textDecoration: 'none' }}>
          <Logo />
        </Link>
        {step !== undefined ? <Phases current={phaseOf(step)} /> : <span />}
        <div className="topbar__right">
          {step !== undefined && <SavedFlash />}
          <PrototypeNote />
          <Account />
        </div>
      </header>
      <main className={`main ${wide ? 'main--wide' : ''} ${home ? 'main--home' : ''}`}>{children}</main>
    </div>
  )
}

export function PageHead({ title, lead, children }: { eyebrow?: string; title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <div className="page-head">
      <h1 className="t-h1">{title}</h1>
      {lead && <p className="page-head__lead">{lead}</p>}
      {children}
    </div>
  )
}

export function ActionBar({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="action-bar">
      <div className="action-bar__inner">
        <div className="action-bar__note">{note}</div>
        <div className="action-bar__buttons">{children}</div>
      </div>
    </div>
  )
}
