import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useDraft } from '../state/draft'

export function RequireDraft({ children, built = false }: { children: ReactNode; built?: boolean }) {
  const { draft } = useDraft()
  if (!draft.idea) return <Navigate to="/" replace />
  if (built && !draft.built) return <Navigate to="/outline" replace />
  return <>{children}</>
}
