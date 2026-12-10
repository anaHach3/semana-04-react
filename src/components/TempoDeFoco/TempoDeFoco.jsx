import { useEffect, useState } from 'react'

function formatar(totalSegundos) {
  const minutos = String(Math.floor(totalSegundos / 60)).padStart(2, '0')
  const segundos = String(totalSegundos % 60).padStart(2, '0')
  return `${minutos}:${segundos}`
}

// Parte 3: cronômetro de foco com setInterval e cleanup
function TempoDeFoco() {
  const [segundos, setSegundos] = useState(0)
  const [rodando, setRodando] = useState(true)

  useEffect(() => {
    if (!rodando) return

    const intervalo = setInterval(() => {
      setSegundos((anterior) => anterior + 1)
    }, 1000)

    // cleanup: desliga o timer ao pausar ou quando o componente sai da tela
    return () => clearInterval(intervalo)
  }, [rodando])

  return (
    <div className="rounded-3xl bg-gradient-to-br from-teal-600 to-cyan-700 p-6 text-center text-white">
      <p className="text-sm font-bold uppercase tracking-widest text-teal-100">Tempo de foco</p>
      <p className="my-2 font-mono text-6xl font-bold tabular-nums">{formatar(segundos)}</p>
      <p className="mb-4 text-sm text-teal-100">{rodando ? 'Contando desde que a página abriu...' : 'Pausado'}</p>
      <div className="flex justify-center gap-2">
        <button type="button" onClick={() => setRodando((r) => !r)} className="rounded-full bg-white px-5 py-2 font-extrabold text-teal-700 hover:bg-teal-50">
          {rodando ? 'Pausar' : 'Continuar'}
        </button>
        <button type="button" onClick={() => setSegundos(0)} className="rounded-full border-2 border-white/60 px-5 py-2 font-bold hover:bg-white/10">
          Zerar
        </button>
      </div>
    </div>
  )
}

export default TempoDeFoco
