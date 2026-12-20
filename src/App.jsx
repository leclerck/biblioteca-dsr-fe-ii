import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import LibrosPage from './pages/LibrosPage.jsx'
import LibroDetailPage from './pages/LibroDetailPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<LibrosPage />} />
        <Route path="libros/:id" element={<LibroDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
