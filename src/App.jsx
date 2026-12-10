import { useEffect, useState } from 'react'
import PainelAvaliacao from './components/Exercicio/PainelAvaliacao'
import FormularioMeta from './components/FormularioMeta/FormularioMeta'
import ListaMetas from './components/ListaMetas/ListaMetas'
import TempoDeFoco from './components/TempoDeFoco/TempoDeFoco'

const iniciais = [
  { id: 1, texto: 'Assistir à aula de useEffect', materia: 'React', feita: true },
  { id: 2, texto: 'Fazer os exercícios de listas', materia: 'Python', feita: false },
  { id: 3, texto: 'Ler sobre lifting state up', materia: 'React', feita: false },
]

function Bloco({ titulo, descricao, children }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-teal-100">
      <h2 className="text-lg font-extrabold text-teal-900">{titulo}</h2>
      <p className="mb-4 text-sm text-slate-500">{descricao}</p>
      {children}
    </section>
  )
}

// Pai: guarda o estado das metas e compartilha com o formulário e a lista
function App() {
  const [metas, setMetas] = useState(iniciais)
  const pendentes = metas.filter((meta) => !meta.feita).length

  // Atualiza o título da aba só quando o número de pendentes muda
  useEffect(() => {
    document.title =
      pendentes === 0 ? 'Tudo estudado! 🎉' : `${pendentes} ${pendentes === 1 ? 'meta pendente' : 'metas pendentes'} · Planner`
  }, [pendentes])

  function adicionarMeta(texto, materia) {
    setMetas((atual) => [...atual, { id: Date.now(), texto, materia, feita: false }])
  }

  function alternarMeta(id) {
    setMetas((atual) => atual.map((meta) => (meta.id === id ? { ...meta, feita: !meta.feita } : meta)))
  }

  function removerMeta(id) {
    setMetas((atual) => atual.filter((meta) => meta.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-teal-50 text-slate-800">
      <header className="mx-auto max-w-5xl px-4 pt-10">
        <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-teal-600">Semana 04</p>
        <h1 className="text-4xl font-extrabold text-teal-900">Planner de Estudos da Ana</h1>
        <p className="mt-1 text-slate-600">Estado compartilhado entre componentes e efeitos com useEffect.</p>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Bloco titulo="Parte 1 — Avaliação da aula" descricao="As estrelas e o resumo são irmãos; a nota fica no componente pai.">
            <PainelAvaliacao />
          </Bloco>

          <Bloco titulo="Parte 2 — Metas de estudo" descricao="Olhe o título da aba: ele muda com a quantidade de metas pendentes.">
            <div className="mb-4 flex gap-3 text-sm font-bold">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">{pendentes} pendentes</span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">{metas.length - pendentes} feitas</span>
            </div>
            <FormularioMeta onAdicionar={adicionarMeta} />
            <div className="mt-4">
              <ListaMetas metas={metas} onAlternar={alternarMeta} onRemover={removerMeta} />
            </div>
          </Bloco>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <h2 className="mb-2 text-lg font-extrabold text-teal-900">Parte 3</h2>
          <TempoDeFoco />
        </aside>
      </main>
    </div>
  )
}

export default App
