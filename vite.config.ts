import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

// Runs api/chat.ts during `npm run dev`; on Vercel it is deployed as a function.
function devChatApi(mode: string): Plugin {
  return {
    name: 'dev-chat-api',
    configureServer(server) {
      const env = loadEnv(mode, server.config.root, '')
      for (const key of ['AI_API_KEY', 'AI_MODEL', 'VITE_AI_API_KEY']) {
        if (env[key]) process.env[key] ??= env[key]
      }
      server.middlewares.use('/api/chat', async (req, res) => {
        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk as Buffer)
        const { POST } = await server.ssrLoadModule('/api/chat.ts')
        const response: Response = req.method === 'POST'
          ? await POST(new Request(`http://${req.headers.host}/api/chat`, {
              method: 'POST',
              headers: { host: req.headers.host ?? '', origin: req.headers.origin ?? '' },
              body: Buffer.concat(chunks).toString()
            }))
          : new Response(null, { status: 405 })
        res.statusCode = response.status
        response.headers.forEach((value, name) => res.setHeader(name, value))
        res.end(await response.text())
      })
    }
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), devChatApi(mode)],
  build: {
    target: 'es2020',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) return 'vendor-three';
            if (id.includes('framer-motion')) return 'vendor-motion';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react') || id.includes('i18next')) return 'vendor-react';
          }
        }
      }
    }
  }
}))
