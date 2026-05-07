<template>
  <div class="max-w-3xl mx-auto px-6 py-10">
    <!-- Back -->
    <RouterLink
      :to="`/modules/${moduleId}`"
      class="inline-flex items-center gap-1.5 font-body text-cp-body-sm text-cp-ink-soft hover:text-cp-primary mb-8 transition-colors"
    >
      ← Back to Module
    </RouterLink>

    <!-- Loading -->
    <div v-if="loading" class="space-y-6 animate-pulse">
      <div class="h-8 bg-slate-200 rounded-cp-md w-1/2 mb-2"></div>
      <div class="h-4 bg-slate-100 rounded-cp-md w-3/4"></div>
    </div>

    <!-- Load error -->
    <div v-else-if="loadError">
      <CpCard variant="default" padding="lg" class="border-cp-error/40">
        <p class="font-headline font-semibold text-cp-error">Could not load module</p>
        <p class="font-body text-cp-body-sm text-cp-error/80 mt-1">{{ loadError }}</p>
      </CpCard>
    </div>

    <!-- Edit Form -->
    <div v-else-if="module && template">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center gap-3 mb-2">
          <span class="text-4xl">{{ template.icon || '📄' }}</span>
          <div>
            <CpBadge color="secondary">{{ template.category }}</CpBadge>
            <h1 class="font-headline text-2xl font-bold text-cp-ink mt-1">Edit Module</h1>
          </div>
        </div>
        <p class="font-body text-cp-body-sm text-cp-ink-soft mt-2 leading-relaxed">
          Based on <span class="font-medium text-cp-ink-mid">{{ template.name }}</span>
        </p>
        <div class="mt-3 bg-amber-50 border border-amber-200 rounded-cp-md px-4 py-2.5">
          <p class="font-body text-cp-body-sm text-amber-800">
            ✏️ You're editing a published module. Changes save immediately, like Wikipedia —
            no approval needed. If something is wrong or outdated, fix it.
          </p>
        </div>
      </div>

      <!-- Title field -->
      <div class="mb-6">
        <CpInput
          v-model="formTitle"
          label="Module Title"
          required
          placeholder="e.g. New Family Onboarding — Spring 2024"
          helper="Give this module a clear name so you can find it later."
        />
      </div>

      <div class="border-t border-cp-border my-6"></div>

      <!-- Dynamic fields -->
      <div class="space-y-5">
        <CpCard
          v-for="field in template.fields"
          :key="field.key"
          variant="default"
          padding="md"
        >
          <label class="block font-body text-cp-body-sm font-semibold text-cp-ink-mid mb-1">
            {{ field.label }}
            <span v-if="field.required" class="text-cp-error ml-1">*</span>
          </label>
          <p v-if="field.helpText" class="font-body text-[13px] text-cp-ink-soft mb-3 leading-relaxed">
            {{ field.helpText }}
          </p>

          <!-- TEXT -->
          <input
            v-if="field.type === 'text'"
            :value="(formData[field.key] as string) || ''"
            @input="formData[field.key] = ($event.target as HTMLInputElement).value"
            type="text"
            :placeholder="field.placeholder || ''"
            class="w-full h-[40px] rounded-cp-md border border-cp-border px-3.5 font-body text-[15px] text-cp-ink
                   placeholder:text-cp-ink-ghost bg-cp-surface
                   focus:outline-none focus:border-cp-primary focus:ring-2 focus:ring-cp-primary/[0.12]
                   transition-all duration-150"
          />

          <!-- TEXTAREA -->
          <textarea
            v-else-if="field.type === 'textarea'"
            :value="(formData[field.key] as string) || ''"
            @input="formData[field.key] = ($event.target as HTMLTextAreaElement).value"
            :placeholder="field.placeholder || ''"
            rows="4"
            class="w-full rounded-cp-md border border-cp-border px-3.5 py-2.5 font-body text-[15px] text-cp-ink
                   placeholder:text-cp-ink-ghost bg-cp-surface resize-y
                   focus:outline-none focus:border-cp-primary focus:ring-2 focus:ring-cp-primary/[0.12]
                   transition-all duration-150"
          ></textarea>

          <!-- DROPDOWN -->
          <select
            v-else-if="field.type === 'dropdown'"
            v-model="formData[field.key]"
            class="w-full h-[40px] rounded-cp-md border border-cp-border px-3.5 font-body text-[15px] text-cp-ink
                   bg-cp-surface focus:outline-none focus:border-cp-primary focus:ring-2 focus:ring-cp-primary/[0.12]
                   transition-all duration-150"
          >
            <option value="" disabled>Select an option…</option>
            <option v-for="opt in field.options" :key="opt" :value="opt">{{ opt }}</option>
          </select>

          <!-- CHECKBOXES -->
          <div v-else-if="field.type === 'checkboxes'" class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
            <label
              v-for="opt in field.options"
              :key="opt"
              class="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="checkbox"
                :value="opt"
                v-model="(formData[field.key] as string[])"
                class="w-[18px] h-[18px] rounded-cp-sm border-[1.5px] border-cp-border-mid
                       text-cp-primary checked:bg-cp-primary checked:border-cp-primary
                       focus:ring-2 focus:ring-cp-primary/20 cursor-pointer"
              />
              <span class="font-body text-cp-body-sm text-cp-ink group-hover:text-cp-primary transition-colors">
                {{ opt }}
              </span>
            </label>
          </div>

          <!-- BOOLEAN -->
          <div v-else-if="field.type === 'boolean'" class="flex gap-5 mt-1">
            <label class="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                :name="field.key"
                :value="true"
                v-model="formData[field.key]"
                class="w-[18px] h-[18px] border-[1.5px] border-cp-border-mid text-cp-primary
                       focus:ring-2 focus:ring-cp-primary/20 cursor-pointer"
              />
              <span class="font-body text-cp-body-sm text-cp-ink">Yes</span>
            </label>
            <label class="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                :name="field.key"
                :value="false"
                v-model="formData[field.key]"
                class="w-[18px] h-[18px] border-[1.5px] border-cp-border-mid text-cp-primary
                       focus:ring-2 focus:ring-cp-primary/20 cursor-pointer"
              />
              <span class="font-body text-cp-body-sm text-cp-ink">No</span>
            </label>
          </div>

          <!-- Required validation -->
          <p v-if="field.required && submitted && !isFieldFilled(field)" class="font-body text-[13px] text-cp-error mt-1.5">
            This field is required.
          </p>
        </CpCard>
      </div>

      <!-- Action Buttons -->
      <div class="mt-8 flex flex-col sm:flex-row gap-3 border-t border-cp-border pt-6">
        <RouterLink
          :to="`/modules/${moduleId}`"
          class="flex-1 inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:border-violet-400 hover:text-violet-700 transition-all"
        >
          Cancel
        </RouterLink>
        <CpButton
          variant="primary"
          size="lg"
          class="flex-1"
          :disabled="saving"
          @click="handleSave"
        >
          {{ saving ? 'Saving…' : 'Save Changes' }}
        </CpButton>
      </div>

      <p v-if="saveError" class="mt-3 font-body text-cp-body-sm text-cp-error text-center">{{ saveError }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useTemplates } from '@/composables/useTemplates'
