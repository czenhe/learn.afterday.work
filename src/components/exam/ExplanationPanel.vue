<template>
  <div
    class="explanation"
    :style="{
      borderColor: `var(--color-${isCorrect ? 'success' : 'error'})`,
      background: `var(--color-${isCorrect ? 'success' : 'error'}-light)`,
    }"
  >
    <div class="explanation-header">
      <span
        class="ds-badge"
        :class="isCorrect ? 'ds-badge--success' : 'ds-badge--error'"
      >{{ isCorrect ? '✓ 正解' : '✕ 不正解' }}</span>
      <div class="explanation-answer">
        正解は <span class="ds-mono">{{ question.correctAnswer.toUpperCase() }}</span>:
        {{ question.choices.find(c => c.id === question.correctAnswer)?.text }}
      </div>
    </div>

    <template v-if="question.explanation">
      <div class="ds-eyebrow" style="margin-top: 16px; margin-bottom: 8px;">解説</div>
      <p class="explanation-text">{{ question.explanation }}</p>
    </template>
    <template v-else>
      <p class="explanation-pending">解説は準備中です</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { ExamQuestion } from '~/types'

const props = defineProps<{
  question: ExamQuestion
  selected: string
}>()

const isCorrect = computed(() => props.selected === props.question.correctAnswer)
</script>

<style scoped>
.explanation {
  border: 1px solid; border-radius: var(--radius-lg);
  padding: 28px; margin-bottom: var(--space-6);
}
.explanation-header { display: flex; align-items: flex-start; gap: var(--space-3); flex-wrap: wrap; }
.explanation-answer { font-size: var(--text-base); font-weight: var(--weight-bold); }
.explanation-text { font-size: var(--text-sm); line-height: var(--leading-loose); margin-top: var(--space-2); }
.explanation-pending { font-size: var(--text-sm); color: var(--color-text-muted); margin-top: var(--space-3); }
</style>
