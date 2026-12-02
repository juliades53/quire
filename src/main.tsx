import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource-variable/newsreader/standard.css'
import '@fontsource-variable/newsreader/standard-italic.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/layout.css'
import App from './App.tsx'
import { startTypography } from './data/typography'

const root = document.getElementById('root')!
startTypography(root)

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
