import { useState } from 'react'

// Dados das gavetas. Trocar/adicionar itens aqui atualiza a seção
// inteira automaticamente — não precisa duplicar HTML.
const drawers = [
  {
    roman: 'Gaveta I',
    label: 'Linguagens & Ofício',
    items: [
      { name: 'JavaScript / TypeScript', level: '6 meses' },
      { name: 'Python', level: '1 ano' },
      { name: 'React & Next.js', level: '6 meses' },
      { name: 'Node.js', level: '1 ano' },
    ],
  },
  {
    roman: 'Gaveta II',
    label: 'Encadernação & Sistemas',
    items: [
      { name: 'Arquitetura de APIs', level: 'avançado' },
      { name: 'PostgreSQL', level: 'avançado' },
      { name: 'Infraestrutura cloud', level: 'intermediário' },
      { name: 'Testes automatizados', level: 'avançado' },
    ],
  },
]

/**
 * Uma "gaveta" individual do catálogo. Guarda seu próprio estado
 * (aberta ou fechada) com useState — cada gaveta é independente
 * das outras.
 */
function Drawer({ roman, label, items }) {
  const [open, setOpen] = useState(false)

  const toggle = () => setOpen((prev) => !prev)

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          toggle()
        }
      }}
      className="relative rounded-sm border border-ember/35 px-6 pt-7 pb-6 cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
      style={{
        background: 'linear-gradient(160deg, #3d2356, #1d0f29)',
        boxShadow: open
          ? '0 18px 30px rgba(0,0,0,0.5), 0 0 26px rgba(179,136,255,0.18)'
          : '0 10px 18px rgba(0,0,0,0.45)',
      }}
    >
      {/* puxador da gaveta */}
      <div
        className="absolute top-3.5 left-1/2 -translate-x-1/2 w-9 h-2 rounded"
        style={{
          background: '#0c0710',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.6), 0 0 0 1px rgba(139,79,217,0.25)',
        }}
      />

      <p className="text-center font-display text-[0.62rem] tracking-[0.2em] text-ember mt-1">
        {roman}
      </p>
      <p className="text-center font-label text-[1.05rem] text-candle mt-1.5">{label}</p>

      <div
        className="overflow-hidden transition-all duration-500"
        style={{ maxHeight: open ? '240px' : '0px', opacity: open ? 1 : 0, marginTop: open ? '18px' : '0px' }}
      >
        <ul className="list-none m-0 pt-3.5 border-t border-dashed border-parchment/25">
          {items.map((item) => (
            <li key={item.name} className="flex justify-between gap-2.5 py-1.5 text-[0.92rem] text-parchment-dim">
              <span>{item.name}</span>
              <b className="text-ember-bright font-semibold tabular-nums">{item.level}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/**
 * Seção do catálogo: um grid com 3 gavetas (1 coluna no mobile,
 * 2 no tablet, 3 no desktop).
 */
export default function Catalog() {
  return (
    <section id="catalogo" className="max-w-6xl mx-auto px-[6vw] py-28">
      <div className="text-center mb-16">
        <p className="font-label tracking-[0.35em] text-[0.72rem] text-ember-bright uppercase mb-2.5">
          O catálogo de gavetas
        </p>
        <h2 className="font-display text-parchment text-[clamp(1.8rem,3.6vw,2.8rem)]">
          Habilidades, arquivadas por ordem
        </h2>
        <div className="w-[120px] h-px mx-auto mt-5 bg-gradient-to-r from-transparent via-ember to-transparent" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {drawers.map((drawer) => (
          <Drawer key={drawer.label} {...drawer} />
        ))}
      </div>
    </section>
  )
}
