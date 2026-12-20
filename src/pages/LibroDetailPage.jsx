import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { useQuery } from '@apollo/client/react'
import { LIBRO_QUERY } from '../api/queries.js'
import { getGeneroClassName } from '../utils/generos.js'

const estadoPrestamoStyles = {
  activo: 'bg-emerald-500/20 text-emerald-300',
  vencido: 'bg-amber-500/20 text-amber-300',
}

function agruparPrestatarios(copias) {
  const porUsuario = new Map()
  copias
    .filter((copia) => copia.prestamo)
    .forEach((copia) => {
      const { usuario } = copia.prestamo
      const actual = porUsuario.get(usuario.id) ?? { usuario, copias: [] }
      actual.copias.push({ id: copia.id, prestamo: copia.prestamo })
      porUsuario.set(usuario.id, actual)
    })
  return [...porUsuario.values()]
}

function VolverLink() {
  return (
    <Link to="/" className="text-sm font-medium text-indigo-400 hover:underline">
      Volver al catálogo
    </Link>
  )
}

export default function LibroDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { data, loading, error } = useQuery(LIBRO_QUERY, {
    variables: { id },
  })

  // Si se abrió el detalle directamente no hay historial dentro de la app.
  function handleVolver() {
    if (location.key === 'default') navigate('/')
    else navigate(-1)
  }

  if (loading) {
    return <p className="text-slate-400">Cargando detalle…</p>
  }

  if (error) {
    return (
      <div className="space-y-4">
        <p className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
          No se pudo cargar el libro.
        </p>
        <VolverLink />
      </div>
    )
  }

  const libro = data?.libro

  if (!libro) {
    return (
      <div className="space-y-4">
        <p className="rounded-md border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-amber-300">
          Libro no encontrado.
        </p>
        <VolverLink />
      </div>
    )
  }

  const copiasDisponibles = libro.copias.filter((c) => c.estado === 'disponible').length
  const copiasPrestadas = libro.copias.length - copiasDisponibles
  const prestatarios = agruparPrestatarios(libro.copias)

  return (
    <section>
      <button
        type="button"
        onClick={handleVolver}
        className="mb-4 inline-block text-sm font-medium text-indigo-400 hover:underline"
      >
        ← Volver
      </button>

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold text-slate-100">{libro.titulo}</h1>
            <span
              className={`rounded px-2 py-1 text-xs font-medium ${getGeneroClassName(libro.genero)}`}
            >
              {libro.genero}
            </span>
          </div>
          <p className="text-slate-300">{libro.autor}</p>
          <p className="text-sm text-slate-400">ISBN {libro.ISBN}</p>
        </div>
        <dl className="flex gap-3">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-right">
            <dt className="text-xs uppercase tracking-wide text-emerald-300">Disponibles</dt>
            <dd className="text-2xl font-semibold text-emerald-400">{copiasDisponibles}</dd>
          </div>
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-right">
            <dt className="text-xs uppercase tracking-wide text-amber-300">Prestadas</dt>
            <dd className="text-2xl font-semibold text-amber-400">{copiasPrestadas}</dd>
          </div>
        </dl>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-slate-100">
        Usuarios con copias prestadas
      </h2>

      {prestatarios.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-700 bg-slate-900 p-6 text-center text-slate-400">
          Nadie tiene copias de este libro en este momento.
        </p>
      ) : (
        <ul className="space-y-3">
          {prestatarios.map(({ usuario, copias }) => (
            <li
              key={usuario.id}
              className="rounded-lg border border-slate-800 bg-slate-900 p-5"
            >
              <p className="font-semibold text-slate-100">{usuario.nombre}</p>
              <p className="mb-3 text-sm text-slate-400">{usuario.email}</p>
              <ul className="space-y-2 text-sm">
                {copias.map(({ id: copiaId, prestamo }) => (
                  <li
                    key={copiaId}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-slate-800/70 px-3 py-2"
                  >
                    <span className="text-slate-300">
                      Copia <span className="font-mono text-slate-100">{copiaId}</span> · prestada
                      el {prestamo.fechaPrestamo} · devolver el {prestamo.fechaDevolucion}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-medium capitalize ${
                        estadoPrestamoStyles[prestamo.estado] ||
                        'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {prestamo.estado}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
