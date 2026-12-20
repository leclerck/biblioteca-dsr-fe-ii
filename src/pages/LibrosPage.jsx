import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { fetchLibros } from '../api/libros.js'
import GeneroSection from '../components/GeneroSection.jsx'

function agruparPorGenero(libros) {
  return libros.reduce((grupos, libro) => {
    grupos[libro.genero] = [...(grupos[libro.genero] ?? []), libro]
    return grupos
  }, {})
}

export default function LibrosPage() {
  const [libros, setLibros] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const generoSeleccionado = searchParams.get('genero') ?? ''

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchLibros()
        if (!cancelled) setLibros(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  function handleGeneroChange(genero) {
    setSearchParams(genero ? { genero } : {})
  }

  if (loading) {
    return <p className="text-slate-400">Cargando libros…</p>
  }

  if (error) {
    return (
      <p className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
        {error}
      </p>
    )
  }

  if (libros.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900 p-8 text-center">
        <p className="text-slate-400">Aún no hay libros en el catálogo.</p>
      </div>
    )
  }

  const generos = [...new Set(libros.map((l) => l.genero))].sort()
  const librosFiltrados = generoSeleccionado
    ? libros.filter((l) => l.genero === generoSeleccionado)
    : libros
  const grupos = agruparPorGenero(librosFiltrados)

  const copiasTotales = librosFiltrados.reduce((sum, l) => sum + l.copiasTotales, 0)
  const copiasDisponibles = librosFiltrados.reduce(
    (sum, l) => sum + l.copiasDisponibles,
    0,
  )
  const copiasPrestadas = copiasTotales - copiasDisponibles

  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-100">Catálogo</h1>
        <p className="mt-1 text-slate-400">
          Elige un libro para ver quién tiene sus copias prestadas.
        </p>
      </div>

      <dl className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-slate-400">Títulos</dt>
          <dd className="text-2xl font-semibold text-slate-100">
            {librosFiltrados.length}
          </dd>
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-emerald-300">
            Copias disponibles
          </dt>
          <dd className="text-2xl font-semibold text-emerald-400">{copiasDisponibles}</dd>
        </div>
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-amber-300">
            Copias prestadas
          </dt>
          <dd className="text-2xl font-semibold text-amber-400">{copiasPrestadas}</dd>
        </div>
      </dl>

      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por género">
        {['', ...generos].map((genero) => {
          const activo = genero === generoSeleccionado
          return (
            <button
              key={genero || 'todos'}
              type="button"
              onClick={() => handleGeneroChange(genero)}
              aria-pressed={activo}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                activo
                  ? 'bg-indigo-500 text-white'
                  : 'border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {genero || 'Todos'}
            </button>
          )
        })}
      </div>

      {Object.keys(grupos).length === 0 ? (
        <p className="rounded-md border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-amber-300">
          No hay libros del género “{generoSeleccionado}”.
        </p>
      ) : (
        Object.keys(grupos)
          .sort()
          .map((genero) => (
            <GeneroSection key={genero} genero={genero} libros={grupos[genero]} />
          ))
      )}
    </section>
  )
}
