import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconArrowRight, IconRefresh } from '@tabler/icons-react'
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
    if (draft.title.trim().length < 2) e.title = 'Give the book a title. You can pick one of the ideas above.'
    if (draft.author.trim().length < 2) e.author = 'Add the name to print on the cover. A pen name is fine.'
    setErrors(e)
    if (!Object.keys(e).length) navigate('/outline')
  }

  return (
    <Shell step={1}>
      <PageHead eyebrow="Step 2 of 6" title="Name it and pick a cover" lead="The cover is drawn from your topic, so it changes as you type." />

      <div className="title-layout">
        <div className="stack-6">
          <div>
            <div className="label">Title ideas</div>
            <div className="row">
              {ideas.map((t) => (
                <Chip key={t.title} selected={draft.title === t.title} onClick={() => update({ title: t.title, subtitle: t.subtitle })}>
                  {t.title}
                </Chip>
              ))}
              <Button variant="ghost" size="sm" iconLeft={<IconRefresh size={14} />} onClick={() => setOffset((o) => o + 1)}>
                More ideas
              </Button>
            </div>
          </div>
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
          <Field label="Subtitle" optional value={draft.subtitle} maxLength={70} onChange={(v) => update({ subtitle: v })} />
          <Field
            label="Author name"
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

        <div>
          <div className="label">Cover style</div>
          <div className="cover-picker">
            {coverDirections.map((d) => {
              const selected = draft.direction === d.id
              return (
                <button key={d.id} type="button" className={`cover-option ${selected ? 'cover-option--on' : ''}`} aria-pressed={selected} onClick={() => update({ direction: d.id })}>
                  <Cover title={draft.title || 'Untitled'} subtitle={draft.subtitle} author={draft.author || book.sampleAuthor} theme={book.theme} direction={d.id} width="100%" />
                  <span className="cover-option__name">
                    {d.name}
                    {d.id === 'motif' && <span className="badge">Recommended</span>}
                  </span>
                  <span className="t-caption">{d.note}</span>
                </button>
              )
            })}
          </div>
          <p className="hint" style={{ marginTop: 'var(--space-3)' }}>
            Palette and drawing come from the topic: {book.theme.name.toLowerCase()}. You can switch the style later.
          </p>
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
