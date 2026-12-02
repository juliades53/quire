import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { IconCircleCheck } from '@tabler/icons-react'
import { Button, Dialog, Logo, Stepper } from './ui'
import { useDraft } from '../state/draft'

export const flowSteps = [
  { path: '/brief', label: 'Brief' },
  { path: '/title', label: 'Title and look' },
  { path: '/outline', label: 'Outline' },
  { path: '/build', label: 'Write' },
  { path: '/book', label: 'Review' },
  { path: '/finish', label: 'Share' },
]

function SavedNote() {
  const { draft } = useDraft()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!draft.updatedAt) return
    setVisible(true)
    const t = setTimeout(() => setVisible(false), 1600)
    return () => clearTimeout(t)
  }, [draft.updatedAt])
  return (
    <span className={`saved-note ${visible ? 'saved-note--on' : ''}`} aria-live="polite">
      <IconCircleCheck size={16} aria-hidden />
      {visible ? 'Saved' : 'Saved in this browser'}
    </span>
  )
}

export function Shell({ children, step, wide = false }: { children: ReactNode; step?: number; wide?: boolean }) {
  const { reset } = useDraft()
  const navigate = useNavigate()
  const location = useLocation()
  const [confirm, setConfirm] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" aria-label="Quire home" style={{ textDecoration: 'none' }}>
          <Logo />
        </Link>
        {step !== undefined && (
          <div className="topbar__steps">
            <Stepper steps={flowSteps.map((s) => s.label)} current={step} />
          </div>
        )}
        <div className="topbar__right">
          {step !== undefined && (
            <>
              <SavedNote />
              <Button variant="ghost" size="sm" onClick={() => setConfirm(true)}>
                Start over
              </Button>
            </>
          )}
        </div>
      </header>
      <main className={`main ${wide ? 'main--wide' : ''}`}>{children}</main>
      <Dialog open={confirm} onClose={() => setConfirm(false)} title="Start a new book?">
        <p className="t-secondary" style={{ marginBottom: 'var(--space-5)' }}>
          This clears the book you are working on in this browser.
        </p>
        <div className="row-end">
          <Button variant="ghost" onClick={() => setConfirm(false)}>
            Keep working
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              reset()
              setConfirm(false)
              navigate('/')
            }}
          >
            Start over
          </Button>
        </div>
      </Dialog>
    </div>
  )
}

export function PageHead({ eyebrow, title, lead, children }: { eyebrow?: string; title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <div className="page-head">
      {eyebrow && <div className="t-eyebrow">{eyebrow}</div>}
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
