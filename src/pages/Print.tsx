import { useEffect, useMemo } from 'react'
import { Navigate } from 'react-router-dom'
import { Cover } from '../components/Cover'
import { BlockView } from '../components/BookBlocks'
import { books } from '../data/books'
import { buildBook, closingLine } from '../data/assemble'
import { useDraft } from '../state/draft'
import './print.css'

export default function Print() {
  const { draft } = useDraft()
  const chapters = useMemo(() => buildBook(draft), [draft])

  useEffect(() => {
    if (!draft.built) return
    document.title = draft.title
    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled) setTimeout(() => window.print(), 400)
    })
    return () => {
      cancelled = true
    }
  }, [draft.built, draft.title])

  if (!draft.built) return <Navigate to="/" replace />
  const book = books[draft.bookId]

  return (
    <div className="print">
      <div className="print__note no-print">
        Choose <strong>Save as PDF</strong> in the print dialog. Close this tab to go back to Quire.
        <button type="button" className="btn btn--primary btn--sm" onClick={() => window.print()}>
          Open print dialog
        </button>
      </div>
      <section className="print__cover">
        <Cover title={draft.title} subtitle={draft.subtitle} author={draft.author} theme={book.theme} direction={draft.direction} image={draft.coverImage} width="100%" />
      </section>
      <section className="print__page print__titlepage">
        <h1>{draft.title}</h1>
        {draft.subtitle && <p className="print__sub">{draft.subtitle}</p>}
        <p className="print__author">{draft.author}</p>
      </section>
      <section className="print__page">
        <h2 className="print__h">Contents</h2>
        <ol className="print__toc">
          {chapters.map((c) => (
            <li key={c.item.id}>{c.item.title}</li>
          ))}
        </ol>
      </section>
      {chapters.map((c) => (
        <section key={c.item.id} className="print__page book-page__body">
          <div className="print__eyebrow">Chapter {c.index + 1}</div>
          <h2 className="print__h">{c.item.title}</h2>
          {c.sections.map((s) => (
            <div key={s.id}>
              {s.heading && <h3>{s.heading}</h3>}
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </div>
          ))}
        </section>
      ))}
      <section className="print__page print__end">
        <p>{closingLine(draft)}</p>
        <p>— {draft.author}</p>
      </section>
    </div>
  )
}
