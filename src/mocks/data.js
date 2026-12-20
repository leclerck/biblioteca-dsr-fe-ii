const ESTADOS_PRESTAMO = ['activo', 'vencido', 'devuelto']
const ESTADOS_COPIA = ['disponible', 'prestada']

const usuarios = [
  { id: 'us-1', nombre: 'Ana Pérez', email: 'ana.perez@duocuc.cl' },
  { id: 'us-2', nombre: 'Bruno Díaz', email: 'bruno.diaz@duocuc.cl' },
  { id: 'us-3', nombre: 'Carla Gómez', email: 'carla.gomez@duocuc.cl' },
  { id: 'us-4', nombre: 'Diego Martínez', email: 'diego.martinez@duocuc.cl' },
]

const libros = [
  {
    id: 'li-1',
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    ISBN: '978-0307474728',
    genero: 'Novela',
  },
  {
    id: 'li-2',
    titulo: 'Rayuela',
    autor: 'Julio Cortázar',
    ISBN: '978-8437604572',
    genero: 'Novela',
  },
  {
    id: 'li-3',
    titulo: 'Ficciones',
    autor: 'Jorge Luis Borges',
    ISBN: '978-8420633121',
    genero: 'Cuento',
  },
  {
    id: 'li-4',
    titulo: 'Sapiens',
    autor: 'Yuval Noah Harari',
    ISBN: '978-0062316097',
    genero: 'Ensayo',
  },
  {
    id: 'li-5',
    titulo: 'El principito',
    autor: 'Antoine de Saint-Exupéry',
    ISBN: '978-0156012195',
    genero: 'Infantil',
  },
]

const copias = [
  { id: 'co-1', libroId: 'li-1' },
  { id: 'co-2', libroId: 'li-1' },
  { id: 'co-3', libroId: 'li-1' },
  { id: 'co-4', libroId: 'li-2' },
  { id: 'co-5', libroId: 'li-2' },
  { id: 'co-6', libroId: 'li-3' },
  { id: 'co-7', libroId: 'li-4' },
  { id: 'co-8', libroId: 'li-4' },
  { id: 'co-9', libroId: 'li-5' },
  { id: 'co-10', libroId: 'li-5' },
]

const prestamos = [
  {
    id: 'pr-1',
    usuarioId: 'us-1',
    copiaIds: ['co-1', 'co-4'],
    fechaPrestamo: '2026-12-01',
    fechaDevolucion: '2026-12-22',
    estado: 'activo',
  },
  {
    id: 'pr-2',
    usuarioId: 'us-2',
    copiaIds: ['co-6'],
    fechaPrestamo: '2026-11-10',
    fechaDevolucion: '2026-12-01',
    estado: 'vencido',
  },
  {
    id: 'pr-3',
    usuarioId: 'us-3',
    copiaIds: ['co-7', 'co-9'],
    fechaPrestamo: '2026-10-05',
    fechaDevolucion: '2026-10-26',
    estado: 'devuelto',
  },
  {
    id: 'pr-4',
    usuarioId: 'us-3',
    copiaIds: ['co-2', 'co-7', 'co-9'],
    fechaPrestamo: '2026-12-10',
    fechaDevolucion: '2026-12-31',
    estado: 'activo',
  },
]

function getUsuario(id) {
  return usuarios.find((u) => u.id === id) ?? null
}

function getLibro(id) {
  return libros.find((l) => l.id === id) ?? null
}

function getCopia(id) {
  return copias.find((c) => c.id === id) ?? null
}

function isPrestamoAbierto(prestamo) {
  return prestamo.estado !== 'devuelto'
}

function getPrestamoAbiertoDeCopia(copiaId) {
  return (
    prestamos.find((p) => isPrestamoAbierto(p) && p.copiaIds.includes(copiaId)) ??
    null
  )
}

function getEstadoCopia(copiaId) {
  return getPrestamoAbiertoDeCopia(copiaId) ? 'prestada' : 'disponible'
}

function toCopia(copia) {
  return {
    id: copia.id,
    libroId: copia.libroId,
    estado: getEstadoCopia(copia.id),
  }
}

function toCopiaConPrestamo(copia) {
  const prestamo = getPrestamoAbiertoDeCopia(copia.id)
  return {
    ...toCopia(copia),
    prestamo: prestamo
      ? {
          id: prestamo.id,
          estado: prestamo.estado,
          usuario: getUsuario(prestamo.usuarioId),
          fechaPrestamo: prestamo.fechaPrestamo,
          fechaDevolucion: prestamo.fechaDevolucion,
        }
      : null,
  }
}

function toLibroSummary(libro) {
  const copiasDelLibro = copias.filter((c) => c.libroId === libro.id)
  return {
    ...libro,
    copiasTotales: copiasDelLibro.length,
    copiasDisponibles: copiasDelLibro.filter(
      (c) => getEstadoCopia(c.id) === 'disponible',
    ).length,
  }
}

function toLibroDetalle(libro) {
  return {
    ...toLibroSummary(libro),
    copias: copias
      .filter((c) => c.libroId === libro.id)
      .map(toCopiaConPrestamo),
  }
}

function toPrestamoDetalle(prestamo) {
  return {
    id: prestamo.id,
    estado: prestamo.estado,
    usuario: getUsuario(prestamo.usuarioId),
    fechaPrestamo: prestamo.fechaPrestamo,
    fechaDevolucion: prestamo.fechaDevolucion,
    copias: prestamo.copiaIds.map((copiaId) => {
      const copia = getCopia(copiaId)
      const libro = getLibro(copia.libroId)
      return {
        ...toCopia(copia),
        libro: { id: libro.id, titulo: libro.titulo },
      }
    }),
  }
}

export function listUsuarios() {
  return [...usuarios]
}

export function getUsuarioById(id) {
  return getUsuario(id)
}

export function listLibros() {
  return libros.map(toLibroSummary)
}

export function listLibrosDetalle() {
  return libros.map(toLibroDetalle)
}

export function getLibroById(id) {
  const libro = getLibro(id)
  return libro ? toLibroDetalle(libro) : null
}

export function listCopias() {
  return copias.map(toCopia)
}

export function listCopiasByLibroId(libroId) {
  if (!getLibro(libroId)) return null
  return copias.filter((c) => c.libroId === libroId).map(toCopia)
}

export function getCopiaById(id) {
  const copia = getCopia(id)
  return copia ? toCopia(copia) : null
}

export function listPrestamos() {
  return prestamos.map(toPrestamoDetalle)
}

export function getPrestamoById(id) {
  const prestamo = prestamos.find((p) => p.id === id)
  return prestamo ? toPrestamoDetalle(prestamo) : null
}

export { ESTADOS_PRESTAMO, ESTADOS_COPIA }
