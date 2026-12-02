import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowRight, IconCoin, IconHeart, IconMail, IconPlus } from '@tabler/icons-react'
import { ActionBar, PageHead, Shell } from '../components/Shell'
import { Button, Chip, Field } from '../components/ui'
import { books, checkIdea, defaultOutline, toneOptions } from '../data/books'
import type { Purpose } from '../data/types'
import { useDraft } from '../state/draft'
import { purposeInfo } from '../data/purpose'
import { RequireDraft } from './guards'

const purposeIcons = { list: IconMail, sell: IconCoin, self: IconHeart }

const angleExamples = {
  morning: 'I lost 40 minutes every morning to my phone until I started leaving it in the kitchen.',
  pricing: 'I charged €25 an hour for two years before a client told me I was too cheap to trust.',
  kitchen: 'Nana never measured anything, so we wrote these down standing next to her with a scale.',
}

export default function Brief() {
  return (
    <RequireDraft>
      <BriefForm />
    </RequireDraft>
  )
}

function BriefForm() {
  const { draft, update } = useDraft()
  const navigate = useNavigate()
  const book = books[draft.bookId]
  const [errors, setErrors] = useState<{ topic?: string; audience?: string }>({})
  const custom = !book.audienceIdeas.includes(draft.audience)
  const [other, setOther] = useState(custom)
  const [story, setStory] = useState(Boolean(draft.angle))
  const otherRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (other) otherRef.current?.querySelector('input')?.focus({ preventScroll: true })
  }, [other])

  const setPurpose = (purpose: Purpose) => update({ purpose, gate: purpose === 'list', outline: defaultOutline(draft.bookId, purpose) })

  const toggleTone = (tone: string) => {
    if (draft.tones.includes(tone)) update({ tones: draft.tones.filter((t) => t !== tone) })
    else update({ tones: [...draft.tones, tone].slice(-2) })
  }

  const next = () => {
    const e: typeof errors = {}
    const topicCheck = checkIdea(draft.topic)
    if (!topicCheck.ok) e.topic = topicCheck.message
    if (draft.audience.trim().length < 3) e.audience = 'Who will read it? A few words is enough.'
    setErrors(e)
    if (!Object.keys(e).length) navigate('/title')
  }

  return (
    <Shell step={0}>
      <div className="narrow">
        <PageHead title="Tell us about your book" />
        <div className="form">
          <Field label="What is it about?" value={draft.topic} onChange={(v) => update({ topic: v })} maxLength={200} error={errors.topic} />

          <div className="group">
            <div className="label">Who is it for?</div>
            <div className="row">
              {book.audienceIdeas.map((a) => (
                <Chip
                  key={a}
                  selected={!other && draft.audience === a}
                  onClick={() => {
                    setOther(false)
                    update({ audience: a })
                    setErrors({ ...errors, audience: undefined })
                  }}
                >
                  {a}
                </Chip>
              ))}
              <Chip
                selected={other}
                onClick={() => {
                  if (other) return
                  setOther(true)
                  update({ audience: '' })
                  setErrors({ ...errors, audience: undefined })
                }}
              >
                Someone else
              </Chip>
            </div>
            <div ref={otherRef} className={`reveal ${other ? 'reveal--open' : ''}`} inert={!other}>
              <div className="reveal__inner">
                <Field
                  label="Describe your readers"
                  value={draft.audience}
                  onChange={(v) => {
                    update({ audience: v })
                    if (errors.audience) setErrors({ ...errors, audience: undefined })
                  }}
                  placeholder="New managers in tech startups"
                  maxLength={120}
                  error={errors.audience}
                />
              </div>
            </div>
          </div>

          <div className="group">
            <div className="label">What is it for?</div>
            <div className="purpose-grid">
              {(Object.keys(purposeInfo) as Purpose[]).map((p) => {
                const Icon = purposeIcons[p]
                const on = draft.purpose === p
                return (
                  <button key={p} type="button" className={`purpose ${on ? 'purpose--on' : ''}`} aria-pressed={on} onClick={() => setPurpose(p)}>
                    <Icon size={18} aria-hidden />
                    <span className="purpose__label">{purposeInfo[p].label}</span>
                    <span className="purpose__note">{purposeInfo[p].short}</span>
                  </button>
                )
              })}
            </div>
            <p className="hint">You'll get {purposeInfo[draft.purpose].summary.charAt(0).toLowerCase() + purposeInfo[draft.purpose].summary.slice(1)}.</p>
          </div>

          <div className="group">
            <div className="label">Voice</div>
            <div className="row">
              {toneOptions.map((t) => (
                <Chip key={t} selected={draft.tones.includes(t)} onClick={() => toggleTone(t)}>
                  {t}
                </Chip>
              ))}
            </div>
          </div>

          {story ? (
            <Field
              label="Your story"
              optional
              multiline
              autoFocus={!draft.angle}
              value={draft.angle}
              onChange={(v) => update({ angle: v })}
              maxLength={280}
              placeholder={angleExamples[draft.bookId]}
              hint="One moment or tip only you know. It opens chapter 1 so the book sounds like you."
            />
          ) : (
            <button type="button" className="add-link" onClick={() => setStory(true)}>
              <IconPlus size={16} aria-hidden /> Add your own story <span className="t-muted">(optional, makes it less generic)</span>
            </button>
          )}

          {draft.demoMatch === 'far' && <p className="hint">Prototype: AI is simulated, so you'll see the closest sample book.</p>}
        </div>
      </div>

      <ActionBar narrow>
        <Button variant="primary" size="lg" onClick={next} iconRight={<IconArrowRight size={18} />}>
          Continue
        </Button>
      </ActionBar>
    </Shell>
  )
}
