import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import { fetchLibros } from '../api/libros.js'

export const cargarLibros = createAsyncThunk(
  'libros/cargar',
  () => fetchLibros(),
  {
    // Evita repetir la petición si el catálogo ya está cargado o en curso.
    condition: (_, { getState }) => {
      const { status } = getState().libros
      return status !== 'loading' && status !== 'succeeded'
    },
  },
)

const initialState = {
  items: [],
  status: 'idle',
  error: null,
}

const librosSlice = createSlice({
  name: 'libros',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarLibros.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(cargarLibros.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(cargarLibros.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'No se pudieron cargar los libros'
      })
  },
})

export default librosSlice.reducer

export const selectLibros = (state) => state.libros.items
export const selectLibrosStatus = (state) => state.libros.status
export const selectLibrosError = (state) => state.libros.error

const selectGeneroArg = (_, genero) => genero

export const selectGeneros = createSelector([selectLibros], (libros) =>
  [...new Set(libros.map((l) => l.genero))].sort(),
)

export const selectLibrosFiltrados = createSelector(
  [selectLibros, selectGeneroArg],
  (libros, genero) => (genero ? libros.filter((l) => l.genero === genero) : libros),
)

export const selectLibrosPorGenero = createSelector(
  [selectLibrosFiltrados],
  (libros) =>
    libros.reduce((grupos, libro) => {
      grupos[libro.genero] = [...(grupos[libro.genero] ?? []), libro]
      return grupos
    }, {}),
)

export const selectResumenCopias = createSelector(
  [selectLibrosFiltrados],
  (libros) => {
    const totales = libros.reduce((sum, l) => sum + l.copiasTotales, 0)
    const disponibles = libros.reduce((sum, l) => sum + l.copiasDisponibles, 0)
    return {
      titulos: libros.length,
      disponibles,
      prestadas: totales - disponibles,
    }
  },
)
