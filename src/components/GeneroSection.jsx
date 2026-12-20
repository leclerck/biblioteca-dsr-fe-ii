import { useState } from 'react'
import LibroCard from './LibroCard.jsx'

const LIBROS_POR_PAGINA = 10

export default function GeneroSection({ genero, libros }) {
  const [pagina, setPagina] = useState(0)

  const totalPaginas = Math.ceil(libros.length / LIBROS_POR_PAGINA)
  const inicio = pagina * LIBROS_POR_PAGINA
  const visibles = libros.slice(inicio, inicio + LIBROS_POR_PAGINA)

  return (
    <section className="mb-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold text-slate-100">{genero}</h2>
        <p className="text-sm text-slate-400">
          Mostrando {inicio + 1}–{inicio + visibles.length} de {libros.length}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((libro) => (
          <LibroCard key={libro.id} libro={libro} />
        ))}
      </div>

      {totalPaginas > 1 && (
        <div className="mt-4 flex items-center justify-end gap-3 text-sm">
          <button
            type="button"
            onClick={() => setPagina((p) => p - 1)}
            disabled={pagina === 0}
            className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 font-medium text-slate-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Anterior
          </button>
          <span className="text-slate-400">
            Página {pagina + 1} de {totalPaginas}
          </span>
          <button
            type="button"
            onClick={() => setPagina((p) => p + 1)}
            disabled={pagina >= totalPaginas - 1}
            className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 font-medium text-slate-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente
          </button>
        </div>
      )}
    </section>
  )
}
