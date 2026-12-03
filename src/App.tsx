import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DraftProvider } from './state/draft'
import DesignSystem from './pages/DesignSystem'
import Start from './pages/Start'
import Brief from './pages/Brief'
import TitleLook from './pages/TitleLook'
import Outline from './pages/Outline'
import Build from './pages/Build'
import Review from './pages/Review'
import Finish from './pages/Finish'
import Reader from './pages/Reader'
import Print from './pages/Print'
import Fresh from './pages/Fresh'

export default function App() {
  return (
    <DraftProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/brief" element={<Brief />} />
          <Route path="/title" element={<TitleLook />} />
          <Route path="/outline" element={<Outline />} />
          <Route path="/build" element={<Build />} />
          <Route path="/book" element={<Review />} />
          <Route path="/finish" element={<Finish />} />
          <Route path="/read/:slug" element={<Reader />} />
          <Route path="/print" element={<Print />} />
          <Route path="/new" element={<Fresh />} />
          <Route path="/design-system" element={<DesignSystem />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </DraftProvider>
  )
}
