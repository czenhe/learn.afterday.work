<template>
  <div>
    <!-- Question nav bar -->
    <div class="question-nav">
      <div class="ds-mono question-nav-breadcrumb">
        {{ examCode }} / <span style="color: var(--color-text);">Q{{ String(question?.questionNumber ?? 0).padStart(2, '0') }}</span>
      </div>
      <div class="question-nav-actions">
        <NuxtLink v-if="prevId" :to="`/exam/${examId}/${prevId}`" class="ds-btn ds-btn--ghost ds-btn--sm">← 前の問題</NuxtLink>
        <span class="ds-mono question-nav-count">{{ currentIndex + 1 }} / {{ questions.length }}</span>
        <NuxtLink v-if="nextId" :to="`/exam/${examId}/${nextId}`" class="ds-btn ds-btn--secondary ds-btn--sm">次の問題 →</NuxtLink>
      </div>
    </div>

    <div class="container">
      <!-- Loading skeleton -->
      <div v-if="pending" class="skeleton-block">
        <div class="ds-skel" style="width: 60%; height: 24px; margin-bottom: 12px;" />
        <div class="ds-skel" style="width: 100%; height: 16px; margin-bottom: 8px;" />
        <div class="ds-skel" style="width: 80%; height: 16px;" />
      </div>

      <div v-else-if="!question" class="empty">問題が見つかりません</div>

      <div v-else>
        <!-- Question header -->
        <div class="question-header">
          <span class="ds-mono question-num">問題 {{ String(question.questionNumber).padStart(2, '0') }}</span>
          <span
            class="ds-badge ds-badge--difficulty"
            :class="`ds-badge--${question.difficulty === 'easy' ? 'success' : question.difficulty === 'medium' ? 'warning' : 'error'}`"
          >{{ question.difficulty }}</span>
          <span v-for="tag in question.tags" :key="tag" class="ds-badge">{{ tag }}</span>
        </div>

        <!-- Question body -->
        <h1 class="ds-h3 question-title">{{ question.questionText }}</h1>

        <!-- Choices -->
        <div class="choices">
          <button
            v-for="choice in question.choices"
            :key="choice.id"
            class="ds-choice"
            :class="{
              'ds-choice--selected': !answered && selectedChoice === choice.id,
              'ds-choice--correct': answered && choice.id === question.correctAnswer,
              'ds-choice--wrong': answered && selectedChoice === choice.id && choice.id !== question.correctAnswer,
            }"
            :disabled="answered"
            @click="onSelect(choice.id)"
          >
            <div class="ds-choice__key">{{ choice.id.toUpperCase() }}</div>
            <div class="ds-choice__label">{{ choice.text }}</div>
          </button>
        </div>

        <!-- Action -->
        <div v-if="!answered" class="action-bar">
          <button class="ds-btn ds-btn--ghost" @click="skipQuestion">解答をスキップ</button>
          <button
            class="ds-btn ds-btn--primary ds-btn--lg"
            :disabled="!selectedChoice"
            @click="onAnswer"
          >回答する</button>
        </div>

        <!-- Explanation -->
        <div
          v-if="answered"
          class="explanation"
          :style="{ borderColor: `var(--color-${isCorrect(questionId) ? 'success' : 'error'})`, background: `var(--color-${isCorrect(questionId) ? 'success' : 'error'}-light)` }"
        >
          <div class="explanation-header">
            <span
              class="ds-badge"
              :class="isCorrect(questionId) ? 'ds-badge--success' : 'ds-badge--error'"
            >{{ isCorrect(questionId) ? '✓ 正解' : '✕ 不正解' }}</span>
            <div class="explanation-answer">
              正解は <span class="ds-mono">{{ question.correctAnswer.toUpperCase() }}</span>: {{ question.choices.find(c => c.id === question!.correctAnswer)?.text }}
            </div>
          </div>

          <template v-if="question.explanation">
            <div class="ds-eyebrow" style="margin-top: 16px; margin-bottom: 8px;">解説</div>
            <p class="explanation-text">{{ question.explanation }}</p>
          </template>
          <template v-else>
            <p class="explanation-pending">解説は準備中です</p>
          </template>

          <div v-if="question.tags.length > 0" class="explanation-tags">
            <div class="ds-eyebrow" style="margin-bottom: 8px;">関連</div>
            <div class="tags-row">
              <span v-for="tag in question.tags" :key="tag" class="ds-badge">{{ tag }}</span>
            </div>
          </div>

          <div class="explanation-actions">
            <NuxtLink v-if="nextId" :to="`/exam/${examId}/${nextId}`" class="ds-btn ds-btn--primary">次の問題へ →</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ExamQuestion, ExamQuestionFile } from '~/types'

