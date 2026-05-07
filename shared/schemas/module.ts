/**
 * shared/schemas/module.ts
 *
 * Defines the shape of a PlaybookModule — a completed, serialized record
 * created when a staff member fills out and publishes a ModuleTemplate.
 *
 * NOTE: We use plain z.string() for IDs and dates (no .uuid() or .datetime())
 * to stay compatible across Zod v3 and v4, which changed these validators.
 */
import { z } from 'zod'

export const ModuleStatusSchema = z.enum(['draft', 'published'])

export const PlaybookModuleSchema = z.object({
  id: z.string(),
  templateId: z.string(),
  templateName: z.string(),
  title: z.string().min(1),
  category: z.string(),
  status: ModuleStatusSchema,
  data: z.record(z.string(), z.unknown()),
  serializedOutput: z.string(),
  createdAt: z.string(), // plain string — compatible with both Zod v3 and v4
  updatedAt: z.string(),
})

export const CreateModuleSchema = PlaybookModuleSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
})

export const UpdateModuleSchema = PlaybookModuleSchema
  .omit({ id: true, createdAt: true })
  .partial()

export type PlaybookModule = z.infer<typeof PlaybookModuleSchema>
export type CreateModule = z.infer<typeof CreateModuleSchema>
export type UpdateModule = z.infer<typeof UpdateModuleSchema>
