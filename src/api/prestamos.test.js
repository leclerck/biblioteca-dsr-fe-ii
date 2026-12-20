import { fetchPrestamo, fetchPrestamos } from './prestamos.js'

describe('api/prestamos', () => {
  test('fetchPrestamos devuelve la lista de préstamos', async () => {
    const prestamos = await fetchPrestamos()
    expect(prestamos.length).toBeGreaterThanOrEqual(4)
    expect(prestamos[0]).toMatchObject({ id: 'pr-1', estado: 'activo' })
  })

  test('fetchPrestamo devuelve un préstamo o lanza error si no existe', async () => {
    const prestamo = await fetchPrestamo('pr-2')
    expect(prestamo.estado).toBe('vencido')
    expect(prestamo.usuario.nombre).toBe('Bruno Díaz')

    await expect(fetchPrestamo('pr-999')).rejects.toThrow('Préstamo no encontrado')
  })
})
