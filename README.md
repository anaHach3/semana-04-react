# Semana 04 — Planner de Estudos (Lifting State Up + useEffect)

Entregável 4 de **Desenvolvimento de Interfaces Dinâmicas e Reativas**, feito por **Ana**.

Planner com componentes que **compartilham estado pelo pai** e usam **`useEffect`** para efeitos colaterais: o título da aba muda com as metas pendentes e um cronômetro de foco conta o tempo de estudo.

> **Trabalho em dupla:** este entregável é complementar ao de **Gabriel Januth Souza**. Como o professor pediu, fizemos a atividade em dupla e cada um construiu a própria versão, com tema, dados e identidade visual diferentes (aqui, tudo em turquesa).

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que o terminal mostrar (normalmente `http://localhost:5173`).

## Estrutura

```
src/
├── components/
│   ├── Exercicio/                       ← Parte 1
│   │   ├── PainelAvaliacao.jsx          (pai: guarda a nota)
│   │   ├── Estrelas.jsx                 (filho)
│   │   └── ResumoAvaliacao.jsx          (filho irmão)
│   ├── FormularioMeta/FormularioMeta.jsx ← Parte 2 (Filho 1)
│   ├── ListaMetas/ListaMetas.jsx        ← Parte 2 (Filho 2)
│   └── TempoDeFoco/TempoDeFoco.jsx      ← Parte 3
├── App.jsx                              ← Parte 2 (pai: metas + título da aba)
└── main.jsx
```

## Partes da atividade

### Parte 1 — Avaliação da aula (lifting state up)
**Antes**, a nota ficaria presa dentro de `Estrelas`, e o irmão `ResumoAvaliacao` não teria como saber qual nota foi dada.

**Depois**, o estado subiu para o pai `PainelAvaliacao`:

```jsx
function PainelAvaliacao() {
  const [nota, setNota] = useState(0)
  return (
    <>
      <Estrelas nota={nota} onAvaliar={setNota} />  {/* avisa o pai */}
      <ResumoAvaliacao nota={nota} />                {/* lê a mesma nota */}
    </>
  )
}
```
Clicar na 4ª estrela pinta as estrelas e o resumo ao lado mostra "4/5 · Muito boa".

### Parte 2 — Metas de estudo
- **`App` (pai):** guarda o array `metas` e as funções `adicionarMeta`, `alternarMeta` e `removerMeta` (com spread, `map` e `filter`).
- **`FormularioMeta` (Filho 1):** recebe `onAdicionar`. Meta em branco mostra borda vermelha e mensagem. Também dá para escolher a matéria.
- **`ListaMetas` (Filho 2):** recebe `metas`, `onAlternar` e `onRemover`.
- **Título da aba com `useEffect`:**
  ```jsx
  useEffect(() => {
    document.title = pendentes === 0 ? 'Tudo estudado! 🎉' : `${pendentes} metas pendentes · Planner`
  }, [pendentes])
  ```

### Parte 3 — Tempo de foco (setInterval + cleanup)
```jsx
useEffect(() => {
  if (!rodando) return
  const intervalo = setInterval(() => setSegundos((s) => s + 1), 1000)
  return () => clearInterval(intervalo) // cleanup
}, [rodando])
```
- O timer começa quando a página abre e pode ser **pausado**. Como o efeito depende de `rodando`, ao pausar o cleanup desliga o intervalo, e ao continuar um novo é criado.
- O `clearInterval` no `return` também roda quando o componente sai da tela, evitando timers soltos.

## Parte 4 — Reflexão

> **O que acontece se omitirmos o array de dependências do `useEffect`? Como funciona o fluxo de dados no lifting state up?**

**Sem o array**, o efeito roda **depois de toda renderização**, qualquer que seja o motivo:

| Como chamo | Quando roda |
|---|---|
| `useEffect(fn)` | depois de **todas** as renderizações |
| `useEffect(fn, [])` | só na primeira vez |
| `useEffect(fn, [x])` | na primeira vez e quando `x` muda |

Consequências no planner:
- o título da aba seria reescrito a cada letra digitada no formulário, mesmo sem mudar nada;
- se o efeito chamasse um `set`, ele causaria outra renderização, que rodaria o efeito de novo: **loop infinito**;
- no cronômetro, o intervalo seria destruído e recriado a cada segundo e, sem cleanup, vários intervalos rodariam juntos, acelerando o tempo e vazando memória.

**Fluxo no lifting state up:** no React os dados descem do pai para os filhos por props, e irmãos não se falam diretamente. Quando dois componentes precisam da mesma informação, ela sobe para o pai mais próximo:

1. o estado mora no pai (`App` guarda `metas`);
2. o pai passa os **dados** para baixo (`metas={metas}`);
3. o pai passa **funções** para baixo (`onAdicionar`, `onAlternar`);
4. o filho chama a função quando o usuário age, e o evento "sobe";
5. o pai atualiza o estado e todos os filhos recebem os valores novos.

```
             App  (metas)
        ↙ onAdicionar   metas, onAlternar ↘
FormularioMeta                        ListaMetas
```

Resumindo: **dados descem, eventos sobem**, e existe uma só fonte da verdade.
