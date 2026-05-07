<template>
  <span :class="classes">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/** A small pill badge for labels, tags, counts, categories. */
const props = withDefaults(
  defineProps<{
    color?: 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'error' | 'neutral'
    size?: 'sm' | 'md'
  }>(),
  { color: 'primary', size: 'md' },
)

const colorMap: Record<string, string> = {
  primary:   'bg-cp-primary-soft text-cp-primary-dark',
  secondary: 'bg-cp-secondary-soft text-purple-700',
  tertiary:  'bg-cp-tertiary-soft text-teal-700',
  success:   'bg-green-50 text-green-700',
  warning:   'bg-yellow-50 text-yellow-700',
  error:     'bg-red-50 text-red-700',
  neutral:   'bg-slate-100 text-slate-600',
}

const sizeMap: Record<string, string> = {
  sm: 'text-[11px] px-1.5 py-0.5',
  md: 'text-xs px-2 py-0.5',
}

const classes = computed(() =>
  [
    'inline-flex items-center font-body font-semibold rounded-cp-full',
    colorMap[props.color],
    sizeMap[props.size],
  ].join(' '),
)
</script>
