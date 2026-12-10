import { useState } from 'react'

const materias = ['React', 'JavaScript', 'Python', 'Banco de Dados', 'Inglês']

// Filho 1: recebe a função onAdicionar do pai
function FormularioMeta({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  const [materia, setMateria] = useState(materias[0])
  const [erro, setErro] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    if (!texto.trim()) {
      setErro('Escreva o que você vai estudar.')
      return
    }
    onAdicionar(texto.trim(), materia)
    setTexto('')
    setErro('')
  }

  return (
    <form onSubmit={enviar} noValidate className="grid gap-2 sm:grid-cols-[1fr_170px_auto]">
      <div>
        <label htmlFor="meta" className="sr-only">Nova meta</label>
        <input
          id="meta"
          value={texto}
          onChange={(evento) => {
            setTexto(evento.target.value)
            if (erro) setErro('')
          }}
          placeholder="Ex: revisar useEffect"
          className={`w-full rounded-xl border-2 px-4 py-2.5 focus:outline-none ${
            erro ? 'border-rose-500 bg-rose-50' : 'border-teal-200 focus:border-teal-500'
          }`}
        />
        {erro && <p className="mt-1 text-sm font-bold text-rose-600">{erro}</p>}
      </div>
      <label htmlFor="materia" className="sr-only">Matéria</label>
      <select
        id="materia"
        value={materia}
        onChange={(evento) => setMateria(evento.target.value)}
        className="h-[46px] rounded-xl border-2 border-teal-200 bg-white px-3 focus:border-teal-500 focus:outline-none"
      >
        {materias.map((m) => (
          <option key={m}>{m}</option>
        ))}
      </select>
      <button type="submit" className="h-[46px] rounded-xl bg-teal-600 px-5 font-extrabold text-white hover:bg-teal-700">
        Adicionar
      </button>
    </form>
  )
}

export default FormularioMeta
