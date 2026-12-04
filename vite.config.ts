import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    // Chave do assistente Saquá-IA (Llama via Groq). Aceita os dois nomes,
    // com prioridade para o maiúsculo (canônico): VITE_GROQ_API_KEY ou
    // vite_groq_api_key — a variável foi criada em minúsculas na Vercel e o
    // Vite só expõe import.meta.env.VITE_* em maiúsculas, então o define
    // abaixo injeta a chave resolvida nos dois caminhos de leitura.
    // Fontes: arquivos .env (loadEnv) e process.env (Vercel).
    const groqKey =
      env.VITE_GROQ_API_KEY ||
      process.env.VITE_GROQ_API_KEY ||
      env.vite_groq_api_key ||
      process.env.vite_groq_api_key ||
      "";
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // Configure a chave na Vercel (Project Settings → Environment Variables)
      // ou em .env.local para rodar localmente. Sem ela, o app usa a resposta
      // local de reserva. O Vite já expõe variáveis VITE_* via import.meta.env.
      define: {
        'process.env.API_KEY': JSON.stringify(groqKey),
        'process.env.GROQ_API_KEY': JSON.stringify(groqKey),
        'import.meta.env.VITE_GROQ_API_KEY': JSON.stringify(groqKey)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
