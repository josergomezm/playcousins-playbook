/**
 * shared/schemas/template.ts
 *
 * Defines the shape of a ModuleTemplate — the form definition that staff
 * members fill out to document an operational process.
 *
 * NOTE: We use plain z.string() for date fields (not .datetime()) to stay
 * compatible across Zod v3 and v4, which have different datetime() semantics.
 */
import { z } from 'zod'

export const FieldTypeSchema = z.enum([
  'text',
  'textarea',
  'dropdown',
  'checkboxes',
  'boolean',
])

export const TemplateFieldSchema = z.object({
  key: z.string(),
  label: z.string(),
  helpText: z.string().optional(),
  type: FieldTypeSchema,
  options: z.array(z.string()).optional(),
  required: z.boolean().default(false),
  placeholder: z.string().optional(),
})

export const ModuleTemplateSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  category: z.string(),
  icon: z.string().optional(),
  fields: z.array(TemplateFieldSchema),
  createdAt: z.string(), // plain string — compatible with both Zod v3 and v4
})

export type FieldType = z.infer<typeof FieldTypeSchema>
export type TemplateField = z.infer<typeof TemplateFieldSchema>
export type ModuleTemplate = z.infer<typeof ModuleTemplateSchema>
