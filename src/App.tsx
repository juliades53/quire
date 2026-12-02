import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import DesignSystem from './pages/DesignSystem'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/design-system" element={<DesignSystem />} />
        <Route path="*" element={<Navigate to="/design-system" replace />} />
      </Routes>
    </HashRouter>
  )
}
