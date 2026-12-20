import { Link } from 'react-router'
import { getGeneroClassName } from '../utils/generos.js'

export default function LibroCard({ libro }) {
  const { id, titulo, autor, genero, copiasTotales, copiasDisponibles } = libro
  const copiasPrestadas = copiasTotales - copiasDisponibles
  const porcentajeDisponible =
    copiasTotales > 0 ? (copiasDisponibles / copiasTotales) * 100 : 0

  return (
    <Link
      to={`/libros/${id}`}
      className="flex h-full flex-col rounded-lg border border-slate-800 bg-slate-900 p-5 transition hover:border-indigo-400/60 hover:bg-slate-900/80"
    >
      <div className="mb-1 flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-100">{titulo}</h3>
        <span
          className={`shrink-0 rounded px-2 py-1 text-xs font-medium ${getGeneroClassName(genero)}`}
        >
          {genero}
        </span>
      </div>
      <p className="mb-4 text-sm text-slate-400">{autor}</p>

      <div className="mt-auto">
        <div className="mb-2 h-2 overflow-hidden rounded-full bg-amber-500/25">
          <div
            className="h-full rounded-full bg-emerald-400"
            style={{ width: `${porcentajeDisponible}%` }}
          />
        </div>
        <dl className="flex justify-between gap-4 text-sm">
          <div>
            <dt className="text-slate-400">Disponibles</dt>
            <dd className="font-semibold text-emerald-400">{copiasDisponibles}</dd>
          </div>
          <div className="text-right">
            <dt className="text-slate-400">Prestadas</dt>
            <dd className="font-semibold text-amber-400">{copiasPrestadas}</dd>
          </div>
        </dl>
      </div>
    </Link>
  )
}
