import userEvent from '@testing-library/user-event'
import App from '../App.jsx'
import { renderWithProviders, screen } from './test-utils.jsx'

describe('App routing', () => {
  test('navega del catálogo al detalle de un libro y vuelve', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />, { route: '/' })

    const card = await screen.findByRole('link', { name: /Cien años de soledad/i })
    await user.click(card)

    expect(await screen.findByText('Usuarios con copias prestadas')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Volver/i }))
    expect(await screen.findByText('Catálogo')).toBeInTheDocument()
  })

  test('redirige rutas desconocidas al catálogo', async () => {
    renderWithProviders(<App />, { route: '/ruta-que-no-existe' })
    expect(await screen.findByText('Catálogo')).toBeInTheDocument()
  })
})
