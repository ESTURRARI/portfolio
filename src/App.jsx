import { useState } from 'react'
import { perfil, habilidades, projetos, estudosDeCaso } from './data'

const links = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'cases', label: 'Estudos de caso' },
  { id: 'contato', label: 'Contato' },
]

function Tag({ children }) {
  return (
    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
      {children}
    </span>
  )
}

function Secao({ id, titulo, subtitulo, children }) {
  return (
    <section id={id} data-testid={`secao-${id}`} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <h2 className="text-3xl font-bold text-ink">{titulo}</h2>
      {subtitulo && <p className="mt-2 text-slate-500">{subtitulo}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Header() {
  const [aberto, setAberto] = useState(false)
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#topo" className="text-lg font-bold text-ink">
          Gabriella<span className="text-rose">.</span>
        </a>
        <button
          className="rounded-md p-2 text-ink md:hidden"
          aria-label="Abrir menu"
          data-testid="botao-menu"
          onClick={() => setAberto(!aberto)}
        >
          ☰
        </button>
        <ul
          data-testid="menu"
          className={`${aberto ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-4 border-b border-slate-200 bg-white px-6 py-4 md:static md:flex md:w-auto md:flex-row md:border-0 md:p-0`}
        >
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setAberto(false)}
                className="text-sm font-medium text-slate-600 hover:text-rose"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="topo" className="bg-ink text-white">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-pink-300">Olá, eu sou</p>
        <h1 data-testid="nome" className="mt-3 text-5xl font-extrabold md:text-6xl">
          {perfil.nome}
        </h1>
        <p className="mt-4 text-lg text-indigo-200">{perfil.titulo}</p>
        <p className="mt-6 max-w-2xl leading-relaxed text-indigo-100">{perfil.resumo}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projetos" className="rounded-lg bg-rose px-5 py-3 font-semibold text-white hover:bg-pink-600">
            Ver projetos
          </a>
          <a
            href="#contato"
            className="rounded-lg border border-indigo-300 px-5 py-3 font-semibold text-white hover:bg-white/10"
          >
            Fale comigo
          </a>
        </div>
      </div>
    </section>
  )
}

function Sobre() {
  const fatos = [
    ['Formação', 'Técnico em Desenvolvimento de Sistemas (SENAI) e Sistemas de Informação (Wyden, cursando)'],
    ['Experiência', 'Aprendiz Técnica em Desenvolvimento de Sistemas na Robert Bosch'],
    ['Destaque', '3º lugar em hackathon com o projeto Salus'],
    ['Idiomas', 'Inglês B2'],
    ['Modelo de trabalho', 'Disponível para trabalho 100% remoto'],
  ]
  return (
    <Secao id="sobre" titulo="Sobre mim">
      <dl className="grid gap-4 sm:grid-cols-2">
        {fatos.map(([t, d]) => (
          <div key={t} className="rounded-xl border border-slate-200 bg-white p-5">
            <dt className="text-xs font-semibold uppercase tracking-wider text-rose">{t}</dt>
            <dd className="mt-1 text-slate-700">{d}</dd>
          </div>
        ))}
      </dl>
    </Secao>
  )
}

function Habilidades() {
  return (
    <Secao id="habilidades" titulo="Habilidades">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {habilidades.map((h) => (
          <div key={h.area} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-ink">{h.area}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {h.itens.map((i) => (
                <Tag key={i}>{i}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Secao>
  )
}

function Projetos() {
  const categorias = ['Todos', ...new Set(projetos.map((p) => p.categoria))]
  const [filtro, setFiltro] = useState('Todos')
  const lista = filtro === 'Todos' ? projetos : projetos.filter((p) => p.categoria === filtro)

  return (
    <Secao id="projetos" titulo="Projetos" subtitulo="Projetos pessoais com código aberto no GitHub.">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos">
        {categorias.map((c) => (
          <button
            key={c}
            data-testid={`filtro-${c}`}
            aria-pressed={filtro === c}
            onClick={() => setFiltro(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filtro === c ? 'bg-ink text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-ink'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {lista.map((p) => (
          <article key={p.nome} data-testid="card-projeto" className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-rose">{p.categoria}</span>
            <h3 className="mt-1 text-xl font-bold text-ink">{p.nome}</h3>
            <p className="mt-2 flex-1 text-slate-600">{p.descricao}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tecnologias.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <a href={p.link} target="_blank" rel="noreferrer" className="mt-5 font-semibold text-indigo-700 hover:text-rose">
              Ver código →
            </a>
          </article>
        ))}
      </div>
    </Secao>
  )
}

function EstudosDeCaso() {
  return (
    <Secao
      id="cases"
      titulo="Estudos de caso"
      subtitulo="Projetos desenvolvidos na Robert Bosch. O código é interno, então mostro o problema, a solução e o meu papel."
    >
      <div className="space-y-5">
        {estudosDeCaso.map((c) => (
          <article key={c.nome} data-testid="card-case" className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-bold text-ink">{c.nome}</h3>
              <span className="text-sm text-slate-500">{c.contexto}</span>
            </div>
            <dl className="mt-4 grid gap-4 md:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-rose">Problema</dt>
                <dd className="mt-1 text-slate-600">{c.problema}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-rose">Solução</dt>
                <dd className="mt-1 text-slate-600">{c.solucao}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-rose">Meu papel</dt>
                <dd className="mt-1 text-slate-600">{c.papel}</dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.tecnologias.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            {c.figma && (
              <a href={c.figma} target="_blank" rel="noreferrer" className="mt-4 inline-block font-semibold text-indigo-700 hover:text-rose">
                Ver protótipo no Figma →
              </a>
            )}
          </article>
        ))}
      </div>
    </Secao>
  )
}

function Contato() {
  return (
    <Secao id="contato" titulo="Contato" subtitulo="Aberta a oportunidades em Desenvolvimento, UI/UX, QA/Testes e Product Owner.">
      <div className="flex flex-wrap gap-3">
        <a data-testid="link-email" href={`mailto:${perfil.email}`} className="rounded-lg bg-ink px-5 py-3 font-semibold text-white hover:bg-indigo-900">
          {perfil.email}
        </a>
        <a data-testid="link-github" href={perfil.github} target="_blank" rel="noreferrer" className="rounded-lg bg-white px-5 py-3 font-semibold text-ink ring-1 ring-slate-200 hover:ring-ink">
          GitHub
        </a>
        {perfil.linkedin && (
          <a href={perfil.linkedin} target="_blank" rel="noreferrer" className="rounded-lg bg-white px-5 py-3 font-semibold text-ink ring-1 ring-slate-200 hover:ring-ink">
            LinkedIn
          </a>
        )}
      </div>
    </Secao>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Habilidades />
        <Projetos />
        <EstudosDeCaso />
        <Contato />
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {perfil.nome} · {perfil.cidade}
      </footer>
    </>
  )
}
