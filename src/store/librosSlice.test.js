import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { createTestStore } from '../tests/test-utils.jsx'
import {
  cargarLibros,
  selectGeneros,
  selectLibrosPorGenero,
  selectLibrosStatus,
  selectResumenCopias,
} from './librosSlice.js'

describe('store/librosSlice', () => {
  test('cargarLibros guarda los libros y calcula selectores', async () => {
    const store = createTestStore()
    await store.dispatch(cargarLibros())

    const state = store.getState()
    expect(selectLibrosStatus(state)).toBe('succeeded')
    expect(selectGeneros(state)).toEqual(['Cuento', 'Ensayo', 'Infantil', 'Novela'])

    const novelas = selectLibrosPorGenero(state, 'Novela')
    expect(Object.keys(novelas)).toEqual(['Novela'])
    expect(novelas.Novela).toHaveLength(13)

    const resumen = selectResumenCopias(state, 'Novela')
    expect(resumen).toEqual({ titulos: 13, disponibles: 14, prestadas: 5 })
  })

  test('cargarLibros no repite la petición si ya está cargado', async () => {
    let calls = 0
    server.use(
      http.get('/api/libros', () => {
        calls += 1
        return HttpResponse.json([])
      }),
    )

    const store = createTestStore()
    await store.dispatch(cargarLibros())
    await store.dispatch(cargarLibros())

    expect(calls).toBe(1)
  })

  test('cargarLibros guarda el error si falla la petición', async () => {
    server.use(
      http.get('/api/libros', () =>
        HttpResponse.json({ message: 'Fallo de servidor' }, { status: 500 }),
      ),
    )

    const store = createTestStore()
    await store.dispatch(cargarLibros())

    expect(store.getState().libros.status).toBe('failed')
    expect(store.getState().libros.error).toBe('Fallo de servidor')
  })
})
