import handleResponse from './handleResponse'

export async function fetchLibros() {
  const response = await fetch('/api/libros')
  return handleResponse(response)
}

export async function fetchLibro(id) {
  const response = await fetch(`/api/libros/${id}`)
  return handleResponse(response)
}

export async function fetchCopias(libroId) {
  const response = await fetch(`/api/libros/${libroId}/copias`)
  return handleResponse(response)
}

export async function fetchCopia(copiaId) {
  const response = await fetch(`/api/copias/${copiaId}`)
  return handleResponse(response)
}