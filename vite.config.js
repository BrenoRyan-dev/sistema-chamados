import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração básica do Vite com o plugin do React.
// O "base: './'" faz os arquivos serem carregados de forma relativa,
// o que permite publicar no GitHub Pages com qualquer nome de repositório.
export default defineConfig({
  base: './',
  plugins: [react()],
});
