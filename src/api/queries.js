import { gql } from '@apollo/client'

export const LIBRO_QUERY = gql`
  query GetLibro($id: ID!) {
    libro(id: $id) {
      id
      titulo
      autor
      ISBN
      genero
        copias {
          id
          estado
          prestamo {
            id
            estado
            usuario {
              id
              nombre
              email
            }
            fechaPrestamo
            fechaDevolucion
          }
        }
      }
    }
  }
`
export const LIBROS_QUERY = gql`
  query GetLibros {
    libros {
      id
      titulo
      autor
      ISBN
      genero
      copias {
        id
        estado
        prestamo {
          id
          estado
          usuario {
            id
            nombre
            email
          }
          fechaPrestamo
          fechaDevolucion
        }
      }
    }
  }
`
export const USUARIO_QUERY = gql`
  query GetUsuario($id: ID!) {
    usuario(id: $id) {
      id
      nombre
      email
    }
  }
`
export const USUARIOS_QUERY = gql`
  query GetUsuarios {
    usuarios {
      id
      nombre
      email
    }
  }
`

  export const PRESTAMO_QUERY = gql`
    query GetPrestamo($id: ID!) {
      prestamo(id: $id) {
        id
        estado
        copias {
          id
          libro {
            id
            titulo
          }
        }
        usuario {
          id
          nombre
          email
        }
        fechaPrestamo
        fechaDevolucion
      }
    }
`

export const PRESTAMOS_QUERY = gql`
  query GetPrestamos {
    prestamos {
      id
      estado
      copias {
        id
        estado
        libro {
          id
          titulo
        }
      }
      usuario {
        id
        nombre
        email
      }
      fechaPrestamo
      fechaDevolucion
    }
  }
`
export const COPIAS_QUERY = gql`
  query GetCopias {
    copias {
      id
      estado
    }
  }
`
export const COPIA_QUERY = gql`
  query GetCopia($id: ID!) {
    copia(id: $id) {
      id
      estado
    }
  }
`