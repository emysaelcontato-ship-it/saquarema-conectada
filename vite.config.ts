import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => {
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // Assistente Saquá-IA: a chave Groq (VITE_GROQ_API_KEY ou
      // vite_groq_api_key) vive SÓ no servidor, lida por api/chat.ts a
      // partir de process.env na Vercel. Ela NÃO é injetada no bundle do
      // navegador — antes era, via define, e aparecia no JS público.
      // Sem ela, o app usa a resposta local de reserva.
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
