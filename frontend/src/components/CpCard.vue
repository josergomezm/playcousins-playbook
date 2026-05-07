<template>
  <div :class="classes">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    /** 'default' — flat 1px border; 'elevated' — medium shadow with hover lift */
    variant?: 'default' | 'elevated'
    /** Adds the primary glow — use on live / actively-updating service cards */
    glow?: boolean
    padding?: 'sm' | 'md' | 'lg' | 'none'
  }>(),
  { variant: 'default', glow: false, padding: 'md' },
)

const paddingMap: Record<string, string> = {
  none: '',
  sm:   'p-3',
  md:   'p-5',
  lg:   'p-6',
}

const classes = computed(() => {
  const base = 'bg-cp-surface rounded-cp-lg transition-all duration-200'
  const pad  = paddingMap[props.padding]

  const variant =
    props.variant === 'elevated'
      ? 'shadow-cp-medium hover:shadow-cp-large hover:-translate-y-px'
      : 'border border-cp-border hover:border-cp-border-mid'

  const glowClass = props.glow ? 'shadow-cp-glow' : ''

  return [base, pad, variant, glowClass].filter(Boolean).join(' ')
})
</script>
