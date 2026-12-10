import { useState } from 'react'
import Estrelas from './Estrelas'
import ResumoAvaliacao from './ResumoAvaliacao'

// Parte 1: o estado "nota" subiu para o pai, que compartilha com os dois filhos irmãos
function PainelAvaliacao() {
  const [nota, setNota] = useState(0)

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-teal-50 p-5 sm:flex-row sm:justify-between">
      <div>
        <p className="font-bold text-teal-900">O que achou da aula de React?</p>
        <Estrelas nota={nota} onAvaliar={setNota} />
      </div>
      <ResumoAvaliacao nota={nota} />
    </div>
  )
}

export default PainelAvaliacao
