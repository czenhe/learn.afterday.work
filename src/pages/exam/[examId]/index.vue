<template>
  <div class="page">
    <!-- Page title -->
    <div class="page-header">
      <div class="breadcrumb ds-mono">
        試験 / <span class="breadcrumb-current">{{ examLabel }}</span>
      </div>
      <div class="title-row">
        <span class="ds-badge ds-badge--accent" style="height: 26px; font-size: 12px;">{{ examCode }}</span>
        <h1 class="ds-h2">{{ examLabel }}</h1>
      </div>
    </div>

    <div class="layout">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="ds-eyebrow sidebar-label">年度</div>
        <div class="year-list">
          <button
            v-for="(year, i) in years"
            :key="year"
            class="year-item"
            :class="{ active: i === 0 }"
          >{{ year }}</button>
        </div>

        <div class="ds-eyebrow sidebar-label" style="margin-top: 20px;">進捗</div>
        <div v-if="examData" class="sidebar-progress">
          <div class="progress-row">
            <span class="ds-muted">{{ examData.meta.year }}年 {{ examData.meta.season === 'spring' ? '春期' : '秋期' }}</span>
            <span class="ds-mono">{{ answeredCount }} / {{ examData.meta.totalQuestions }}</span>
          </div>
          <div class="ds-progress">
            <div class="ds-progress__fill" :style="{ width: `${progress}%` }" />
          </div>
        </div>
      </aside>

      <!-- Main -->
      <main class="main">
        <!-- Filter bar -->
        <div class="filter-bar">
          <div class="ds-tabs" style="border-bottom: none;">
            <button
              v-for="tab in tabs"
              :key="tab.key"
              class="ds-tabs__item"
              :class="{ 'ds-tabs__item--active': activeTab === tab.key }"
              @click="activeTab = tab.key"
            >{{ tab.label }}</button>
          </div>
        </div>

        <!-- Loading -->
        <div v-if="pending" class="list-loading">
          <div v-for="i in 5" :key="i" class="ds-card ds-skel-row">
            <div class="ds-skel" style="width: 40px; height: 12px;" />
            <div style="flex: 1;">
              <div class="ds-skel" style="width: 70%; height: 14px; margin-bottom: 6px;" />
              <div class="ds-skel" style="width: 40%; height: 10px;" />
            </div>
            <div class="ds-skel" style="width: 60px; height: 22px; border-radius: 999px;" />
          </div>
        </div>

        <!-- Question list -->
        <div v-else-if="filteredQuestions.length > 0" class="question-list">
          <NuxtLink
            v-for="q in filteredQuestions"
            :key="q.id"
            :to="`/exam/${examId}/${q.id}`"
            class="ds-card ds-card--hover question-row"
          >
            <div class="ds-mono q-num">Q{{ String(q.questionNumber).padStart(2, '0') }}</div>
            <div class="q-body">
              <div class="q-text">{{ q.questionText.slice(0, 80) }}{{ q.questionText.length > 80 ? '…' : '' }}</div>
              <div class="q-meta">
                <span v-for="tag in q.tags.slice(0, 2)" :key="tag" class="ds-badge" style="height: 18px; font-size: 10px;">{{ tag }}</span>
              </div>
            </div>
            <span
              class="ds-badge ds-badge--difficulty"
              :class="`ds-badge--${q.difficulty === 'easy' ? 'success' : q.difficulty === 'medium' ? 'warning' : 'error'}`"
            >{{ q.difficulty }}</span>
            <span
              class="ds-badge q-state-badge"
              :class="getAnswer(q.id) !== null ? (isCorrect(q.id) ? 'ds-badge--success' : 'ds-badge--error') : ''"
              style="min-width: 64px; justify-content: center;"
            >{{ getAnswer(q.id) !== null ? (isCorrect(q.id) ? '正解' : '不正解') : '未着手' }}</span>
          </NuxtLink>
        </div>

        <div v-else class="empty">表示する問題がありません</div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ExamQuestionFile } from '~/types'

const route = useRoute()
const examId = computed(() => route.params.examId as string)
const { getAnswer, isCorrect, getProgress } = useExamProgress()

