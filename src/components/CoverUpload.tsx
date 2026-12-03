import { useRef, useState } from 'react'
import { IconUpload } from '@tabler/icons-react'
import { readCoverFile, ratioNote } from '../data/coverUpload'
import { useDraft } from '../state/draft'

export function CoverUpload({ compact = false }: { compact?: boolean }) {
  const { draft, update } = useDraft()
  const input = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  const onFile = async (file: File | undefined) => {
    if (!file) return
    setBusy(true)
    try {
      const [data, ratio] = await Promise.all([readCoverFile(file), ratioNote(file)])
      update({ coverImage: data, direction: 'own' })
      setError('')
      setNote(ratio)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'This image could not be used.')
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  return (
    <div className={`upload ${compact ? 'upload--compact' : ''}`}>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => onFile(e.target.files?.[0])} />
      <div className="upload__row">
        <button type="button" className="upload__button" disabled={busy} onClick={() => input.current?.click()}>
          <IconUpload size={16} aria-hidden />
          {busy ? 'Preparing…' : draft.coverImage ? 'Replace your image' : 'Use your own cover'}
        </button>
        {draft.coverImage ? (
          <button
            type="button"
            className="upload__remove"
            onClick={() => {
              update({ coverImage: '', direction: draft.direction === 'own' ? 'motif' : draft.direction })
              setNote('')
            }}
          >
            Remove
          </button>
        ) : (
          <span className="upload__hint">JPG or PNG, ideally 1600 × 2400</span>
        )}
      </div>
      {error && (
        <p className="field__error t-small" role="alert">
          {error}
        </p>
      )}
      {!error && note && <p className="hint">{note}</p>}
    </div>
  )
}
