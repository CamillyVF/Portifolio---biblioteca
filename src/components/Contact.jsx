import { useState } from 'react'

/**
 * Seção de contato. O formulário usa useState para controlar os
 * campos (nome, email, mensagem) e para mostrar uma confirmação
 * animada no botão depois do envio.
 *
 * IMPORTANTE: este formulário não envia para nenhum servidor de
 * verdade. Para conectar a um backend real, troque a função
 * handleSubmit por uma chamada fetch/axios para sua API, ou use
 * um serviço como Formspree / EmailJS.
 */
export default function Contact() {
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent'

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')

    // Simula o envio (troque por uma chamada de API real)
    setTimeout(() => {
      setStatus('sent')
      setForm({ nome: '', email: '', mensagem: '' })
      setTimeout(() => setStatus('idle'), 2600)
    }, 600)
  }

  return (
    <section id="contato" className="max-w-6xl mx-auto px-[6vw] py-28 text-center">
      <div className="text-center mb-10">
        <p className="font-label tracking-[0.35em] text-[0.72rem] text-ember-bright uppercase mb-2.5">
          Envie sua mensagem
        </p>
        <h2 className="font-display text-parchment text-[clamp(1.8rem,3.6vw,2.8rem)]">
          Bata na porta da biblioteca
        </h2>
        <div className="w-[120px] h-px mx-auto mt-5 bg-gradient-to-r from-transparent via-ember to-transparent" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-[560px] mx-auto rounded-md px-9 py-10 border border-ember/30"
        style={{
          background: 'linear-gradient(160deg, #2d1840, #150a1c)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
        }}
      >
        <div className="mb-5 text-left">
          <label htmlFor="nome" className="block font-label text-[0.78rem] tracking-[0.1em] text-ember-bright mb-2">
            Seu nome
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            placeholder="Como devo chamá-lo(a)?"
            required
            value={form.nome}
            onChange={handleChange}
            className="w-full bg-black/25 border border-parchment/25 rounded-sm px-3.5 py-3 text-parchment font-body focus:outline-none focus:border-ember-bright focus:shadow-[0_0_0_3px_rgba(179,136,255,0.18)]"
          />
        </div>

        <div className="mb-5 text-left">
          <label htmlFor="email" className="block font-label text-[0.78rem] tracking-[0.1em] text-ember-bright mb-2">
            Seu correio (e-mail)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="nome@dominio.com"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full bg-black/25 border border-parchment/25 rounded-sm px-3.5 py-3 text-parchment font-body focus:outline-none focus:border-ember-bright focus:shadow-[0_0_0_3px_rgba(179,136,255,0.18)]"
          />
        </div>

        <div className="mb-5 text-left">
          <label htmlFor="mensagem" className="block font-label text-[0.78rem] tracking-[0.1em] text-ember-bright mb-2">
            Sua mensagem
          </label>
          <textarea
            id="mensagem"
            name="mensagem"
            placeholder="Conte-me sobre o projeto que precisa ser catalogado..."
            required
            value={form.mensagem}
            onChange={handleChange}
            className="w-full min-h-[110px] resize-y bg-black/25 border border-parchment/25 rounded-sm px-3.5 py-3 text-parchment font-body focus:outline-none focus:border-ember-bright focus:shadow-[0_0_0_3px_rgba(179,136,255,0.18)]"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full py-3.5 rounded-sm border-none cursor-pointer bg-ember text-[#1a0f09] font-label tracking-[0.12em] text-[0.95rem] transition-all hover:bg-ember-bright hover:shadow-[0_0_22px_rgba(179,136,255,0.45)] disabled:opacity-70 disabled:cursor-default"
        >
          {status === 'sent' ? 'A coruja alçou voo ✦' : 'Enviar a coruja'}
        </button>
      </form>

      <div className="flex justify-center gap-7 mt-7 flex-wrap">
        <a href="mailto:vesper@biblioteca.dev" className="no-underline font-label text-[0.85rem] text-parchment-dim hover:text-ember-bright">
          vesper@biblioteca.dev
        </a>
        <a href="#" className="no-underline font-label text-[0.85rem] text-parchment-dim hover:text-ember-bright">
          linkedin.com/in/vesperdoone
        </a>
        <a href="#" className="no-underline font-label text-[0.85rem] text-parchment-dim hover:text-ember-bright">
          github.com/vesperdoone
        </a>
      </div>
    </section>
  )
}
