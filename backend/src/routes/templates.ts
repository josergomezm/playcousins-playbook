/**
 * backend/src/routes/templates.ts
 *
 * Routes for ModuleTemplates — the form definitions staff fill out.
 *
 * GET  /api/templates       -> list all templates
 * GET  /api/templates/:id   -> get single template by id
 *
 * Templates are seeded on startup and are read-only via the API.
 * POST /api/templates/reseed -> force re-seed (dev utility)
 */
import { db } from '../db/database'
import { SEED_TEMPLATES } from '../db/seedTemplates'
import { json, notFound } from '../middleware/response'

/** Called once at startup to ensure seed templates exist in the DB.
 *  Handles stale db.json files that are missing the templates/modules keys.
 */
export async function ensureTemplatesSeeded(): Promise<void> {
  // Defensively initialize any collections that may be missing from an older db.json
  if (!Array.isArray(db.data.templates)) db.data.templates = []
  if (!Array.isArray(db.data.modules)) db.data.modules = []

  if (db.data.templates.length === 0) {
    db.data.templates = SEED_TEMPLATES
    await db.write()
    console.log(`[ok] Seeded ${SEED_TEMPLATES.length} module templates`)
  } else {
    console.log(`[ok] ${db.data.templates.length} templates already loaded`)
  }
}

export async function handleTemplates(req: Request, url: URL): Promise<Response> {
  const segments = url.pathname.split('/').filter(Boolean)
  const id = segments[2] // /api/templates/:id

  // POST /api/templates/reseed — force replace all templates with seed data
  if (req.method === 'POST' && id === 'reseed') {
    db.data.templates = SEED_TEMPLATES
    await db.write()
    return json({ seeded: SEED_TEMPLATES.length })
  }

  // GET /api/templates
  if (req.method === 'GET' && !id) {
    return json(db.data.templates)
  }

  // GET /api/templates/:id
  if (req.method === 'GET' && id) {
    const template = db.data.templates.find((t) => t.id === id)
    return template ? json(template) : notFound()
  }

  return json({ error: 'Method not allowed' }, 405)
}
