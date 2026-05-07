/**
 * backend/src/index.ts
 *
 * Main entry point. Bun's built-in HTTP server handles routing.
 */
import { handleItems } from './routes/items'
import { handleTemplates, ensureTemplatesSeeded } from './routes/templates'
import { handleModules } from './routes/modules'
import { handleOptions, notFound } from './middleware/response'

const PORT = Number(Bun.env.PORT ?? 43172)

// Seed templates on startup
await ensureTemplatesSeeded()

Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url)

    // Handle CORS preflight
    if (req.method === 'OPTIONS') return handleOptions()

    // -------------------- Routes --------------------
    if (url.pathname.startsWith('/api/items')) return handleItems(req, url)
    if (url.pathname.startsWith('/api/templates')) return handleTemplates(req, url)
    if (url.pathname.startsWith('/api/modules')) return handleModules(req, url)
    // -----------------------------------------------

    return notFound()
  },
})

console.log(`[ok] Backend running at http://127.0.0.1:${PORT}`)
