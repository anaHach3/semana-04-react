// Filho 1: não guarda estado, só mostra a nota e avisa o pai quando clicam
function Estrelas({ nota, onAvaliar }) {
  return (
    <div className="mt-1 flex gap-1">
      {[1, 2, 3, 4, 5].map((valor) => (
        <button
          key={valor}
          type="button"
          onClick={() => onAvaliar(valor)}
          aria-label={`Dar nota ${valor}`}
          className={`text-3xl transition hover:scale-110 ${valor <= nota ? 'text-amber-400' : 'text-slate-300'}`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

export default Estrelas
