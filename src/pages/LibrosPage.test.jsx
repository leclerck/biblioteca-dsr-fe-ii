import { http, HttpResponse } from 'msw'
import userEvent from '@testing-library/user-event'
import { server } from '../mocks/server.js'
import { renderWithProviders, screen } from '../tests/test-utils.jsx'
import LibrosPage from './LibrosPage.jsx'

describe('LibrosPage', () => {
  test('carga el catálogo y permite filtrar por género', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LibrosPage />)

    expect(screen.getByText('Cargando libros…')).toBeInTheDocument()
    expect(await screen.findByText('Catálogo')).toBeInTheDocument()
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument()
    expect(screen.getByText('Ficciones')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Cuento' }))
    expect(screen.getByText('Ficciones')).toBeInTheDocument()
    expect(screen.queryByText('Cien años de soledad')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Todos' }))
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument()
  })

  test('muestra mensaje si el catálogo está vacío', async () => {
    server.use(http.get('/api/libros', () => HttpResponse.json([])))
    renderWithProviders(<LibrosPage />)

    expect(
      await screen.findByText('Aún no hay libros en el catálogo.'),
    ).toBeInTheDocument()
  })

  test('muestra error si falla la carga del catálogo', async () => {
    server.use(
      http.get('/api/libros', () =>
        HttpResponse.json({ message: 'Error de red' }, { status: 500 }),
      ),
    )
    renderWithProviders(<LibrosPage />)

    expect(await screen.findByText('Error de red')).toBeInTheDocument()
  })
})
