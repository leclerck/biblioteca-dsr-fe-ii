import userEvent from '@testing-library/user-event'
import { renderWithRouter, screen } from '../tests/test-utils.jsx'
import GeneroSection from './GeneroSection.jsx'

function buildLibros(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: `li-${i + 1}`,
    titulo: `Libro ${i + 1}`,
    autor: `Autor ${i + 1}`,
    genero: 'Novela',
    copiasTotales: 2,
    copiasDisponibles: 1,
  }))
}

describe('GeneroSection', () => {
  test('muestra máximo 10 libros por página y permite paginar', async () => {
    const user = userEvent.setup()
    renderWithRouter(<GeneroSection genero="Novela" libros={buildLibros(12)} />)

    expect(screen.getByText('Mostrando 1–10 de 12')).toBeInTheDocument()
    expect(screen.getByText('Libro 1')).toBeInTheDocument()
    expect(screen.queryByText('Libro 11')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(screen.getByText('Mostrando 11–12 de 12')).toBeInTheDocument()
    expect(screen.getByText('Libro 11')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Anterior' }))
    expect(screen.getByText('Mostrando 1–10 de 12')).toBeInTheDocument()
  })
})
