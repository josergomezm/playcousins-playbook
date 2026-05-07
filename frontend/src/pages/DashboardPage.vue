<template>
  <div class="max-w-6xl mx-auto px-6 py-10">
    <!-- Header -->
    <div class="mb-10">
      <h1 class="font-headline text-[30px] font-bold text-cp-ink">Operations Playbook</h1>
      <p class="mt-2 font-body text-cp-body text-cp-ink-soft max-w-2xl">
        Capture how Play Cousins operates — from family onboarding to event check-in to CRM cleanup.
        Every module you publish becomes precise, machine-readable documentation for builders and AI agents.
      </p>
    </div>

    <!-- Stats row -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
      <CpCard padding="md">
        <p class="cp-overline mb-1">Workflow Templates</p>
        <p class="font-headline text-4xl font-bold text-cp-primary">{{ templates.length }}</p>
      </CpCard>
      <CpCard padding="md">
        <p class="cp-overline mb-1">Published Modules</p>
        <p class="font-headline text-4xl font-bold text-cp-tertiary">{{ publishedCount }}</p>
      </CpCard>
      <CpCard padding="md">
        <p class="cp-overline mb-1">Drafts In Progress</p>
        <p class="font-headline text-4xl font-bold text-cp-warning">{{ draftCount }}</p>
      </CpCard>
    </div>

    <!-- Template Cards Section -->
    <section class="mb-12">
      <div class="flex items-center justify-between mb-5">
        <div>
          <h2 class="font-headline text-[20px] font-semibold text-cp-ink">Document a Workflow</h2>
          <p class="font-body text-cp-body-sm text-cp-ink-soft mt-0.5">
            Pick a template and answer the questions in plain language — no technical knowledge needed.
          </p>
        </div>
      </div>

      <!-- Loading skeleton -->
      <div v-if="templatesLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="n in 4"
          :key="n"
          class="bg-cp-surface rounded-cp-lg border border-cp-border p-5 animate-pulse"
        >
          <div class="h-8 w-8 bg-slate-200 rounded-cp-md mb-3"></div>
          <div class="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
          <div class="h-3 bg-slate-100 rounded w-full mb-1"></div>
          <div class="h-3 bg-slate-100 rounded w-2/3"></div>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <RouterLink
          v-for="template in templates"
          :key="template.id"
          :to="`/templates/${template.id}/fill`"
          class="group bg-cp-surface rounded-cp-lg border border-cp-border p-5
                 hover:border-cp-primary hover:shadow-cp-medium transition-all cursor-pointer block"
        >
          <div class="text-3xl mb-3">{{ template.icon || '📄' }}</div>
          <CpBadge color="secondary" class="mb-2">{{ template.category }}</CpBadge>
          <h3 class="font-headline text-base font-semibold text-cp-ink group-hover:text-cp-primary transition-colors mt-2">
            {{ template.name }}
          </h3>
          <p class="font-body text-cp-body-sm text-cp-ink-soft mt-1 line-clamp-2">{{ template.description }}</p>
          <div class="mt-4 flex items-center font-body text-sm font-semibold text-cp-primary group-hover:text-cp-primary-dark">
            Fill out →
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- Published Modules Section -->
    <section>
      <div class="flex items-center justify-between mb-5">
        <div>
          <h2 class="font-headline text-[20px] font-semibold text-cp-ink">Published Playbook</h2>
          <p class="font-body text-cp-body-sm text-cp-ink-soft mt-0.5">Ready for builders and AI agents to consume.</p>
        </div>
        <RouterLink
          v-if="publishedModules.length > 0"
          to="/playbook"
          class="font-body text-sm font-semibold text-cp-primary hover:text-cp-primary-dark transition-colors"
        >
          View full playbook →
        </RouterLink>
      </div>

      <!-- Loading skeleton -->
      <div v-if="modulesLoading" class="space-y-3">
        <div
          v-for="n in 3"
          :key="n"
          class="bg-cp-surface rounded-cp-lg border border-cp-border p-4 animate-pulse"
        >
          <div class="h-4 bg-slate-200 rounded w-1/3 mb-2"></div>
          <div class="h-3 bg-slate-100 rounded w-1/2"></div>
        </div>
      </div>

      <!-- Empty state -->
      <div
        v-else-if="publishedModules.length === 0"
        class="bg-cp-surface rounded-cp-lg border border-dashed border-cp-border-mid p-10 text-center"
      >
        <p class="font-body text-cp-ink-soft text-cp-body-sm">
          No modules published yet. Pick a workflow template above — it takes under 10 minutes to document a process.
        </p>
      </div>

      <!-- Published list -->
      <div v-else class="space-y-3">
        <RouterLink
          v-for="mod in publishedModules"
          :key="mod.id"
          :to="`/modules/${mod.id}`"
          class="group flex items-center justify-between bg-cp-surface rounded-cp-lg border border-cp-border
                 px-5 py-4 hover:border-cp-primary hover:shadow-cp-subtle transition-all block"
        >
          <div class="flex items-center gap-4">
            <span class="text-2xl">{{ templateIconFor(mod.templateId) }}</span>
            <div>
              <p class="font-headline font-semibold text-cp-ink group-hover:text-cp-primary transition-colors">
                {{ mod.title }}
              </p>
              <p class="font-body text-cp-body-sm text-cp-ink-ghost">
                {{ mod.category }} · Updated {{ formatDate(mod.updatedAt) }}
              </p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <CpChip type="status" status="healthy">Published</CpChip>
            <span class="text-cp-border-mid group-hover:text-cp-primary transition-colors">→</span>
          </div>
        </RouterLink>
      </div>

      <!-- Drafts -->
      <div v-if="draftModules.length > 0" class="mt-6">
        <h3 class="cp-overline mb-3">Drafts</h3>
        <div class="space-y-2">
          <RouterLink
            v-for="mod in draftModules"
            :key="mod.id"
            :to="`/modules/${mod.id}`"
            class="group flex items-center justify-between bg-cp-surface rounded-cp-lg border border-cp-border
                   px-5 py-4 hover:border-cp-warning hover:shadow-cp-subtle transition-all block"
          >
            <div class="flex items-center gap-4">
              <span class="text-2xl">{{ templateIconFor(mod.templateId) }}</span>
              <div>
                <p class="font-headline font-semibold text-cp-ink-mid group-hover:text-yellow-700 transition-colors">
                  {{ mod.title }}
                </p>
                <p class="font-body text-cp-body-sm text-cp-ink-ghost">
                  {{ mod.category }} · Last saved {{ formatDate(mod.updatedAt) }}
                </p>
              </div>
            </div>
            <CpChip type="status" status="degraded">Draft</CpChip>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useTemplates } from '@/composables/useTemplates'
import { useModules }   from '@/composables/useModules'
import { CpCard, CpBadge, CpChip } from '@/components'

const { templates, loading: templatesLoading } = useTemplates()
const { modules, loading: modulesLoading }     = useModules()

const publishedModules = computed(() => modules.value.filter((m) => m.status === 'published'))
const draftModules     = computed(() => modules.value.filter((m) => m.status === 'draft'))
const publishedCount   = computed(() => publishedModules.value.length)
const draftCount       = computed(() => draftModules.value.length)

function templateIconFor(templateId: string): string {
  const t = templates.value.find((t) => t.id === templateId)
  return t?.icon || '📄'
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
</script>
