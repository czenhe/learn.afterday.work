<template>
  <div>
    <div class="question-header">
      <span class="ds-mono question-num">問題 {{ String(question.questionNumber).padStart(2, '0') }}</span>
      <span
        class="ds-badge ds-badge--difficulty"
        :class="`ds-badge--${question.difficulty === 'easy' ? 'success' : question.difficulty === 'medium' ? 'warning' : 'error'}`"
      >{{ question.difficulty }}</span>
      <span v-for="tag in question.tags" :key="tag" class="ds-badge">{{ tag }}</span>
    </div>
    <h1 class="ds-h3 question-title">{{ question.questionText }}</h1>
  </div>
</template>

<script setup lang="ts">
import type { ExamQuestion } from '~/types'
defineProps<{
  question: ExamQuestion
  selectedChoice: string | null
  answered: boolean
}>()
</script>

<style scoped>
.question-header { display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4); flex-wrap: wrap; }
.question-num { font-size: var(--text-sm); color: var(--color-text-muted); }
.question-title { margin-bottom: var(--space-6); line-height: var(--leading-normal); }
</style>
