/**
 * backend/src/routes/modules.ts
 *
 * CRUD routes for PlaybookModules — the completed, serialized records
 * created when a staff member fills out and publishes a template.
 *
 * GET    /api/modules           -> list all (supports ?status=published)
 * POST   /api/modules           -> create (draft or published)
 * GET    /api/modules/:id       -> get one
 * PUT    /api/modules/:id       -> update (e.g., publish a draft)
 * DELETE /api/modules/:id       -> delete
 */
import { randomUUID } from 'crypto'
import { db } from '../db/database'
import { json, error, notFound } from '../middleware/response'
import { CreateModuleSchema, UpdateModuleSchema } from '@shared/schemas/module'

export async function handleModules(req: Request, url: URL): Promise<Response> {
  const segments = url.pathname.split('/').filter(Boolean)
  const id = segments[2] // /api/modules/:id

  // GET /api/modules  (optional ?status=published filter)
  if (req.method === 'GET' && !id) {
    const statusFilter = url.searchParams.get('status')
    const result = statusFilter
      ? db.data.modules.filter((m) => m.status === statusFilter)
      : db.data.modules
    // Return sorted by updatedAt descending
    return json([...result].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)))
  }

  // GET /api/modules/:id
  if (req.method === 'GET' && id) {
    const module = db.data.modules.find((m) => m.id === id)
    return module ? json(module) : notFound()
  }

  // POST /api/modules
  if (req.method === 'POST') {
    const body = await req.json().catch(() => null)
    const parsed = CreateModuleSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues.map((i) => i.message).join(', '))
    }

    const now = new Date().toISOString()
    const newModule = {
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      ...parsed.data,
    }

    db.data.modules.push(newModule)
    await db.write()

    return json(newModule, 201)
  }

  // PUT /api/modules/:id
  if (req.method === 'PUT' && id) {
    const index = db.data.modules.findIndex((m) => m.id === id)
    if (index === -1) return notFound()

    const body = await req.json().catch(() => null)
    const parsed = UpdateModuleSchema.safeParse(body)

    if (!parsed.success) {
      return error(parsed.error.issues.map((i) => i.message).join(', '))
    }

    const updated = {
      ...db.data.modules[index],
      ...parsed.data,
      id, // ensure id can never be overwritten
      updatedAt: new Date().toISOString(),
    }

    db.data.modules[index] = updated
    await db.write()

    return json(updated)
  }

  // DELETE /api/modules/:id
  if (req.method === 'DELETE' && id) {
    const index = db.data.modules.findIndex((m) => m.id === id)
    if (index === -1) return notFound()

    db.data.modules.splice(index, 1)
    await db.write()

    return json({ success: true })
  }

  return error('Method not allowed', 405)
}
