/**
 * Seção inicial (hero). É a primeira coisa que a pessoa vê:
 * a "vela" animada, o título principal e os botões de chamada
 * para ação (CTA).
 */
export default function Hero() {
  return (
    <section
      id="topo"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-[6vw] pt-32 pb-20"
      style={{
        background:
          'linear-gradient(180deg, #0c0710 0%, #150a1c 55%, #1d0f29 100%)',
      }}
    >
      {/* Vela: o "pavio" é a div .flame, animada com a keyframe flicker */}
      <div className="relative w-1.5 h-[46px] mx-auto mb-4">
        <div
          className="absolute -top-[22px] left-1/2 -translate-x-1/2 w-3.5 h-6 rounded-[50%/60%_60%_40%_40%] animate-flicker"
          style={{
            background:
              'radial-gradient(circle at 50% 70%, #d7b8ff 0%, #8b4fd9 55%, transparent 80%)',
            boxShadow: '0 0 24px 6px rgba(179,136,255,0.55)',
          }}
        />
        <div className="w-1.5 h-[46px] mx-auto rounded bg-gradient-to-b from-[#f3e3bd] to-[#cdb27e]" />
      </div>

      <p className="font-label tracking-[0.35em] text-[0.72rem] text-ember-bright uppercase mb-4 opacity-90">
        Bem-vindo(a) ao acervo
      </p>

      <h1
        className="font-display font-black leading-[1.05] mb-4 text-parchment"
        style={{
          fontSize: 'clamp(2.6rem, 7vw, 5.6rem)',
        }}
      >
        A biblioteca
        <br />
        <span className="text-ember-bright">não dorme.</span>
      </h1>

      <p className="max-w-[620px] mx-auto mb-9 text-[1.18rem] italic text-parchment-dim leading-relaxed">
        Eu sou Camilly Costa — catalogo ideias dispersas, restauro projetos
        esquecidos e encaderno código em volumes que outras pessoas
        conseguem ler. Cada projeto aqui é um tomo na estante; cada
        habilidade, uma gaveta no catálogo.
      </p>

      <div className="flex gap-4 flex-wrap justify-center">
        <a
          href="#estante"
          className="font-label tracking-[0.1em] text-[0.85rem] px-7 py-3.5 rounded-sm border border-ember bg-ember text-[#1a0f09] no-underline transition-all hover:bg-ember-bright hover:shadow-[0_0_22px_rgba(179,136,255,0.5)]"
        >
          Explorar a estante
        </a>
        <a
          href="#contato"
          className="font-label tracking-[0.1em] text-[0.85rem] px-7 py-3.5 rounded-sm border border-ember text-parchment-dim no-underline transition-all hover:border-ember-bright hover:text-ember-bright"
        >
          Enviar uma coruja
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-label text-[0.7rem] tracking-[0.3em] text-parchment-dim opacity-70 flex flex-col items-center gap-2">
        <div className="w-px h-8 bg-gradient-to-b from-ember-bright to-transparent animate-drip" />
        role para dentro
      </div>
    </section>
  )
}
