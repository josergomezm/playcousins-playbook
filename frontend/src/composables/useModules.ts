/**
 * useModules — CRUD operations for PlaybookModules.
 *
 * Provides:
 *   modules        — reactive list of all modules
 *   fetchModules   — refresh the list (optional status filter)
 *   createModule   — POST a new module (draft or published)
 *   updateModule   — PUT updates to an existing module
 *   deleteModule   — DELETE a module by id
 *   fetchModule    — GET a single module by id
 */
import { ref, onMounted } from 'vue'
import { PlaybookModuleSchema, type PlaybookModule, type CreateModule, type UpdateModule } from '@shared/schemas/module'
import { API_BASE } from '@/lib/api'

export function useModules(statusFilter?: 'draft' | 'published') {
  const modules = ref<PlaybookModule[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function fetchModules() {
    try {
      loading.value = true
      error.value = null

      const qs = statusFilter ? `?status=${statusFilter}` : ''
      const res = await fetch(`${API_BASE}/api/modules${qs}`)
      if (!res.ok) throw new Error(`API error: ${res.status}`)

      const raw = await res.json()
      const parsed = PlaybookModuleSchema.array().safeParse(raw)
      if (!parsed.success) throw new Error('Unexpected module data shape')

      modules.value = parsed.data
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  async function fetchModule(id: string): Promise<PlaybookModule | null> {
    try {
      const res = await fetch(`${API_BASE}/api/modules/${id}`)
      if (!res.ok) return null

      const raw = await res.json()
      const parsed = PlaybookModuleSchema.safeParse(raw)
      return parsed.success ? parsed.data : null
    } catch {
      return null
    }
  }

  async function createModule(payload: CreateModule): Promise<PlaybookModule | null> {
    try {
      const res = await fetch(`${API_BASE}/api/modules`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Unknown error' }))
        throw new Error(err.error || `API error: ${res.status}`)
      }

      const raw = await res.json()
      const parsed = PlaybookModuleSchema.safeParse(raw)
      if (!parsed.success) throw new Error('Unexpected response shape')

      await fetchModules()
      return parsed.data
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
      return null
    }
  }

  async function updateModule(id: string, payload: UpdateModule): Promise<PlaybookModule | null> {
    try {
      const res = await fetch(`${API_BASE}/api/modules/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Unknown error' }))
        throw new Error(err.error || `API error: ${res.status}`)
      }

      const raw = await res.json()
      const parsed = PlaybookModuleSchema.safeParse(raw)
      if (!parsed.success) throw new Error('Unexpected response shape')

      await fetchModules()
      return parsed.data
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
      return null
    }
  }

  async function deleteModule(id: string): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/api/modules/${id}`, { method: 'DELETE' })
      if (!res.ok) return false
      await fetchModules()
      return true
    } catch {
      return false
    }
  }

  onMounted(fetchModules)

  return {
    modules,
    loading,
    error,
    fetchModules,
    fetchModule,
    createModule,
    updateModule,
    deleteModule,
  }
}
