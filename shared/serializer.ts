/**
 * shared/serializer.ts
 *
 * The Serialization Engine — converts a filled-out module's data + template
 * into a strictly structured, machine-readable plain-text document.
 *
 * This output is designed to be consumed by:
 *   - Volunteer developers who need zero-ambiguity requirements
 *   - AI coding agents that generate API payloads or UI components
 *
 * Format contract:
 *   - All field names are SCREAMING_SNAKE_CASE
 *   - Each section is clearly delimited
 *   - Array values are comma-separated
 *   - Booleans are YES / NO
 *   - Empty/null values are explicitly marked as [NOT_SET]
 */
import type { ModuleTemplate } from './schemas/template'

type ModuleData = Record<string, unknown>

function formatValue(value: unknown): string {
  if (value === undefined || value === null || value === '') return '[NOT_SET]'
  if (typeof value === 'boolean') return value ? 'YES' : 'NO'
  if (Array.isArray(value)) {
    const filtered = value.filter(Boolean)
    return filtered.length === 0 ? '[NOT_SET]' : filtered.join(', ')
  }
  return String(value).trim() || '[NOT_SET]'
}

function line(label: string, value: unknown, indent = ''): string {
  return `${indent}${label.toUpperCase().replace(/ /g, '_')}: ${formatValue(value)}`
}

export function serializeModule(
  templateName: string,
  category: string,
  title: string,
  template: ModuleTemplate,
  data: ModuleData,
): string {
  const now = new Date().toISOString()
  const separator = '='.repeat(60)
  const subSeparator = '-'.repeat(60)

  const lines: string[] = []

  lines.push(separator)
  lines.push(`MODULE: ${title.toUpperCase()}`)
  lines.push(`TEMPLATE: ${templateName}`)
  lines.push(`CATEGORY: ${category}`)
  lines.push(`GENERATED: ${now}`)
  lines.push(separator)
  lines.push('')

  // Group fields by type for better readability
  const metaFields = template.fields.filter(
    (f) => !['textarea'].includes(f.type),
  )
  const narrativeFields = template.fields.filter((f) => f.type === 'textarea')

  // --- STRUCTURED DATA SECTION ---
  lines.push('--- STRUCTURED DATA ---')
  lines.push('')
  for (const field of metaFields) {
    const val = data[field.key]
    lines.push(line(field.key, val))
  }
  lines.push('')

  // --- NARRATIVE / RULES SECTION ---
  if (narrativeFields.length > 0) {
    lines.push(subSeparator)
    lines.push('')
    lines.push('--- RULES & NARRATIVE ---')
    lines.push('')
    for (const field of narrativeFields) {
      const val = data[field.key]
      lines.push(`${field.key.toUpperCase()}:`)
      if (val && val !== '') {
        const text = String(val).trim()
        // Indent each line of multi-line text
        text.split('\n').forEach((l) => lines.push(`  ${l}`))
      } else {
        lines.push('  [NOT_SET]')
      }
      lines.push('')
    }
  }

  lines.push(subSeparator)
  lines.push('')
  lines.push('--- FIELD DICTIONARY (for builders) ---')
  lines.push('')
  for (const field of template.fields) {
    const required = field.required ? 'REQUIRED' : 'OPTIONAL'
    const type = field.type.toUpperCase()
    let fieldDef = `  ${field.key} [${type}, ${required}]`
    if (field.options && field.options.length > 0) {
      fieldDef += ` — allowed values: ${field.options.join(' | ')}`
    }
    lines.push(fieldDef)
  }
  lines.push('')
  lines.push(separator)
  lines.push('END OF MODULE')
  lines.push(separator)

  return lines.join('\n')
}
