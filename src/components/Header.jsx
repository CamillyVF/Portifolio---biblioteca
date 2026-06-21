const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#estante', label: 'Estante' },
  { href: '#contato', label: 'Contato' },
]

/**
 * Cabeçalho fixo no topo da página, com o "logo" (nome) à esquerda
 * e o menu de navegação à direita. Em telas pequenas o menu some
 * (poderia evoluir para um menu hambúrguer, mas mantemos simples).
 */
export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5vw] py-5 bg-gradient-to-b from-[rgba(15,9,5,0.92)] to-transparent">
      <a
        href="#topo"
        className="font-display font-bold text-[1.15rem] tracking-[0.08em] text-ember-bright no-underline"
      >
        Camilly Costa
        <span className="block font-label text-[0.75rem] text-parchment-dim tracking-[0.25em] mt-0.5">
          arquivista de códices
        </span>
      </a>

      <nav className="hidden md:flex gap-7 font-label text-[0.85rem] tracking-[0.12em]">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="relative text-parchment-dim no-underline pb-1 transition-colors hover:text-ember-bright
                       after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-ember-bright
                       after:transition-[width] after:duration-300 hover:after:w-full"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
