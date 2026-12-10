const textos = ['Ainda sem nota', 'Precisa melhorar', 'Mais ou menos', 'Boa', 'Muito boa', 'Excelente!']

// Filho 2 (irmão): lê a mesma nota que veio do pai
function ResumoAvaliacao({ nota }) {
  return (
    <div className="rounded-2xl bg-white px-5 py-3 text-center shadow-sm">
      <p className="text-3xl font-extrabold text-teal-600">{nota}/5</p>
      <p className="text-sm font-bold text-slate-500">{textos[nota]}</p>
    </div>
  )
}

export default ResumoAvaliacao
