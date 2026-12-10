// Filho 2: recebe o array de metas e as funções do pai
function ListaMetas({ metas, onAlternar, onRemover }) {
  if (metas.length === 0) {
    return <p className="rounded-2xl bg-teal-50 p-5 text-center text-teal-800">Nenhuma meta por enquanto. Que tal adicionar uma?</p>
  }

  return (
    <ul className="space-y-2">
      {metas.map((meta) => (
        <li key={meta.id} className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 transition ${meta.feita ? 'border-emerald-100 bg-emerald-50' : 'border-teal-100 bg-white'}`}>
          <input
            type="checkbox"
            id={`meta-${meta.id}`}
            checked={meta.feita}
            onChange={() => onAlternar(meta.id)}
            className="h-5 w-5 accent-teal-600"
          />
          <label htmlFor={`meta-${meta.id}`} className={`flex-1 cursor-pointer ${meta.feita ? 'text-slate-400 line-through' : 'font-semibold'}`}>
            {meta.texto}
          </label>
          <span className="rounded-full bg-cyan-100 px-2.5 py-0.5 text-xs font-bold text-cyan-800">{meta.materia}</span>
          <button type="button" onClick={() => onRemover(meta.id)} className="text-sm font-bold text-rose-500 hover:underline">
            Excluir
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ListaMetas
