<template>
  <div class="max-w-4xl mx-auto px-6 py-10">
    <!-- Back -->
    <RouterLink
      to="/playbook"
      class="inline-flex items-center gap-1.5 font-body text-cp-body-sm text-cp-ink-soft hover:text-cp-primary mb-8 transition-colors"
    >
      ← Back to Playbook
    </RouterLink>

    <!-- Loading -->
    <div v-if="loading" class="animate-pulse space-y-4">
      <div class="h-8 bg-slate-200 rounded-cp-md w-1/2"></div>
      <div class="h-4 bg-slate-100 rounded-cp-md w-1/3"></div>
    </div>

    <!-- Not found -->
    <div v-else-if="!module" class="text-center py-20">
      <p class="text-5xl mb-4">🔍</p>
      <p class="font-body text-cp-ink-soft">Module not found.</p>
      <RouterLink to="/" class="mt-4 inline-block font-body text-cp-primary hover:underline text-cp-body-sm">
        Back to dashboard
      </RouterLink>
    </div>

    <div v-else>
      <!-- Module Header -->
      <div class="flex items-start justify-between mb-6">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <CpBadge color="secondary">{{ module.category }}</CpBadge>
            <CpChip
              type="status"
              :status="module.status === 'published' ? 'healthy' : 'degraded'"
            >
              {{ module.status === 'published' ? 'Published' : 'Draft' }}
            </CpChip>
          </div>
          <h1 class="font-headline text-2xl font-bold text-cp-ink">{{ module.title }}</h1>
          <p class="font-body text-cp-body-sm text-cp-ink-ghost mt-0.5">
            Based on <span class="font-medium text-cp-ink-mid">{{ module.templateName }}</span>
            · Last updated {{ formatDate(module.updatedAt) }}
          </p>
        </div>

        <div class="flex items-center gap-2 ml-4 shrink-0">
          <CpButton
            v-if="module.status === 'draft'"
            variant="primary"
            size="md"
            :disabled="publishing"
            @click="publishModule"
          >
            {{ publishing ? 'Publishing…' : 'Publish' }}
          </CpButton>
          <CpButton
            variant="secondary"
            size="md"
            @click="router.push(`/modules/${module.id}/edit`)"
          >
            ✏️ Edit
          </CpButton>
          <CpButton variant="destructive" size="md" @click="confirmDelete">
            Delete
          </CpButton>
        </div>
      </div>

      <!-- View Toggle -->
      <div class="flex items-center gap-1 bg-slate-100 rounded-cp-lg p-1 mb-6 w-fit">
        <button
          @click="view = 'friendly'"
          :class="[
            'rounded-cp-md px-4 py-2 font-body text-sm font-semibold transition-all',
            view === 'friendly'
              ? 'bg-cp-surface text-cp-ink shadow-cp-subtle'
              : 'text-cp-ink-soft hover:text-cp-ink',
          ]"
        >
          👁 Friendly View
        </button>
        <button
          @click="view = 'builder'"
          :class="[
            'rounded-cp-md px-4 py-2 font-body text-sm font-semibold transition-all',
            view === 'builder'
              ? 'bg-cp-surface text-cp-ink shadow-cp-subtle'
              : 'text-cp-ink-soft hover:text-cp-ink',
          ]"
        >
          🤖 Builder View
        </button>
      </div>

      <!-- FRIENDLY VIEW -->
      <div v-if="view === 'friendly'" class="space-y-4">
        <CpCard
          v-for="[key, val] in friendlyEntries"
          :key="key"
          variant="default"
          padding="md"
        >
          <p class="cp-overline mb-1.5">{{ key.replace(/_/g, ' ') }}</p>

          <div v-if="Array.isArray(val)" class="flex flex-wrap gap-2 mt-1">
            <CpBadge
              v-for="item in val"
              :key="item"
              color="secondary"
            >
              {{ item }}
            </CpBadge>
            <span v-if="(val as unknown[]).length === 0" class="font-body text-cp-body-sm text-cp-ink-ghost">
              Not specified
            </span>
          </div>

          <p
            v-else-if="typeof val === 'boolean'"
            class="font-body text-base font-semibold"
            :class="val ? 'text-cp-tertiary' : 'text-cp-ink-soft'"
          >
            {{ val ? 'Yes' : 'No' }}
          </p>

          <p
            v-else-if="val !== '' && val !== null && val !== undefined"
            class="font-body text-cp-body-sm text-cp-ink-mid whitespace-pre-wrap leading-relaxed"
          >
            {{ val }}
          </p>

          <p v-else class="font-body text-cp-body-sm text-cp-ink-ghost italic">Not specified</p>
        </CpCard>
      </div>

      <!-- BUILDER VIEW -->
      <div v-else class="relative">
        <div class="flex items-center justify-between mb-2">
          <p class="font-body text-cp-body-sm text-cp-ink-soft">
            Structured output for developers and AI agents. Copy and paste directly into your build context.
          </p>
          <button
            @click="copyOutput"
            class="flex items-center gap-1.5 rounded-cp-md border border-cp-border bg-cp-surface px-3 py-1.5 font-body text-xs font-semibold text-cp-ink-soft hover:border-cp-primary hover:text-cp-primary transition-all"
          >
            {{ copied ? '✓ Copied!' : 'Copy' }}
          </button>
        </div>
        <pre class="bg-slate-900 text-emerald-400 rounded-cp-lg p-6 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre max-h-[600px] overflow-y-auto">{{ module.serializedOutput }}</pre>
      </div>

      <!-- Delete confirm dialog -->
      <div
        v-if="showDeleteConfirm"
        class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
        @click.self="showDeleteConfirm = false"
      >
        <div class="bg-cp-surface rounded-cp-xl p-6 max-w-sm w-full shadow-cp-overlay">
          <h2 class="font-headline text-lg font-bold text-cp-ink mb-2">Delete this module?</h2>
          <p class="font-body text-cp-body-sm text-cp-ink-soft mb-6">
            This action cannot be undone. The module and all its data will be permanently removed.
          </p>
          <div class="flex gap-3">
            <CpButton variant="secondary" size="md" class="flex-1" @click="showDeleteConfirm = false">
              Cancel
            </CpButton>
            <CpButton variant="destructive" size="md" class="flex-1" :disabled="deleting" @click="handleDelete">
              {{ deleting ? 'Deleting…' : 'Yes, Delete' }}
            </CpButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useModules } from '@/composables/useModules'
