/**
 * backend/src/db/database.ts
 *
 * Local JSON database using lowdb.
 * All data is stored in backend/db.json.
 *
 * Collections:
 *   items      — boilerplate example resource
 *   templates  — ModuleTemplate definitions (seeded on startup)
 *   modules    — PlaybookModule records created by staff
 */
import { JSONFilePreset } from 'lowdb/node'
import type { Item } from '@shared/schemas/item'
import type { ModuleTemplate } from '@shared/schemas/template'
import type { PlaybookModule } from '@shared/schemas/module'

type Schema = {
  items: Item[]
  templates: ModuleTemplate[]
  modules: PlaybookModule[]
}

const defaultData: Schema = {
  items: [],
  templates: [],
  modules: [],
}

// db.json is created automatically on first run
export const db = await JSONFilePreset<Schema>('db.json', defaultData)
