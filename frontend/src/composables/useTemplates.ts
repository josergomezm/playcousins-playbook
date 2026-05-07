/**
 * useTemplates — fetches all ModuleTemplate definitions from the backend.
 *
 * Templates are read-only; they define the form structure staff fill out.
 */
import { ref, onMounted } from 'vue'
import { ModuleTemplateSchema, type ModuleTemplate } from '@shared/schemas/template'
import { API_BASE } from '@/lib/api'

export function useTemplates() {
  const templates = ref<ModuleTemplate[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function fetchTemplates() {
    try {
      loading.value = true
      error.value = null

      const res = await fetch(`${API_BASE}/api/templates`)
      if (!res.ok) throw new Error(`API error: ${res.status}`)

      const raw = await res.json()
      const parsed = ModuleTemplateSchema.array().safeParse(raw)
      if (!parsed.success) throw new Error('Unexpected template data shape')

      templates.value = parsed.data
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  }

  async function fetchTemplate(id: string): Promise<ModuleTemplate | null> {
    try {
      const res = await fetch(`${API_BASE}/api/templates/${id}`)
      if (!res.ok) return null

      const raw = await res.json()
      const parsed = ModuleTemplateSchema.safeParse(raw)
      return parsed.success ? parsed.data : null
    } catch {
      return null
    }
  }

  onMounted(fetchTemplates)

  return { templates, loading, error, refetch: fetchTemplates, fetchTemplate }
}
