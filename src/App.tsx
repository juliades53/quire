import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DraftProvider } from './state/draft'
import DesignSystem from './pages/DesignSystem'
import Start from './pages/Start'
import Brief from './pages/Brief'
import TitleLook from './pages/TitleLook'
import Outline from './pages/Outline'

export default function App() {
  return (
    <DraftProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/brief" element={<Brief />} />
          <Route path="/title" element={<TitleLook />} />
          <Route path="/outline" element={<Outline />} />
          <Route path="/design-system" element={<DesignSystem />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </DraftProvider>
  )
}
