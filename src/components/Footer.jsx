/**
 * Rodapé simples. O ano é calculado automaticamente com
 * new Date().getFullYear(), então nunca fica desatualizado.
 */
export default function Footer() {
  return (
    <footer className="text-center px-[6vw] pt-10 pb-12 font-label text-[0.78rem] text-parchment-dim tracking-[0.08em] opacity-70">
      © {new Date().getFullYear()} Camilly Costa — catalogado à luz de vela. Todos os tomos reservados.
    </footer>
  )
}
