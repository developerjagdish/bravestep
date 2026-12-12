import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { coachHandler } from './server/coach.mjs';

export default defineConfig(({ mode }) => ({
  server: { port: 3000, host: '127.0.0.1', cors: false },
  plugins: [
    react(),
    {
      name: 'local-coach',
      apply: 'serve',
      async configureServer(server) {
        const env = loadEnv(mode, process.cwd(), 'GEMINI_');
        const key = env.GEMINI_API_KEY;
        const ai = key ? new (await import('@google/genai')).GoogleGenAI({ apiKey: key }) : null;
        server.middlewares.use('/api/coach', coachHandler(ai ? async (contents: any, quest: boolean) => {
          const result = await ai.models.generateContent({
            model: env.GEMINI_MODEL || 'gemini-2.5-flash',
            contents,
            config: {
              systemInstruction: 'Suggest short, optional, everyday social activities. Be encouraging and avoid diagnoses or medical instructions.',
              maxOutputTokens: 800,
              ...(quest ? { responseMimeType: 'application/json' } : {}),
            },
          });
          return result.text;
        } : null));
      },
    },
  ],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
}));