import { CpButton, CpCard, CpBadge, CpChip } from '@/components'
import type { PlaybookModule } from '@shared/schemas/module'

const route = useRoute()
const router = useRouter()
const { fetchModule, updateModule, deleteModule } = useModules()

const module = ref<PlaybookModule | null>(null)
const loading = ref(true)
const view = ref<'friendly' | 'builder'>('friendly')
const publishing = ref(false)
const deleting = ref(false)
const showDeleteConfirm = ref(false)
const copied = ref(false)

onMounted(async () => {
  const id = route.params.id as string
  module.value = await fetchModule(id)
  loading.value = false
})

const friendlyEntries = computed((): [string, unknown][] => {
  if (!module.value) return []
  return Object.entries(module.value.data)
})

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

async function publishModule() {
  if (!module.value) return
  publishing.value = true
  const updated = await updateModule(module.value.id, { status: 'published' })
  if (updated) module.value = updated
  publishing.value = false
}

function confirmDelete() {
  showDeleteConfirm.value = true
}

async function handleDelete() {
  if (!module.value) return
  deleting.value = true
  const ok = await deleteModule(module.value.id)
  if (ok) router.push('/')
  deleting.value = false
  showDeleteConfirm.value = false
}

async function copyOutput() {
  if (!module.value) return
  await navigator.clipboard.writeText(module.value.serializedOutput)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>
