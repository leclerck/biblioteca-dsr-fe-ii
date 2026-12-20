export default async function handleResponse(response) {
    const data = await response.json().catch(() => null)
    if (!response.ok) {
      const message = data?.message || 'Ocurrió un error en la solicitud'
      throw new Error(message)
    }
    return data
}