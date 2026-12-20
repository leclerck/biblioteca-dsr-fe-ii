import handleResponse from './handleResponse'

export async function fetchUsuarios() {
  const response = await fetch('/api/usuarios')
  return handleResponse(response)
}

export async function fetchUsuario(id) {
  const response = await fetch(`/api/usuarios/${id}`)
  return handleResponse(response)
}