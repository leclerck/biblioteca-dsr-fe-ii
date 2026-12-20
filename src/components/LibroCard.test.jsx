import { renderWithRouter, screen } from '../tests/test-utils.jsx'
import LibroCard from './LibroCard.jsx'

describe('LibroCard', () => {
  test('muestra título, autor, género y conteo de copias', () => {
    const libro = {
      id: 'li-1',
      titulo: 'Cien años de soledad',
      autor: 'Gabriel García Márquez',
      genero: 'Novela',
      copiasTotales: 3,
      copiasDisponibles: 1,
    }

    renderWithRouter(<LibroCard libro={libro} />)

    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/libros/li-1')
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument()
    expect(screen.getByText('Gabriel García Márquez')).toBeInTheDocument()
    expect(screen.getByText('Novela')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
  })
})
