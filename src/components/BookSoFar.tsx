import { Cover } from './Cover'
import { books } from '../data/books'
import { bookSize, purposeInfo } from '../data/purpose'
import { useDraft } from '../state/draft'

export function BookSoFar({ chapters }: { chapters?: number }) {
  const { draft } = useDraft()
  const book = books[draft.bookId]
  const rows: [string, string][] = [
    ['For', draft.audience || 'Not set yet'],
    ['Goal', purposeInfo[draft.purpose].short],
    ['Voice', draft.tones.join(', ') || 'Neutral'],
  ]
  if (chapters !== undefined) {
    const size = bookSize(chapters)
    rows.push(['Length', `${chapters} chapters, about ${size.pages} pages`])
  }
  return (
    <aside className="so-far aside-sticky" aria-label="Your book so far">
      <div className="t-eyebrow">Your book so far</div>
      <Cover title={draft.title || 'Untitled'} subtitle={draft.subtitle} author={draft.author || 'Your name'} theme={book.theme} direction={draft.direction} image={draft.coverImage} width={168} />
      <dl className="so-far__list">
        {rows.map(([k, v]) => (
          <div key={k} className="so-far__row">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
