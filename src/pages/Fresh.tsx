import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDraft } from '../state/draft'

export default function Fresh() {
  const { reset } = useDraft()
  const navigate = useNavigate()
  useEffect(() => {
    try {
      sessionStorage.clear()
    } catch {
      void 0
    }
    reset()
    navigate('/', { replace: true })
  }, [reset, navigate])
  return null
}
