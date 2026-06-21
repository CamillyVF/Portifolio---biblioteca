import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração padrão do Vite com o plugin do React.
// Não precisamos de nada especial aqui para este projeto.
export default defineConfig({
  plugins: [react()],
})
