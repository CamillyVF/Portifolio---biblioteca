/**
 * Seção "Sobre": retrato (um selo/sigilo em SVG) à esquerda
 * e texto + estatísticas à direita. Em telas pequenas, vira
 * uma única coluna (grid-cols-1 no mobile, 2 colunas no desktop).
 */
export default function About() {
  return (
    <section id="sobre" className="max-w-6xl mx-auto px-[6vw] py-28 grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-14 items-center">
      {/* Moldura com o sigilo (selo arcano em SVG) */}
      <div
        className="relative aspect-[3/4] border border-ember/40 rounded flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #2a1638, #150a1c)',
          boxShadow: 'inset 0 0 60px rgba(0,0,0,0.6), 0 0 40px rgba(0,0,0,0.5)',
        }}
      >
        <div className="absolute inset-2.5 border border-parchment/10 rounded-sm" />
        <svg className="w-[58%] opacity-85" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="92" stroke="#8b4fd9" strokeWidth="1" opacity="0.5" />
          <circle cx="100" cy="100" r="70" stroke="#b388ff" strokeWidth="1" opacity="0.7" />
          <path d="M100 14 L100 186 M14 100 L186 100" stroke="#8b4fd9" strokeWidth="0.6" opacity="0.4" />
          <path d="M100 30 L160 100 L100 170 L40 100 Z" stroke="#b388ff" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="10" fill="#b388ff" opacity="0.8" />
        </svg>
      </div>

      {/* Texto */}
      <div>
        <p className="font-label tracking-[0.35em] text-[0.72rem] text-ember-bright uppercase mb-1">
          Sobre a arquivista
        </p>
        <h2 className="font-display text-parchment text-[1.9rem] my-3 mb-6">
          Quem cuida das estantes
        </h2>

        <p className="text-[1.08rem] leading-[1.85] text-parchment-dim mb-5">
          Trabalho na fronteira entre <strong className="text-ember-bright font-semibold">design</strong> e{' '}
          <strong className="text-ember-bright font-semibold">engenharia</strong>, transformando rascunhos
          soltos em sistemas que se sustentam — como quem organiza pergaminhos
          dispersos em volumes com lombada, índice e nota de rodapé.
        </p>
        <p className="text-[1.08rem] leading-[1.85] text-parchment-dim mb-5">
          Nos últimos anos, catalogei produtos para times pequenos e grandes,
          sempre com a mesma pergunta: <em>isso ainda fará sentido para quem
          chegar depois de mim?</em> Se a resposta for sim, o tomo vai para a
          estante.
        </p>

        <div className="flex gap-10 flex-wrap mt-9">
          {[
            { value: '1', label: 'tomos catalogados' },
            { value: '4', label: 'anos de ofício' },
            { value: '0', label: 'guildas atendidas' },
          ].map((stat) => (
            <div key={stat.label}>
              <b className="block font-display text-[1.6rem] text-ember-bright">{stat.value}</b>
              <span className="font-label text-[0.72rem] tracking-[0.12em] text-parchment-dim">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
