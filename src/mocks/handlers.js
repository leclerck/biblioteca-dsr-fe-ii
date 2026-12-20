import { http, HttpResponse, graphql } from 'msw'
import * as store from './data.js'

/** Latencia de red: 0 en tests, ~1s en el navegador. */
export function resolveLatencyMs(nodeEnv = globalThis.process?.env?.NODE_ENV) {
  return nodeEnv === 'test' ? 0 : 1000
}

const LATENCY_MS = resolveLatencyMs()

export function delay(ms = LATENCY_MS) {
  if (ms <= 0) return Promise.resolve()
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function notFound(message) {
  return HttpResponse.json({ message }, { status: 404 })
}

/**
 * Handlers REST + GraphQL compartidos entre browser worker y setupServer.
 * Solo lectura: no hay handlers de creación ni modificación.
 */
export const handlers = [
  http.get('/api/usuarios', async () => {
    await delay()
    return HttpResponse.json(store.listUsuarios())
  }),

  http.get('/api/usuarios/:id', async ({ params }) => {
    await delay()
    const usuario = store.getUsuarioById(params.id)
    return usuario
      ? HttpResponse.json(usuario)
      : notFound('Usuario no encontrado')
  }),

  http.get('/api/libros', async () => {
    await delay()
    return HttpResponse.json(store.listLibros())
  }),

  http.get('/api/libros/:id', async ({ params }) => {
    await delay()
    const libro = store.getLibroById(params.id)
    return libro ? HttpResponse.json(libro) : notFound('Libro no encontrado')
  }),

  http.get('/api/libros/:id/copias', async ({ params }) => {
    await delay()
    const copias = store.listCopiasByLibroId(params.id)
    return copias ? HttpResponse.json(copias) : notFound('Libro no encontrado')
  }),

  http.get('/api/copias/:id', async ({ params }) => {
    await delay()
    const copia = store.getCopiaById(params.id)
    return copia ? HttpResponse.json(copia) : notFound('Copia no encontrada')
  }),

  http.get('/api/prestamos', async () => {
    await delay()
    return HttpResponse.json(store.listPrestamos())
  }),

  http.get('/api/prestamos/:id', async ({ params }) => {
    await delay()
    const prestamo = store.getPrestamoById(params.id)
    return prestamo
      ? HttpResponse.json(prestamo)
      : notFound('Préstamo no encontrado')
  }),

  // En GraphQL, un id inexistente devuelve null sin 'errors' para que
  // Apollo Client no lo interprete como fallo de red.
  graphql.query('GetUsuarios', async () => {
    await delay()
    return HttpResponse.json({ data: { usuarios: store.listUsuarios() } })
  }),

  graphql.query('GetUsuario', async ({ variables }) => {
    await delay()
    return HttpResponse.json({
      data: { usuario: store.getUsuarioById(variables?.id) },
    })
  }),

  graphql.query('GetLibros', async () => {
    await delay()
    return HttpResponse.json({ data: { libros: store.listLibrosDetalle() } })
  }),

  graphql.query('GetLibro', async ({ variables }) => {
    await delay()
    return HttpResponse.json({
      data: { libro: store.getLibroById(variables?.id) },
    })
  }),

  graphql.query('GetCopias', async () => {
    await delay()
    return HttpResponse.json({ data: { copias: store.listCopias() } })
  }),

  graphql.query('GetCopia', async ({ variables }) => {
    await delay()
    return HttpResponse.json({
      data: { copia: store.getCopiaById(variables?.id) },
    })
  }),

  graphql.query('GetPrestamos', async () => {
    await delay()
    return HttpResponse.json({ data: { prestamos: store.listPrestamos() } })
  }),

  graphql.query('GetPrestamo', async ({ variables }) => {
    await delay()
    return HttpResponse.json({
      data: { prestamo: store.getPrestamoById(variables?.id) },
    })
  }),
]