const route = useRoute()
const examId = computed(() => route.params.examId as string)
const questionId = computed(() => route.params.questionId as string)
const { getAnswer, isCorrect, saveAnswer } = useExamProgress()

const examCodeMap: Record<string, string> = {
  kihon: 'FE', ouyou: 'AP', sc: 'SC', architect: 'SA', pm: 'PM', sm: 'SM',
}
const examCode = computed(() => examCodeMap[examId.value] ?? examId.value.toUpperCase())

const { data: examData, pending } = await useAsyncData<ExamQuestionFile>(
  `exam-${examId.value}`,
  () => $fetch(`/data/exams/${examId.value}/2024-spring.json`).catch(() => null) as any,
  { lazy: true, default: () => null }
)

const question = computed<ExamQuestion | undefined>(() =>
  examData.value?.questions.find(q => q.id === questionId.value)
)
const questions = computed(() => examData.value?.questions ?? [])
const currentIndex = computed(() => questions.value.findIndex(q => q.id === questionId.value))
const prevId = computed(() => questions.value[currentIndex.value - 1]?.id)
const nextId = computed(() => questions.value[currentIndex.value + 1]?.id)

const selectedChoice = ref<string | null>(getAnswer(questionId.value))
const answered = ref<boolean>(getAnswer(questionId.value) !== null)

watch(questionId, () => {
  selectedChoice.value = getAnswer(questionId.value)
  answered.value = getAnswer(questionId.value) !== null
})

function onSelect(choiceId: string) {
  if (!answered.value) selectedChoice.value = choiceId
}

function onAnswer() {
  if (!selectedChoice.value || !question.value) return
  saveAnswer(questionId.value, selectedChoice.value, selectedChoice.value === question.value.correctAnswer)
  answered.value = true
}

function skipQuestion() {
  if (nextId.value) navigateTo(`/exam/${examId.value}/${nextId.value}`)
}
</script>

<style scoped>
/* Question nav */
.question-nav {
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg-surface);
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: var(--space-3);
}
.question-nav-breadcrumb { font-size: var(--text-sm); color: var(--color-text-muted); }
.question-nav-actions { display: flex; align-items: center; gap: var(--space-3); }
.question-nav-count { font-size: var(--text-sm); color: var(--color-text-muted); }

/* Container */
.container { max-width: 880px; margin: 0 auto; padding: var(--space-6) var(--space-5); }
@media (min-width: 768px) { .container { padding: var(--space-7) var(--space-8); } }

/* Question header */
.question-header { display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4); flex-wrap: wrap; }
.question-num { font-size: var(--text-sm); color: var(--color-text-muted); }

/* Question title */
.question-title { margin-bottom: var(--space-6); line-height: var(--leading-normal); }

/* Choices */
.choices { display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: var(--space-6); }

/* Action bar */
.action-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-6); }

/* Explanation */
.explanation {
  border: 1px solid; border-radius: var(--radius-lg);
  padding: 28px; margin-bottom: var(--space-6);
}
.explanation-header { display: flex; align-items: flex-start; gap: var(--space-3); flex-wrap: wrap; }
.explanation-answer { font-size: var(--text-base); font-weight: var(--weight-bold); }
.explanation-text { font-size: var(--text-sm); line-height: var(--leading-loose); margin-top: var(--space-2); }
.explanation-pending { font-size: var(--text-sm); color: var(--color-text-muted); margin-top: var(--space-3); }
.explanation-tags { margin-top: var(--space-4); }
.tags-row { display: flex; gap: var(--space-2); flex-wrap: wrap; }
.explanation-actions { display: flex; justify-content: flex-end; margin-top: var(--space-5); }

.skeleton-block { padding: var(--space-5); }
.empty { padding: var(--space-7); text-align: center; color: var(--color-text-muted); }
</style>
