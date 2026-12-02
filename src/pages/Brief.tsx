import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowRight, IconCoin, IconHeart, IconMail } from '@tabler/icons-react'
import { ActionBar, PageHead, Shell } from '../components/Shell'
import { Button, Card, Chip, Field, Message } from '../components/ui'
import { Cover } from '../components/Cover'
import { books, checkIdea, defaultOutline, toneOptions } from '../data/books'
import type { Purpose } from '../data/types'
import { useDraft } from '../state/draft'
import { bookSize, purposeInfo } from '../data/purpose'
import { RequireDraft } from './guards'

const purposeIcons = { list: IconMail, sell: IconCoin, self: IconHeart }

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
  const size = bookSize(draft.outline.length)

  const setPurpose = (purpose: Purpose) => update({ purpose, gate: purpose === 'list', outline: defaultOutline(draft.bookId, purpose) })

  const toggleTone = (tone: string) => {
    const has = draft.tones.includes(tone)
    if (has) update({ tones: draft.tones.filter((t) => t !== tone) })
    else update({ tones: [...draft.tones, tone].slice(-2) })
  }

  const next = () => {
    const e: typeof errors = {}
    const topicCheck = checkIdea(draft.topic)
    if (!topicCheck.ok) e.topic = topicCheck.message
    if (draft.audience.trim().length < 3) e.audience = 'Who will read it? Pick a suggestion or write your own.'
    setErrors(e)
    if (Object.keys(e).length) return
    navigate('/title')
  }

  return (
    <Shell step={0}>
      <PageHead eyebrow="Step 1 of 6" title="Tell us about the book" lead="Four quick answers. They shape the chapters, the voice and what you get at the end." />
      <div className="split">
        <div className="stack-6">
          <Field label="What is it about?" value={draft.topic} onChange={(v) => update({ topic: v })} maxLength={200} error={errors.topic} />

          <div>
            <Field
              label="Who is it for?"
              value={draft.audience}
              onChange={(v) => {
                update({ audience: v })
                if (errors.audience) setErrors({ ...errors, audience: undefined })
              }}
              placeholder={book.audienceIdeas[0]}
              maxLength={120}
              error={errors.audience}
            />
            <div className="row" style={{ marginTop: 'var(--space-3)' }}>
              {book.audienceIdeas.map((a) => (
                <Chip key={a} selected={draft.audience === a} onClick={() => update({ audience: a })}>
                  {a}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <div className="label">What is it for?</div>
            <div className="purpose-grid">
              {(Object.keys(purposeInfo) as Purpose[]).map((p) => {
                const Icon = purposeIcons[p]
                return (
                  <Card key={p} selected={draft.purpose === p} onClick={() => setPurpose(p)}>
                    <Icon size={20} style={{ color: 'var(--accent)' }} aria-hidden />
                    <div className="t-h3" style={{ margin: '10px 0 4px' }}>
                      {purposeInfo[p].label}
                    </div>
                    <p className="t-small t-secondary">{purposeInfo[p].short}</p>
                  </Card>
                )
              })}
            </div>
          </div>

          <div>
            <div className="label">How should it sound?</div>
            <div className="row">
              {toneOptions.map((t) => (
                <Chip key={t} selected={draft.tones.includes(t)} onClick={() => toggleTone(t)}>
                  {t}
                </Chip>
              ))}
            </div>
            <div className="hint" style={{ marginTop: 'var(--space-2)' }}>
              Pick one or two.
            </div>
          </div>

          <Field
            label="Your angle"
            optional
            multiline
            value={draft.angle}
            onChange={(v) => update({ angle: v })}
            maxLength={280}
            placeholder={angleExamples[draft.bookId]}
            hint="A story, a mistake or a tip only you know. It goes into chapter 1 and is what makes the book sound like you, not like AI."
          />
        </div>

        <aside className="aside-sticky">
          <Card>
            <div className="stack-5">
              <div className="t-eyebrow">What we'll make</div>
              <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', gap: 'var(--space-4)' }}>
                <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author || 'Your name'} theme={book.theme} direction={draft.direction} width={96} />
                <div className="stack-3">
                  <div className="t-small" style={{ fontWeight: 600 }}>
                    {draft.outline.length} chapters · about {size.pages} pages
                  </div>
                  <div className="t-small t-secondary">{size.minutes} min read</div>
                  <div className="t-small t-secondary">{draft.tones.length ? draft.tones.join(' and ') : 'Neutral'} voice</div>
                </div>
              </div>
              <hr className="divider" />
              <div className="stack-3">
                <div className="t-small" style={{ fontWeight: 500 }}>
                  At the end you get
                </div>
                <ul className="check-list">
                  {purposeInfo[draft.purpose].gets.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
          {draft.demoMatch === 'far' && (
            <div style={{ marginTop: 'var(--space-4)' }}>
              <Message tone="info" title="Prototype note">
                AI is simulated here. Your topic is far from our three sample books, so you will see the closest one, &ldquo;{book.titleIdeas[0].title}&rdquo;.
              </Message>
            </div>
          )}
        </aside>
      </div>

      <ActionBar note="You can change all of this later.">
        <Button variant="primary" size="lg" onClick={next} iconRight={<IconArrowRight size={18} />}>
          Continue
        </Button>
      </ActionBar>
    </Shell>
  )
}

const angleExamples = {
  morning: 'I lost 40 minutes every morning to my phone until I started leaving it in the kitchen.',
  pricing: 'I charged €25 an hour for two years before a client told me I was too cheap to trust.',
  kitchen: 'Nana never measured anything, so we wrote these down standing next to her with a scale.',
}
