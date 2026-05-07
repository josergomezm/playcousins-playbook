<template>
  <div class="max-w-5xl mx-auto px-6 py-10">
    <!-- Header -->
    <div class="flex items-start justify-between mb-8">
      <div>
        <RouterLink
          to="/"
          class="inline-flex items-center gap-1.5 font-body text-cp-body-sm text-cp-ink-soft hover:text-cp-primary mb-4 transition-colors"
        >
          ← Dashboard
        </RouterLink>
        <h1 class="font-headline text-[30px] font-bold text-cp-ink">Operations Playbook</h1>
        <p class="font-body text-cp-body-sm text-cp-ink-soft mt-1 max-w-xl">
          Published workflows for Play Cousins Collective — structured for builders, AI agents, and volunteer developers.
        </p>
      </div>
    </div>

    <!-- Filter chips -->
    <div class="flex items-center gap-2 mb-6 flex-wrap">
      <CpChip
        v-for="cat in allCategories"
        :key="cat"
        type="filter"
        :active="activeCategory === cat"
        @toggle="activeCategory = activeCategory === cat ? null : cat"
      >
        {{ cat }}
      </CpChip>
    </div>

    <!-- Loading skeleton -->
    <div v-if="loading" class="space-y-4">
      <div
        v-for="n in 4"
        :key="n"
        class="bg-cp-surface rounded-cp-lg border border-cp-border p-6 animate-pulse"
      >
        <div class="h-5 bg-slate-200 rounded w-1/3 mb-2"></div>
        <div class="h-3 bg-slate-100 rounded w-1/2"></div>
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-else-if="filteredModules.length === 0"
      class="bg-cp-surface rounded-cp-lg border border-dashed border-cp-border-mid p-14 text-center"
    >
      <p class="text-5xl mb-4">📭</p>
      <p class="font-headline text-base font-semibold text-cp-ink-mid">No published modules yet.</p>
      <p class="font-body text-cp-body-sm text-cp-ink-soft mt-1 mb-6">
        Fill out a template from the dashboard to get started.
      </p>
      <RouterLink to="/">
        <CpButton size="md">Go to Dashboard</CpButton>
      </RouterLink>
    </div>

    <!-- Module list -->
    <div v-else class="space-y-4">
      <RouterLink
        v-for="mod in filteredModules"
        :key="mod.id"
        :to="`/modules/${mod.id}`"
        class="group block bg-cp-surface rounded-cp-lg border border-cp-border p-6
               hover:border-cp-primary hover:shadow-cp-medium transition-all"
      >
        <div class="flex items-start justify-between">
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <CpBadge color="secondary">{{ mod.category }}</CpBadge>
              <span class="font-body text-cp-caption text-cp-ink-ghost">
                Updated {{ formatDate(mod.updatedAt) }}
              </span>
            </div>
            <h3 class="font-headline text-lg font-semibold text-cp-ink group-hover:text-cp-primary transition-colors">
              {{ mod.title }}
            </h3>
            <p class="font-body text-cp-body-sm text-cp-ink-ghost mt-0.5">Based on: {{ mod.templateName }}</p>
          </div>
          <div class="ml-4 flex items-center gap-2 shrink-0">
            <CpChip type="status" status="healthy">Published</CpChip>
            <span class="text-cp-border-mid group-hover:text-cp-primary text-lg transition-colors">→</span>
          </div>
        </div>

        <!-- Preview fields -->
        <div class="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
          <div
            v-for="[key, val] in previewFields(mod.data)"
            :key="key"
            class="bg-cp-bg rounded-cp-md px-3 py-2"
          >
            <span class="cp-overline block truncate">{{ key.replace(/_/g, ' ') }}</span>
            <span class="font-body text-cp-body-sm text-cp-ink mt-0.5 block truncate">
              {{ formatFieldValue(val) }}
            </span>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useModules } from '@/composables/useModules'
import { CpButton, CpBadge, CpChip } from '@/components'

const { modules, loading } = useModules('published')
const activeCategory = ref<string | null>(null)

const allCategories = computed(() => {
  const cats = new Set(modules.value.map((m) => m.category))
  return ['All', ...Array.from(cats)]
})

const filteredModules = computed(() => {
  if (!activeCategory.value || activeCategory.value === 'All') return modules.value
  return modules.value.filter((m) => m.category === activeCategory.value)
})

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function previewFields(data: Record<string, unknown>): [string, unknown][] {
  return Object.entries(data)
    .filter(([, v]) => {
      if (v === undefined || v === null || v === '') return false
      if (Array.isArray(v) && v.length === 0) return false
      if (typeof v === 'string' && v.length > 80) return false
      return true
    })
    .slice(0, 3)
}

function formatFieldValue(val: unknown): string {
  if (Array.isArray(val)) return val.join(', ')
  if (typeof val === 'boolean') return val ? 'Yes' : 'No'
  return String(val)
}
</script>
