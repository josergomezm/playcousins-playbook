<template>
  <button
    v-bind="$attrs"
    :disabled="disabled"
    :class="classes"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', disabled: false },
)

const base =
  'inline-flex items-center justify-center font-body font-semibold rounded-cp-md ' +
  'transition-all duration-150 cursor-pointer select-none ' +
  'disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-cp-primary/20'

const sizeMap: Record<string, string> = {
  sm: 'h-[34px] px-5 text-[13px]',
  md: 'h-[40px] px-5 text-[15px]',
  lg: 'h-[48px] px-6 text-[15px]',
}

const variantMap: Record<string, string> = {
  primary:
    'bg-cp-primary text-white hover:bg-cp-primary-dark active:bg-cp-primary-deep active:scale-[0.98]',
  secondary:
    'bg-transparent text-cp-primary border border-cp-primary hover:bg-cp-primary-soft',
  ghost:
    'bg-transparent text-cp-ink-soft hover:bg-slate-100 hover:text-cp-ink',
  destructive:
    'bg-cp-error text-white hover:bg-red-600 active:bg-red-700 active:scale-[0.98]',
}

const classes = computed(() => [base, sizeMap[props.size], variantMap[props.variant]])
</script>
