import { createPortal } from 'react-dom'
import { useEffect, useId, type ButtonHTMLAttributes, type ReactNode } from 'react'
import {
  IconAlertTriangle,
  IconCheck,
  IconCircleCheck,
  IconExclamationCircle,
  IconInfoCircle,
} from '@tabler/icons-react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  iconLeft?: ReactNode
  iconRight?: ReactNode
}

export function Button({
  variant = 'secondary',
  size = 'md',
  loading = false,
  iconLeft,
  iconRight,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`btn btn--${variant} btn--${size} ${className}`}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="btn__spinner" aria-hidden /> : iconLeft}
      {children}
      {!loading && iconRight}
    </button>
  )
}

type FieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  hint?: string
  error?: string
  optional?: boolean
  multiline?: boolean
  maxLength?: number
  autoFocus?: boolean
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  optional,
  multiline,
  maxLength,
  autoFocus,
}: FieldProps) {
  const id = useId()
  const describedBy = `${id}-foot`
  const common = {
    id,
    className: 'field__control',
    value,
    placeholder,
    maxLength,
    autoFocus,
    'aria-invalid': Boolean(error) || undefined,
    'aria-describedby': describedBy,
  }
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label} {optional && <span className="field__optional">(optional)</span>}
      </label>
      {multiline ? (
        <textarea {...common} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...common} onChange={(e) => onChange(e.target.value)} />
      )}
      {(hint || error || (maxLength && value.length > maxLength * 0.8)) && (
        <div className="field__foot" id={describedBy}>
          <span className={error ? 'field__error' : undefined}>{error ?? hint}</span>
          {maxLength && value.length > maxLength * 0.8 && (
            <span>
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

type ChipProps = {
  selected?: boolean
  onClick?: () => void
  icon?: ReactNode
  children: ReactNode
}

export function Chip({ selected = false, onClick, icon, children }: ChipProps) {
  return (
    <button type="button" className="chip" aria-pressed={selected} onClick={onClick}>
      {icon}
      {children}
    </button>
  )
}

type CardProps = {
  children: ReactNode
  selected?: boolean
  onClick?: () => void
  className?: string
}

export function Card({ children, selected, onClick, className = '' }: CardProps) {
  const classes = `card ${onClick ? 'card--interactive' : ''} ${selected ? 'card--selected' : ''} ${className}`
  if (onClick) {
    return (
      <button type="button" className={classes} onClick={onClick} aria-pressed={selected} style={{ textAlign: 'left', width: '100%' }}>
        {children}
      </button>
    )
  }
  return <div className={classes}>{children}</div>
}

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="stepper" aria-label="Progress">
      {steps.map((step, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li key={step} className={`stepper__item stepper__item--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            {i > 0 && <span className="stepper__line" aria-hidden />}
            <span className="stepper__dot" aria-hidden>
              {state === 'done' ? <IconCheck size={12} stroke={2.5} /> : i + 1}
            </span>
            <span>{step}</span>
          </li>
        )
      })}
    </ol>
  )
}

export type RailStage = {
  title: string
  detail?: string
  state: 'pending' | 'active' | 'done' | 'error'
  onClick?: () => void
  current?: boolean
}

export function BuildRail({ stages }: { stages: RailStage[] }) {
  return (
    <ol className="rail">
      {stages.map((stage) => (
        <li key={stage.title} className={`rail__item rail__item--${stage.state} ${stage.current ? 'rail__item--current' : ''}`}>
          <span className="rail__mark" aria-hidden>
            {stage.state === 'done' && <IconCheck size={14} stroke={2.5} />}
            {stage.state === 'error' && <IconExclamationCircle size={14} />}
          </span>
          <div>
            {stage.onClick ? (
              <button type="button" className="rail__title rail__link" aria-current={stage.current || undefined} onClick={stage.onClick}>
                {stage.title}
              </button>
            ) : (
              <div className="rail__title">{stage.title}</div>
            )}
            {stage.detail && <div className="rail__detail">{stage.detail}</div>}
          </div>
        </li>
      ))}
    </ol>
  )
}

const messageIcons = {
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  error: IconExclamationCircle,
}

type MessageProps = {
  tone?: keyof typeof messageIcons
  title?: string
  children?: ReactNode
  action?: ReactNode
}

export function Message({ tone = 'info', title, children, action }: MessageProps) {
  const Icon = messageIcons[tone]
  return (
    <div className={`message message--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon size={18} className="message__icon" aria-hidden />
      <div style={{ flex: 1 }}>
        {title && <div className="message__title">{title}</div>}
        {children && <div>{children}</div>}
      </div>
      {action}
    </div>
  )
}

type ToggleProps = {
  label: string
  hint?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function Toggle({ label, hint, checked, onChange }: ToggleProps) {
  const id = useId()
  return (
    <div className="toggle" onClick={() => onChange(!checked)}>
      <div className="toggle__text">
        <span className="toggle__label" id={id}>
          {label}
        </span>
        {hint && <span className="toggle__hint">{hint}</span>}
      </div>
      <button
        type="button"
        role="switch"
        className="toggle__switch"
        aria-checked={checked}
        aria-labelledby={id}
        onClick={(e) => {
          e.stopPropagation()
          onChange(!checked)
        }}
      />
    </div>
  )
}

type DialogProps = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Dialog({ open, onClose, title, children }: DialogProps) {
  const id = useId()
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return createPortal(
    <div className="dialog-backdrop" onClick={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby={id} onClick={(e) => e.stopPropagation()}>
        <h2 id={id} className="t-h2" style={{ marginBottom: 'var(--space-3)' }}>
          {title}
        </h2>
        {children}
      </div>
    </div>,
    document.body,
  )
}

export function Logo() {
  return (
    <span className="logo">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="7" fill="var(--accent)" />
        <path d="M10 8h9a5 5 0 0 1 5 5v11H15a5 5 0 0 1-5-5z" fill="var(--paper)" />
        <path d="M15 13h5M15 17h5" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      Quire
    </span>
  )
}

type BookPageProps = {
  chapter: string
  title: string
  children: ReactNode
}

export function BookPage({ chapter, title, children }: BookPageProps) {
  return (
    <article className="book-page">
      <div className="t-eyebrow book-page__eyebrow">{chapter}</div>
      <h2 className="book-page__title">{title}</h2>
      <div className="book-page__body">{children}</div>
    </article>
  )
}
