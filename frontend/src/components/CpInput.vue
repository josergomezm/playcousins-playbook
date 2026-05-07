<template>
  <div class="flex flex-col gap-1.5">
    <!-- Label -->
    <label
      v-if="label"
      :for="inputId"
      class="font-body text-[14px] font-medium text-cp-ink-mid"
    >
      {{ label }}
      <span v-if="required" class="text-cp-error ml-0.5">*</span>
    </label>

    <!-- Input wrapper -->
    <input
      :id="inputId"
      v-bind="$attrs"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :type="type"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :class="[
        'w-full h-[40px] px-3.5 rounded-cp-md border font-body text-[15px] text-cp-ink',
        'placeholder:text-cp-ink-ghost bg-cp-surface',
        'transition-all duration-150 outline-none',
        'focus:border-cp-primary focus:ring-2 focus:ring-cp-primary/[0.12]',
        hasError
          ? 'border-cp-error focus:border-cp-error focus:ring-cp-error/[0.12]'
          : 'border-cp-border',
        disabled
          ? 'bg-cp-bg opacity-50 cursor-not-allowed'
          : '',
      ]"
    />

    <!-- Helper / Error text -->
    <p
      v-if="hasError"
      class="font-body text-[13px] text-cp-error"
    >
      {{ error }}
    </p>
    <p
      v-else-if="helper"
      class="font-body text-[13px] text-cp-ink-soft"
    >
      {{ helper }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    label?: string
    placeholder?: string
    helper?: string
    error?: string
    type?: string
    disabled?: boolean
    required?: boolean
    id?: string
  }>(),
  { type: 'text', disabled: false, required: false },
)

defineEmits<{ (e: 'update:modelValue', value: string): void }>()

const inputId = computed(() => props.id ?? `cp-input-${Math.random().toString(36).slice(2, 7)}`)
const hasError = computed(() => !!props.error)
</script>
