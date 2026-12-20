import { fetchUsuario, fetchUsuarios } from './usuarios.js'

describe('api/usuarios', () => {
  test('fetchUsuarios devuelve la lista de usuarios', async () => {
    const usuarios = await fetchUsuarios()
    expect(usuarios).toHaveLength(4)
    expect(usuarios[0]).toMatchObject({ id: 'us-1', nombre: 'Ana Pérez' })
  })

  test('fetchUsuario devuelve un usuario o lanza error si no existe', async () => {
    const usuario = await fetchUsuario('us-1')
    expect(usuario.email).toBe('ana.perez@duocuc.cl')

    await expect(fetchUsuario('us-999')).rejects.toThrow('Usuario no encontrado')
  })
})
