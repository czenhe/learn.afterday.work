<template>
  <div class="result-panel">
    <!-- Header -->
    <div class="result-header">
      <span class="result-title">テスト結果</span>
      <span
        v-if="result && passCount !== null"
        class="ds-badge ds-badge--success"
      >{{ passCount }} / {{ testCases.length }} passed</span>
      <div class="result-spacer" />
      <span v-if="result?.time" class="ds-mono result-time">実行時間: {{ result.time }}s</span>
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="result-loading">
      <div class="ds-skel" style="width: 80%; height: 14px; margin: 0 auto;" />
    </div>

    <!-- Results per test case -->
    <div v-else-if="result && testCases.length > 0" class="case-list">
      <div
        v-for="(tc, i) in testCases"
        :key="i"
        class="case-row"
        :class="{ 'case-row--last': i === testCases.length - 1 }"
      >
        <div class="case-left">
          <span
            class="ds-badge ds-badge--difficulty"
            :class="caseResult(i) ? 'ds-badge--success' : 'ds-badge--error'"
          >{{ caseResult(i) ? 'PASS ✓' : 'FAIL ✕' }}</span>
          <span class="ds-mono case-name">Case {{ i + 1 }}: {{ tc.input }}</span>
        </div>
      </div>
    </div>

    <!-- Raw output (no test cases) -->
    <div v-else-if="result" class="result-body">
      <div v-if="result.stdout" class="result-section">
        <div class="ds-eyebrow" style="margin-bottom: 6px;">標準出力</div>
        <pre class="output-block">{{ result.stdout }}</pre>
      </div>
      <div v-if="result.stderr" class="result-section">
        <div class="ds-eyebrow" style="margin-bottom: 6px; color: var(--color-error);">標準エラー</div>
        <pre class="output-block output-block--error">{{ result.stderr }}</pre>
      </div>
      <div v-if="result.compileOutput" class="result-section">
        <div class="ds-eyebrow" style="margin-bottom: 6px; color: var(--color-error);">コンパイルエラー</div>
        <pre class="output-block output-block--error">{{ result.compileOutput }}</pre>
      </div>
    </div>

    <div v-else class="result-empty">コードを実行すると結果がここに表示されます</div>
  </div>
</template>

<script setup lang="ts">
import type { Judge0Result } from '~/types'

const props = defineProps<{
  result: Judge0Result | null
  isLoading: boolean
  testCases: { input: string; expectedOutput: string }[]
}>()

function caseResult(index: number): boolean {
  if (!props.result?.stdout) return false
  const lines = props.result.stdout.trim().split('\n')
  return lines[index]?.trim() === props.testCases[index]?.expectedOutput?.trim()
}

const passCount = computed(() => {
  if (!props.result || props.testCases.length === 0) return null
  return props.testCases.filter((_, i) => caseResult(i)).length
})
</script>

<style scoped>
.result-panel {
  background: var(--color-bg-surface);
  border-top: 1px solid var(--color-border);
  flex-shrink: 0;
}

.result-header {
  display: flex; align-items: center; gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg-surface2);
}
.result-title { font-size: var(--text-sm); font-weight: var(--weight-bold); }
.result-spacer { flex: 1; }
.result-time { font-size: 12px; color: var(--color-text-muted); }

.result-loading { padding: var(--space-4); }
.result-empty { padding: var(--space-5); color: var(--color-text-muted); font-size: var(--text-sm); text-align: center; }

.case-list { max-height: 280px; overflow-y: auto; }
.case-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px var(--space-4); border-bottom: 1px solid var(--color-border);
}
.case-row--last { border-bottom: none; }
.case-left { display: flex; align-items: center; gap: var(--space-3); }
.case-name { font-size: 13px; color: var(--color-text-muted); }

.result-body { padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-4); }
.result-section { display: flex; flex-direction: column; }
.output-block {
  background: #1C1B17; color: #E6E3DA;
  font-family: var(--font-mono); font-size: 13px;
  padding: var(--space-3); border-radius: var(--radius-sm);
  overflow-x: auto; white-space: pre-wrap; word-break: break-all;
}
.output-block--error { color: #fc8181; }
</style>
