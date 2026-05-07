<template>
  <main class="max-w-4xl mx-auto px-6 py-16">
    <h1 class="font-headline text-cp-headline font-bold text-cp-ink mb-3">Vibe Starter</h1>
    <p class="font-body text-cp-body-lg text-cp-ink-soft mb-10">
      Your full-stack boilerplate is running. Start building!
    </p>

    <!-- API Items card -->
    <CpCard variant="elevated" padding="lg">
      <h2 class="font-headline text-[20px] font-semibold text-cp-ink mb-5">Items from API</h2>

      <div v-if="loading" class="font-body text-cp-ink-ghost text-cp-body-sm">Loading…</div>

      <div v-else-if="error" class="font-body text-cp-error text-cp-body-sm">{{ error }}</div>

      <ul v-else class="space-y-2">
        <li
          v-for="item in items"
          :key="item.id"
          class="flex items-center gap-3 px-4 py-3 bg-cp-bg rounded-cp-md border border-cp-border"
        >
          <span class="font-body font-medium text-cp-ink text-cp-body-sm">{{ item.name }}</span>
          <span class="font-body text-cp-caption text-cp-ink-ghost ml-auto">{{ item.createdAt }}</span>
        </li>
        <li v-if="items.length === 0" class="font-body text-cp-ink-ghost text-cp-body-sm">
          No items yet. Add one via the API!
        </li>
      </ul>
    </CpCard>
  </main>
</template>

<script setup lang="ts">
import { useItems } from '@/composables/useItems'
import { CpCard } from '@/components'

const { items, loading, error } = useItems()
</script>
