import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // Variável padrão do assistente Saquá-IA: VITE_GEMINI_API_KEY.
      // Configure-a na Vercel (Project Settings → Environment Variables) ou
      // em .env.local para rodar localmente. O Vite já expõe variáveis
      // VITE_* via import.meta.env; os defines abaixo mantêm compatibilidade
      // com o código legado que lia process.env.
      define: {
        'process.env.API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
