// Dados das prateleiras. Cada prateleira tem um título de seção
// e uma lista de "livros" (projetos). Adicionar um projeto novo
// é só adicionar um objeto na lista certa.
const shelves = [
  {
    tag: 'Seção de Ferramentas',
    books: [
      {
        number: 'Tomo Nº 01',
        title: 'Baixar videos do YouTube',
        description: 'Script de linha de comando para baixar vídeos usando a API não-oficial do YouTube.',
        tags: 'Node.js · ytdl-core · Python',
        gradient: 'linear-gradient(160deg,#5a2f8f,#2e1758)',
      },
      {
        number: 'Tomo Nº 02',
        title: 'Sendo escrito',
        description: 'Este livro esta sendo escrito e ainda não tem um projeto específico.',
        tags: '',
        gradient: 'linear-gradient(160deg,#3a2f6e,#1c1a3c)',
      },
      {
        number: 'Tomo Nº 03',
        title: 'Sendo escrito',
        description: 'Este livro esta sendo escrito e ainda não tem um projeto específico.',
        tags: '',
        gradient: 'linear-gradient(160deg,#3a2f6e,#1c1a3c)',
      },
    ],
  },
  {
    tag: 'Seção de Estudos',
    books: [
      {
        number: 'Tomo Nº 04',
        title: 'DevOps ',
        description: 'Estudo de práticas e ferramentas de DevOps para melhorar a eficiência do desenvolvimento e implantação de software.',
        gradient: 'linear-gradient(160deg,#4a2d70,#2a1840)',
      },
      {
        number: 'Tomo Nº 05',
        title: 'Oráculo de cybersegurança',
        description: 'Estudo sobre estratégias e ferramentas de proteção contra ameaças cibernéticas.',
        gradient: 'linear-gradient(160deg,#39296b,#1d1338)',
      },
      {
        number: 'Tomo Nº 06',
        title: 'Grimório de Onboarding',
        description: 'Fluxo de boas-vindas gamificado que reduziu o abandono inicial de usuários em 32%.',
        tags: 'Figma · React · Framer Motion',
        gradient: 'linear-gradient(160deg,#7a3fc2,#3a1c5e)',
      },
    ],
  },
]

/** Um único "livro" (cartão de projeto) na prateleira. */
function Book({ number, title, description, tags, gradient }) {
  return (
    <a
      href="#"
      className="w-[150px] min-h-[230px] rounded-l-sm rounded-r-lg px-3.5 py-4.5 flex flex-col justify-between no-underline text-parchment transition-transform duration-300 hover:-translate-y-3.5 hover:-rotate-1"
      style={{
        background: gradient,
        boxShadow:
          '2px 4px 10px rgba(0,0,0,0.5), inset -3px 0 0 rgba(0,0,0,0.25), inset 3px 0 0 rgba(255,255,255,0.06)',
      }}
    >
      <span className="font-display text-[0.62rem] tracking-[0.18em] opacity-75">{number}</span>
      <div>
        <h3 className="font-label text-[1.15rem] leading-tight my-2.5">{title}</h3>
        <p className="text-[0.82rem] leading-snug opacity-85 mb-3">{description}</p>
      </div>
      <span className="text-[0.7rem] tracking-wide italic opacity-80">{tags}</span>
    </a>
  )
}

/** Uma fileira de prateleira: etiqueta + livros + a tábua de madeira embaixo. */
function ShelfRow({ tag, books }) {
  return (
    <div className="relative">
      <p className="absolute -top-6 left-0 font-label text-[0.78rem] tracking-[0.15em] text-ember">
        {tag}
      </p>
      <div className="flex gap-4.5 items-end flex-wrap justify-center pb-3.5">
        {books.map((book) => (
          <Book key={book.number} {...book} />
        ))}
      </div>
      <div
        className="h-4 rounded-sm"
        style={{
          background: 'linear-gradient(180deg, #4a2d6b, #1d0f29)',
          boxShadow: '0 6px 10px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,255,255,0.07)',
        }}
      />
    </div>
  )
}

/** Seção completa da estante, com as duas fileiras de prateleira. */
export default function Shelf() {
  return (
    <section id="estante" className="max-w-6xl mx-auto px-[6vw] py-28">
      <div className="text-center mb-16">
        <p className="font-label tracking-[0.35em] text-[0.72rem] text-ember-bright uppercase mb-2.5">
          A estante principal
        </p>
        <h2 className="font-display text-parchment text-[clamp(1.8rem,3.6vw,2.8rem)]">
          Tomos selecionados
        </h2>
        <div className="w-[120px] h-px mx-auto mt-5 bg-gradient-to-r from-transparent via-ember to-transparent" />
      </div>

      <div className="flex flex-col gap-14">
        {shelves.map((shelf) => (
          <ShelfRow key={shelf.tag} {...shelf} />
        ))}
      </div>
    </section>
  )
}
