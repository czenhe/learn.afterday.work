<template>
  <div class="choices">
    <button
      v-for="choice in choices"
      :key="choice.id"
      class="ds-choice"
      :class="{
        'ds-choice--selected': !disabled && selected === choice.id,
        'ds-choice--correct': correctAnswer !== undefined && choice.id === correctAnswer,
        'ds-choice--wrong': correctAnswer !== undefined && selected === choice.id && choice.id !== correctAnswer,
      }"
      :disabled="disabled"
      @click="$emit('select', choice.id)"
    >
      <div class="ds-choice__key">{{ choice.id.toUpperCase() }}</div>
      <div class="ds-choice__label">{{ choice.text }}</div>
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  choices: { id: string; text: string }[]
  selected: string | null
  correctAnswer?: string
  disabled?: boolean
}>()
defineEmits<{ (e: 'select', id: string): void }>()
</script>

<style scoped>
.choices { display: flex; flex-direction: column; gap: var(--space-3); }
</style>
