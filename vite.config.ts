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
      // Variável do assistente Saquá-IA: VITE_GROQ_API_KEY (Llama via Groq).
      // Configure-a na Vercel (Project Settings → Environment Variables) ou
      // em .env.local para rodar localmente. Sem ela, o app usa a resposta
      // local de reserva. O Vite já expõe variáveis VITE_* via import.meta.env.
      define: {
        'process.env.API_KEY': JSON.stringify(env.VITE_GROQ_API_KEY),
        'process.env.GROQ_API_KEY': JSON.stringify(env.VITE_GROQ_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