const examMeta: Record<string, { code: string; label: string }> = {
  kihon:     { code: 'FE', label: '基本情報技術者試験' },
  ouyou:     { code: 'AP', label: '応用情報技術者試験' },
  sc:        { code: 'SC', label: '情報処理安全確保支援士' },
  architect: { code: 'SA', label: 'システムアーキテクト' },
  pm:        { code: 'PM', label: 'プロジェクトマネージャ' },
  sm:        { code: 'SM', label: 'システムマネージャ' },
}
const examCode = computed(() => examMeta[examId.value]?.code ?? examId.value.toUpperCase())
const examLabel = computed(() => examMeta[examId.value]?.label ?? examId.value)

const years = ['2024 春期', '2024 秋期', '2023 春期', '2023 秋期', '2022 春期']
const tabs = [
  { key: 'all', label: 'すべて' },
  { key: 'unanswered', label: '未着手' },
  { key: 'review', label: '復習' },
]
const activeTab = ref('all')

const { data: examData, pending } = await useAsyncData<ExamQuestionFile>(
  `exam-${examId.value}`,
  () => $fetch(`/data/exams/${examId.value}/2024-spring.json`).catch(() => null) as any,
  { lazy: true, default: () => null }
)

const filteredQuestions = computed(() => {
  const qs = examData.value?.questions ?? []
  if (activeTab.value === 'unanswered') return qs.filter(q => getAnswer(q.id) === null)
  if (activeTab.value === 'review') return qs.filter(q => isCorrect(q.id) === false)
  return qs
})

const answeredCount = computed(() =>
  (examData.value?.questions ?? []).filter(q => getAnswer(q.id) !== null).length
)
const progress = computed(() =>
  examData.value ? getProgress(examData.value.questions.map(q => q.id)) : 0
)
</script>

<style scoped>
.page { max-width: 1152px; margin: 0 auto; padding: var(--space-5); }
@media (min-width: 1024px) { .page { padding: var(--space-6) var(--space-8); } }

.page-header { margin-bottom: var(--space-5); }
.breadcrumb { font-size: var(--text-xs); color: var(--color-text-muted); margin-bottom: var(--space-3); }
.breadcrumb-current { color: var(--color-text); }
.title-row { display: flex; align-items: center; gap: var(--space-3); }

/* Layout */
.layout { display: block; }
@media (min-width: 1024px) { .layout { display: grid; grid-template-columns: 260px 1fr; gap: var(--space-6); } }

/* Sidebar */
.sidebar {
  display: none;
  border: 1px solid var(--color-border); border-radius: var(--radius-lg);
  background: var(--color-bg-surface); padding: var(--space-5);
  height: fit-content;
}
@media (min-width: 1024px) { .sidebar { display: block; } }
.sidebar-label { margin-bottom: var(--space-3); }
.year-list { display: flex; flex-direction: column; gap: 2px; }
.year-item {
  padding: 8px 10px; border-radius: var(--radius-md); font-size: var(--text-sm);
  background: transparent; border: none; cursor: pointer; text-align: left;
  color: var(--color-text); transition: background .12s;
}
.year-item:hover { background: var(--color-bg-surface2); }
.year-item.active { background: var(--color-accent-light); color: var(--color-accent); font-weight: var(--weight-bold); }
.sidebar-progress { margin-top: var(--space-2); }
.progress-row { display: flex; justify-content: space-between; font-size: var(--text-sm); margin-bottom: var(--space-2); }

/* Filter bar */
.filter-bar { margin-bottom: var(--space-5); overflow-x: auto; }

/* Question list */
.question-list { display: flex; flex-direction: column; gap: var(--space-2); }
.question-row {
  padding: var(--space-4); display: flex; align-items: center; gap: var(--space-4);
  text-decoration: none; color: var(--color-text);
}
.q-num { width: 40px; color: var(--color-text-muted); font-size: var(--text-sm); flex-shrink: 0; }
.q-body { flex: 1; min-width: 0; }
.q-text { font-size: var(--text-sm); font-weight: var(--weight-medium); margin-bottom: 4px; }
.q-meta { display: flex; gap: var(--space-2); flex-wrap: wrap; margin-top: 4px; }
.q-state-badge { flex-shrink: 0; }

/* Skeleton rows */
.list-loading { display: flex; flex-direction: column; gap: var(--space-2); }
.ds-skel-row { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-4); }

.empty { padding: var(--space-7); text-align: center; color: var(--color-text-muted); }
</style>