import { useModules } from '@/composables/useModules'
import { serializeModule } from '@shared/serializer'
import { CpButton, CpCard, CpBadge, CpInput } from '@/components'
import type { ModuleTemplate, TemplateField } from '@shared/schemas/template'
import type { PlaybookModule } from '@shared/schemas/module'

const route = useRoute()
const router = useRouter()
const { fetchTemplate } = useTemplates()
const { fetchModule, updateModule } = useModules()

const moduleId = route.params.id as string

const module = ref<PlaybookModule | null>(null)
const template = ref<ModuleTemplate | null>(null)
const loading = ref(true)
const loadError = ref<string | null>(null)

const formTitle = ref('')
const formData = reactive<Record<string, unknown>>({})
const submitted = ref(false)
const saving = ref(false)
const saveError = ref<string | null>(null)

onMounted(async () => {
  // Load the existing module first
  const existingModule = await fetchModule(moduleId)
  if (!existingModule) {
    loadError.value = 'Module not found.'
    loading.value = false
    return
  }
  module.value = existingModule

  // Then load the template it's based on
  const tmpl = await fetchTemplate(existingModule.templateId)
  if (!tmpl) {
    loadError.value = 'Could not load the template this module is based on.'
    loading.value = false
    return
  }
  template.value = tmpl

  // Pre-fill form with existing module data
  formTitle.value = existingModule.title
  for (const field of tmpl.fields) {
    const existing = existingModule.data[field.key]
    if (existing !== undefined) {
      formData[field.key] = existing
    } else if (field.type === 'checkboxes') {
      formData[field.key] = []
    } else if (field.type === 'boolean') {
      formData[field.key] = false
    } else {
      formData[field.key] = ''
    }
  }

  loading.value = false
})

function isFieldFilled(field: TemplateField): boolean {
  const val = formData[field.key]
  if (field.type === 'checkboxes') return Array.isArray(val) && val.length > 0
  if (field.type === 'boolean') return val !== undefined
  return typeof val === 'string' && val.trim().length > 0
}

function validateForm(): boolean {
  if (!formTitle.value.trim()) return false
  for (const field of template.value!.fields) {
    if (field.required && !isFieldFilled(field)) return false
  }
  return true
}

async function handleSave() {
  submitted.value = true
  saveError.value = null

  if (!validateForm()) {
    saveError.value = 'Please fill in all required fields.'
    return
  }

  saving.value = true

  const serialized = serializeModule(
    template.value!.name,
    template.value!.category,
    formTitle.value.trim(),
    template.value!,
    formData as Record<string, unknown>,
  )

  const updated = await updateModule(moduleId, {
    title: formTitle.value.trim(),
    data: { ...formData },
    serializedOutput: serialized,
  })

  saving.value = false

  if (updated) {
    router.push(`/modules/${moduleId}`)
  } else {
    saveError.value = 'Failed to save changes. Please try again.'
  }
}
</script>
