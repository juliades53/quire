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

function Phases({ current }: { current: number }) {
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

function Account() {
  const { draft, update } = useDraft()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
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
    <div className="account">
      <button type="button" className="account__avatar" aria-label="Account" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
        {initial}
      </button>
      {menu && (
        <div className="account__menu" role="menu">
          <div className="t-small t-muted account__menu-note">Signed in (prototype)</div>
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

export function ActionBar({ children, note, narrow = false }: { children: ReactNode; note?: ReactNode; narrow?: boolean }) {
  return (
    <div className={`action-bar ${narrow ? 'action-bar--narrow' : ''}`}>
      <div className="action-bar__inner">
        <div className="action-bar__note">{note}</div>
        <div className="action-bar__buttons">{children}</div>
      </div>
    </div>
  )
}
