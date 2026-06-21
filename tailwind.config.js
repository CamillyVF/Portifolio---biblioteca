/** @type {import('tailwindcss').Config} */
export default {
  // O Tailwind só gera CSS para classes que encontra nestes arquivos.
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      // Paleta de cores do tema "biblioteca mágica" (roxo + preto).
      // Usamos os mesmos nomes de variáveis CSS do projeto original,
      // assim fica fácil lembrar o que cada cor representa.
      colors: {
        shelf: {
          dark: '#0c0710',   // fundo mais escuro (quase preto)
          DEFAULT: '#1f1226', // fundo dos painéis/gavetas
        },
        parchment: {
          DEFAULT: '#e6dcf0', // texto principal (claro)
          dim: '#c3aed9',     // texto secundário (lilás apagado)
        },
        ember: {
          DEFAULT: '#8b4fd9', // roxo principal (botões, bordas)
          bright: '#b388ff',  // roxo claro (hover, brilho)
        },
        candle: '#d7b8ff', // cor da "chama"/destaque
      },
      // Fontes carregadas no index.html via Google Fonts
      fontFamily: {
        display: ['"Cinzel Decorative"', 'serif'],
        body: ['"EB Garamond"', 'serif'],
        label: ['"IM Fell English SC"', 'serif'],
      },
      keyframes: {
        flicker: {
          '0%, 100%': { transform: 'translateX(-50%) scale(1) rotate(0deg)' },
          '25%': { transform: 'translateX(-50%) scale(1.05,0.95) rotate(-2deg)' },
          '50%': { transform: 'translateX(-52%) scale(0.95,1.05) rotate(1deg)' },
          '75%': { transform: 'translateX(-48%) scale(1.03,0.97) rotate(2deg)' },
        },
        drip: {
          '0%, 100%': { opacity: 0.2 },
          '50%': { opacity: 1 },
        },
        rise: {
          '0%': { transform: 'translate(0,0)', opacity: 0 },
          '10%': { opacity: 1 },
          '90%': { opacity: 1 },
          '100%': { transform: 'translate(var(--drift,0px), -110vh)', opacity: 0 },
        },
      },
      animation: {
        flicker: 'flicker 2.6s ease-in-out infinite',
        drip: 'drip 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
