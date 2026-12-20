import { Route, Routes } from 'react-router'
import { renderWithProviders, screen } from '../tests/test-utils.jsx'
import LibroDetailPage from './LibroDetailPage.jsx'

function renderDetail(id) {
  return renderWithProviders(
    <Routes>
      <Route path="/libros/:id" element={<LibroDetailPage />} />
    </Routes>,
    { route: `/libros/${id}` },
  )
}

describe('LibroDetailPage', () => {
  test('muestra el detalle del libro y los usuarios con copias prestadas', async () => {
    renderDetail('li-1')

    expect(await screen.findByText('Cien años de soledad')).toBeInTheDocument()
    expect(screen.getByText('Ana Pérez')).toBeInTheDocument()
    expect(screen.getByText('ana.perez@duocuc.cl')).toBeInTheDocument()
    expect(screen.getByText('Carla Gómez')).toBeInTheDocument()
  })

  test('muestra el estado vencido para préstamos atrasados', async () => {
    renderDetail('li-3')

    expect(await screen.findByText('Ficciones')).toBeInTheDocument()
    expect(screen.getByText('Bruno Díaz')).toBeInTheDocument()
    expect(screen.getByText('vencido')).toBeInTheDocument()
  })

  test('muestra mensaje cuando nadie tiene copias prestadas', async () => {
    renderDetail('li-7')

    expect(await screen.findByText('La casa de los espíritus')).toBeInTheDocument()
    expect(
      screen.getByText('Nadie tiene copias de este libro en este momento.'),
    ).toBeInTheDocument()
  })

  test('muestra mensaje si el libro no existe', async () => {
    renderDetail('inexistente')

    expect(await screen.findByText('Libro no encontrado.')).toBeInTheDocument()
  })
})
