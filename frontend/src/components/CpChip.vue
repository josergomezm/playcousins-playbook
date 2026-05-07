<template>
  <!-- Filter chip (toggleable) -->
  <button
    v-if="type === 'filter'"
    v-bind="$attrs"
    :class="[
      'inline-flex items-center h-8 px-2.5 rounded-cp-md border font-body text-[13px] font-medium',
      'transition-all duration-150 cursor-pointer select-none',
      'focus:outline-none focus:ring-2 focus:ring-cp-primary/20',
      active
        ? 'bg-cp-primary text-white border-transparent'
        : 'bg-cp-surface text-cp-ink border-cp-border hover:bg-slate-50',
    ]"
    @click="$emit('toggle')"
  >
    <slot />
  </button>

  <!-- Status chip (display-only) -->
  <span
    v-else
    :class="[
      'inline-flex items-center gap-1.5 h-7 px-2.5 rounded-cp-sm border font-body text-[12px] font-semibold',
      statusClasses,
    ]"
  >
    <span :class="dotClasses" class="w-1.5 h-1.5 rounded-full inline-block" />
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    type?: 'filter' | 'status'
    /** For type='filter': whether the chip is currently selected */
    active?: boolean
    /** For type='status': 'healthy' | 'degraded' | 'down' */
    status?: 'healthy' | 'degraded' | 'down'
  }>(),
  { type: 'filter', active: false, status: 'healthy' },
)

defineEmits<{ (e: 'toggle'): void }>()

const statusClasses = computed(() => {
  const map: Record<string, string> = {
    healthy:  'bg-cp-healthy-bg text-cp-healthy-text border-cp-healthy-border',
    degraded: 'bg-cp-degraded-bg text-cp-degraded-text border-cp-degraded-border',
    down:     'bg-cp-down-bg text-cp-down-text border-cp-down-border',
  }
  return map[props.status ?? 'healthy']
})

const dotClasses = computed(() => {
  const map: Record<string, string> = {
    healthy:  'bg-green-500',
    degraded: 'bg-yellow-400',
    down:     'bg-red-500',
  }
  return map[props.status ?? 'healthy']
})
</script>
