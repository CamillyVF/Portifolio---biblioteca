import { useEffect, useRef } from 'react'

/**
 * Camada de atmosfera que fica fixa por trás/sobre todo o conteúdo:
 * - partículas de poeira/luz subindo (geradas em JS)
 * - uma vinheta escura nas bordas
 * - uma textura de grão sutil
 *
 * Tudo isso é só decoração, então respeitamos prefers-reduced-motion
 * e não geramos as partículas se o usuário pediu menos animação.
 */
export default function Atmosphere() {
  const motesRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !motesRef.current) return

    const container = motesRef.current
    const count = window.innerWidth < 700 ? 18 : 34
    const elements = []

    for (let i = 0; i < count; i++) {
      const m = document.createElement('div')
      const size = 2 + Math.random() * 3
      const left = Math.random() * 100
      const dur = 14 + Math.random() * 18
      const delay = Math.random() * -dur
      const drift = Math.random() * 60 - 30

      m.style.position = 'absolute'
      m.style.bottom = '-10px'
      m.style.left = left + 'vw'
      m.style.width = size + 'px'
      m.style.height = size + 'px'
      m.style.borderRadius = '50%'
      m.style.background = 'radial-gradient(circle, rgba(179,136,255,0.9), rgba(179,136,255,0))'
      m.style.opacity = (0.25 + Math.random() * 0.5).toFixed(2)
      m.style.animation = `rise ${dur}s linear ${delay}s infinite`
      m.style.setProperty('--drift', drift + 'px')

      container.appendChild(m)
      elements.push(m)
    }

    // injeta a keyframe "rise" (também existe no tailwind.config.js,
    // mas como o --drift é dinâmico por partícula, criamos aqui via CSS puro)
    const styleTag = document.createElement('style')
    styleTag.textContent = `
      @keyframes rise {
        0% { transform: translate(0,0); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translate(var(--drift), -110vh); opacity: 0; }
      }
    `
    document.head.appendChild(styleTag)

    return () => {
      elements.forEach((el) => el.remove())
      styleTag.remove()
    }
  }, [])

  return (
    <>
      {/* partículas */}
      <div ref={motesRef} className="fixed inset-0 z-[2] pointer-events-none mix-blend-screen" />

      {/* vinheta escura nas bordas */}
      <div
        className="fixed inset-0 z-[3] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, transparent 35%, rgba(0,0,0,0.55) 100%)',
        }}
      />

      {/* grão sutil */}
      <div className="grain fixed inset-0 z-[4] pointer-events-none opacity-5" />
    </>
  )
}
