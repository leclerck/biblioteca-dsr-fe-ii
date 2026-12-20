const generoStyles = {
  Novela: 'bg-indigo-500/20 text-indigo-300',
  Cuento: 'bg-violet-500/20 text-violet-300',
  Ensayo: 'bg-sky-500/20 text-sky-300',
  Infantil: 'bg-pink-500/20 text-pink-300',
}

export function getGeneroClassName(genero) {
  return generoStyles[genero] || 'bg-slate-800 text-slate-300'
}
