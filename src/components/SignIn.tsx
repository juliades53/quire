import { useState } from 'react'
import { IconBrandGoogle, IconMail } from '@tabler/icons-react'
import { Button, Dialog, Field } from './ui'
import { useDraft } from '../state/draft'

export function SignInDialog({ open, onClose, onDone, reason }: { open: boolean; onClose: () => void; onDone: () => void; reason: string }) {
  const { update } = useDraft()
  const [mode, setMode] = useState<'choose' | 'email' | 'sent'>('choose')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const finish = () => {
    update({ signedIn: true })
    setMode('choose')
    onDone()
  }

  const google = () => {
    setBusy(true)
    setTimeout(() => {
      setBusy(false)
      finish()
    }, 900)
  }

  const sendLink = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('That email looks incomplete. Check for a missing @ or dot.')
      return
    }
    setError('')
    setMode('sent')
  }

  return (
    <Dialog open={open} onClose={onClose} title={mode === 'sent' ? 'Check your inbox' : 'Keep your book'}>
      {mode === 'choose' && (
        <div className="stack-5">
          <p className="t-secondary">{reason} Your book is already saved, nothing will be lost.</p>
          <div className="stack-3">
            <Button variant="primary" size="lg" loading={busy} iconLeft={<IconBrandGoogle size={18} />} onClick={google}>
              Continue with Google
            </Button>
            <Button size="lg" iconLeft={<IconMail size={18} />} onClick={() => setMode('email')}>
              Email me a sign-in link
            </Button>
          </div>
          <p className="hint">Free. No card needed. Prototype: no real account is created.</p>
        </div>
      )}
      {mode === 'email' && (
        <form
          className="stack-5"
          onSubmit={(e) => {
            e.preventDefault()
            sendLink()
          }}
          noValidate
        >
          <Field label="Email" value={email} onChange={(v) => { setEmail(v); if (error) setError('') }} placeholder="you@example.com" error={error} autoFocus />
          <div className="row-end">
            <Button variant="ghost" type="button" onClick={() => setMode('choose')}>
              Back
            </Button>
            <Button variant="primary" type="submit">
              Send link
            </Button>
          </div>
        </form>
      )}
      {mode === 'sent' && (
        <div className="stack-5">
          <p className="t-secondary">
            We sent a sign-in link to <strong>{email}</strong>. It works for 15 minutes.
          </p>
          <Button variant="primary" size="lg" onClick={finish}>
            I clicked the link (prototype)
          </Button>
        </div>
      )}
    </Dialog>
  )
}
