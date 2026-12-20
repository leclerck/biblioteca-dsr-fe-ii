import handleResponse from './handleResponse'

export async function fetchPrestamos() {
  const response = await fetch('/api/prestamos')
  return handleResponse(response)
}

export async function fetchPrestamo(id) {
  const response = await fetch(`/api/prestamos/${id}`)
  return handleResponse(response)
}