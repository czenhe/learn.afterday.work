<template>
  <div class="page">
    <!-- Nav bar -->
    <div class="problem-nav">
      <div class="ds-mono problem-nav-breadcrumb">
        コーディング / <span style="color: var(--color-text);">{{ problem?.title ?? '...' }}</span>
      </div>
      <div class="problem-nav-actions">
        <NuxtLink to="/coding" class="ds-btn ds-btn--ghost ds-btn--sm">問題リストへ</NuxtLink>
      </div>
    </div>

    <div v-if="pending" class="loading">
      <div class="ds-skel" style="width: 200px; height: 24px; margin-bottom: 12px;" />
      <div class="ds-skel" style="width: 100%; height: 400px;" />
    </div>
    <div v-else-if="!problem" class="empty">問題が見つかりません</div>

    <div v-else class="coding-layout">
      <!-- SP: segmented tabs -->
      <div class="sp-tabs">
        <button
          class="sp-tab"
          :class="{ 'sp-tab--active': spTab === 'problem' }"
          @click="spTab = 'problem'"
        >問題文</button>
        <button
          class="sp-tab"
          :class="{ 'sp-tab--active': spTab === 'editor' }"
          @click="spTab = 'editor'"
        >解答</button>
      </div>

      <!-- LEFT: Problem pane -->
      <div class="problem-pane" :class="{ 'sp-hidden': spTab !== 'problem' }">
        <div class="problem-meta">
          <span
            class="ds-badge ds-badge--difficulty"
            :class="`ds-badge--${problem.difficulty === 'easy' ? 'success' : problem.difficulty === 'medium' ? 'warning' : 'error'}`"
          >{{ problem.difficulty }}</span>
          <span class="ds-badge">{{ problem.category }}</span>
          <span v-for="tag in problem.tags?.slice(0, 2) ?? []" :key="tag" class="ds-badge">{{ tag }}</span>
        </div>
        <h1 class="ds-h3 problem-title">{{ problem.title }}</h1>
        <p class="problem-desc" v-html="problem.description" />

        <div class="ds-eyebrow" style="margin-bottom: 8px;">制約</div>
        <ul class="constraints-list">
          <li v-for="c in problem.constraints" :key="c">{{ c }}</li>
        </ul>

        <div class="ds-eyebrow" style="margin-bottom: 8px; margin-top: 24px;">入出力例</div>
        <div class="examples">
          <div v-for="(ex, i) in problem.examples" :key="i" class="ds-card example-card">
            <div class="ds-mono" style="font-size: 12px; color: var(--color-text-muted); margin-bottom: 6px;">Example {{ i + 1 }}</div>
            <div class="ds-mono example-body">
              <div>Input:&nbsp; {{ ex.input }}</div>
              <div>Output: {{ ex.output }}</div>
              <div v-if="ex.explanation" style="color: var(--color-text-muted);">// {{ ex.explanation }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT: Editor pane -->
      <div class="editor-pane" :class="{ 'sp-hidden': spTab !== 'editor' }">
        <CodeEditor
          :starter-code="problem.starterCode"
          :language="selectedLanguage"
          @change-language="selectedLanguage = $event"
          @run="onRun"
        />
        <TestResultPanel
          :result="judgeResult"
          :is-loading="isRunning"
          :test-cases="problem.testCases"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CodingProblem, CodingLanguage } from '~/types'

const route = useRoute()
const problemId = computed(() => route.params.problemId as string)
const { runCode, result: judgeResult, isLoading: isRunning } = useJudge0()

const LANGUAGE_IDS: Record<CodingLanguage, number> = { js: 63, ts: 74, python: 71 }

const { data: problem, pending } = await useAsyncData<CodingProblem>(
  `coding-${problemId.value}`,
  () => $fetch(`/data/coding/${problemId.value}.json`),
  { lazy: true }
)

const selectedLanguage = ref<CodingLanguage>('python')
const spTab = ref<'problem' | 'editor'>('problem')

async function onRun(code: string) {
  if (!problem.value) return
  spTab.value = 'editor'
  await runCode({
    sourceCode: code,
    languageId: LANGUAGE_IDS[selectedLanguage.value],
    stdin: problem.value.testCases[0]?.input,
  })
}
</script>

<style scoped>
/* Nav bar */
.problem-nav {
  padding: var(--space-3) var(--space-5);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg-surface);
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: var(--space-3);
}
.problem-nav-breadcrumb { font-size: var(--text-sm); color: var(--color-text-muted); }
.problem-nav-actions { display: flex; gap: var(--space-2); }

/* Skeleton / empty */
.loading { padding: var(--space-6) var(--space-5); }
.empty { padding: var(--space-7); text-align: center; color: var(--color-text-muted); }

/* SP segmented tabs */
.sp-tabs {
  display: flex; margin: var(--space-4) var(--space-5) 0;
  background: var(--color-bg-surface2); border-radius: var(--radius-md);
  padding: 4px; gap: 4px;
}
@media (min-width: 1024px) { .sp-tabs { display: none; } }

.sp-tab {
  flex: 1; text-align: center; padding: 8px; font-size: var(--text-sm); font-weight: var(--weight-medium);
  border: none; border-radius: var(--radius-sm); background: transparent;
  color: var(--color-text-muted); cursor: pointer; transition: background .12s, color .12s;
}
.sp-tab--active {
  background: var(--color-bg-surface); color: var(--color-text);
  font-weight: var(--weight-bold); box-shadow: var(--shadow-sm);
}

/* Layout */
.coding-layout {
  display: flex; flex-direction: column;
}
@media (min-width: 1024px) {
  .coding-layout { display: grid; grid-template-columns: 45% 55%; height: calc(100vh - 113px); }
}

/* SP tab visibility */
.sp-hidden { display: none; }
@media (min-width: 1024px) { .sp-hidden { display: flex !important; } }

/* Problem pane */
.problem-pane {
  padding: var(--space-6) var(--space-5);
  overflow-y: auto;
  background: var(--color-bg);
}
@media (min-width: 1024px) {
  .problem-pane {
    padding: 32px; border-right: 1px solid var(--color-border);
    display: block;
  }
}

.problem-meta { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin-bottom: 14px; }
.problem-title { margin-bottom: var(--space-4); }
.problem-desc { font-size: var(--text-sm); line-height: var(--leading-loose); margin-bottom: var(--space-5); }
.constraints-list { list-style: disc inside; font-size: var(--text-sm); line-height: var(--leading-loose); margin-bottom: var(--space-5); }

.examples { display: flex; flex-direction: column; gap: var(--space-3); }
.example-card { padding: var(--space-4); background: var(--color-bg-surface2); }
.example-body { font-size: 13px; line-height: 1.8; }

/* Editor pane */
.editor-pane {
  display: flex; flex-direction: column; min-height: 0;
}
@media (min-width: 1024px) { .editor-pane { overflow: hidden; } }
</style>
