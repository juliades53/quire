import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconArrowRight, IconCheck, IconRefresh } from '@tabler/icons-react'
import { ActionBar, PageHead, Shell } from '../components/Shell'
import { Button, Chip, Field } from '../components/ui'
import { Cover, coverDirections } from '../components/Cover'
import { books } from '../data/books'
import { useDraft } from '../state/draft'
import { RequireDraft } from './guards'

export default function TitleLook() {
  return (
    <RequireDraft>
      <TitleForm />
    </RequireDraft>
  )
}

function TitleForm() {
  const { draft, update } = useDraft()
  const navigate = useNavigate()
  const book = books[draft.bookId]
  const [offset, setOffset] = useState(0)
  const [errors, setErrors] = useState<{ title?: string; author?: string }>({})
  const ideas = [0, 1, 2].map((i) => book.titleIdeas[(i + offset) % book.titleIdeas.length])

  const next = () => {
    const e: typeof errors = {}
    if (draft.title.trim().length < 2) e.title = 'Give the book a title, or pick one of the ideas.'
    if (draft.author.trim().length < 2) e.author = 'Add the name for the cover. A pen name is fine.'
    setErrors(e)
    if (!Object.keys(e).length) navigate('/outline')
  }

  return (
    <Shell step={1}>
      <PageHead title="Name it and choose a cover" />

      <div className="title-layout">
        <div className="form">
          <div className="group">
            <Field
              label="Title"
              value={draft.title}
              maxLength={60}
              onChange={(v) => {
                update({ title: v })
                if (errors.title) setErrors({ ...errors, title: undefined })
              }}
              error={errors.title}
            />
            <div className="row" style={{ gap: 'var(--space-2)' }}>
              {ideas.map((t) => (
                <Chip key={t.title} selected={draft.title === t.title} onClick={() => update({ title: t.title, subtitle: t.subtitle })}>
                  {t.title}
                </Chip>
              ))}
              <button type="button" className="add-link" onClick={() => setOffset((o) => o + 1)}>
                <IconRefresh size={14} aria-hidden /> More
              </button>
            </div>
          </div>
          <Field label="Subtitle" optional value={draft.subtitle} maxLength={70} onChange={(v) => update({ subtitle: v })} />
          <Field
            label="Author"
            value={draft.author}
            maxLength={40}
            placeholder={book.sampleAuthor}
            onChange={(v) => {
              update({ author: v })
              if (errors.author) setErrors({ ...errors, author: undefined })
            }}
            error={errors.author}
          />
        </div>

        <div className="group">
          <div className="label">Cover</div>
          <div className="cover-picker" role="radiogroup" aria-label="Cover style">
            {coverDirections.map((d) => {
              const selected = draft.direction === d.id
              return (
                <button key={d.id} type="button" role="radio" aria-checked={selected} className={`cover-option ${selected ? 'cover-option--on' : ''}`} onClick={() => update({ direction: d.id })}>
                  <span className="cover-option__art">
                    <Cover title={draft.title || 'Untitled'} subtitle={draft.subtitle} author={draft.author || book.sampleAuthor} theme={book.theme} direction={d.id} width="100%" />
                    {selected && (
                      <span className="cover-option__check" aria-hidden>
                        <IconCheck size={14} stroke={3} />
                      </span>
                    )}
                  </span>
                  <span className="cover-option__name">{d.name}</span>
                </button>
              )
            })}
          </div>
          <p className="hint">Colours and drawing come from your topic. The cover updates as you type.</p>
        </div>
      </div>

      <ActionBar>
        <Button variant="ghost" iconLeft={<IconArrowLeft size={16} />} onClick={() => navigate('/brief')}>
          Back
        </Button>
        <Button variant="primary" size="lg" onClick={next} iconRight={<IconArrowRight size={18} />}>
          Continue
        </Button>
      </ActionBar>
    </Shell>
  )
}
