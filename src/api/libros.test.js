import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import {
  fetchCopia,
  fetchCopias,
  fetchLibro,
  fetchLibros,
} from './libros.js'

describe('api/libros', () => {
  test('fetchLibros devuelve el listado de libros con conteos de copias', async () => {
    const libros = await fetchLibros()
    expect(libros.length).toBeGreaterThan(0)
    expect(libros[0]).toMatchObject({
      id: 'li-1',
      titulo: 'Cien años de soledad',
      copiasTotales: 3,
      copiasDisponibles: 1,
    })
  })

  test('fetchLibro devuelve el detalle de un libro y lanza error si no existe', async () => {
    const libro = await fetchLibro('li-1')
    expect(libro.copias).toHaveLength(3)

    await expect(fetchLibro('inexistente')).rejects.toThrow('Libro no encontrado')
  })

  test('fetchCopias y fetchCopia devuelven las copias correspondientes', async () => {
    const copias = await fetchCopias('li-1')
    expect(copias).toHaveLength(3)

    const copia = await fetchCopia('co-1')
    expect(copia).toEqual({ id: 'co-1', libroId: 'li-1', estado: 'prestada' })

    await expect(fetchCopia('co-999')).rejects.toThrow('Copia no encontrada')
  })

  test('handleResponse usa mensaje genérico si el servidor no envía JSON', async () => {
    server.use(
      http.get('/api/libros', () => new HttpResponse(null, { status: 500 })),
    )
    await expect(fetchLibros()).rejects.toThrow('Ocurrió un error en la solicitud')
  })
})
