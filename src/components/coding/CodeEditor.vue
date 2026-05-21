<template>
  <div class="code-editor">
    <!-- Language tabs -->
    <div class="editor-tabs">
      <button
        v-for="lang in languages"
        :key="lang.id"
        class="editor-tab"
        :class="{ 'editor-tab--active': language === lang.id }"
        @click="$emit('change-language', lang.id)"
      >{{ lang.label }}</button>
      <div class="editor-tabs-spacer" />
      <div class="ds-mono editor-tab-meta">{{ langMeta }}</div>
    </div>

    <!-- Code area -->
    <textarea
      ref="editorRef"
      class="editor-area"
      :value="currentCode"
      spellcheck="false"
      autocomplete="off"
      autocorrect="off"
      @input="onInput"
      @keydown.tab.prevent="onTab"
    />

    <!-- Run bar -->
    <div class="run-bar">
      <div class="ds-mono run-bar-info">{{ langMeta }}</div>
      <div class="run-bar-actions">
        <button class="ds-btn ds-btn--secondary ds-btn--sm" @click="onReset">リセット</button>
        <button
          class="ds-btn ds-btn--primary"
          :disabled="isRunning"
          @click="onRun"
        >{{ isRunning ? '実行中...' : '▶ 実行する' }}</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CodingLanguage } from '~/types'

const props = defineProps<{
  starterCode: { js: string; ts: string; python: string }
  language: CodingLanguage
}>()
const emit = defineEmits<{
  (e: 'change-language', lang: CodingLanguage): void
  (e: 'run', code: string): void
}>()

const languages = [
  { id: 'js' as CodingLanguage, label: 'JavaScript' },
  { id: 'ts' as CodingLanguage, label: 'TypeScript' },
  { id: 'python' as CodingLanguage, label: 'Python' },
]

const langMetaMap: Record<CodingLanguage, string> = {
  js: 'JavaScript · Node 20',
  ts: 'TypeScript · Node 20',
  python: 'Python 3.11',
}

const langMeta = computed(() => langMetaMap[props.language])

const codeMap = reactive<Record<CodingLanguage, string>>({
  python: props.starterCode.python,
  js: props.starterCode.js,
  ts: props.starterCode.ts,
})

const currentCode = computed(() => codeMap[props.language])
const isRunning = ref(false)

function onInput(e: Event) {
  codeMap[props.language] = (e.target as HTMLTextAreaElement).value
}

function onTab(e: KeyboardEvent) {
  const ta = e.target as HTMLTextAreaElement
  const start = ta.selectionStart
  const end = ta.selectionEnd
  codeMap[props.language] = ta.value.slice(0, start) + '  ' + ta.value.slice(end)
  nextTick(() => { ta.selectionStart = ta.selectionEnd = start + 2 })
}

function onReset() {
  codeMap[props.language] = props.starterCode[props.language]
}

async function onRun() {
  isRunning.value = true
  try {
    emit('run', currentCode.value)
  } finally {
    isRunning.value = false
  }
}
</script>

<style scoped>
.code-editor { display: flex; flex-direction: column; flex: 1; min-height: 0; }

/* Language tabs */
.editor-tabs {
  display: flex; align-items: stretch;
  background: var(--color-bg-surface);
  border-bottom: 1px solid var(--color-border);
  flex-shrink: 0;
}
.editor-tab {
  padding: 12px 20px; font-size: var(--text-sm); font-weight: var(--weight-medium);
  color: var(--color-text-muted); background: transparent; border: none;
  border-bottom: 2px solid transparent; margin-bottom: -1px;
  cursor: pointer; transition: color .12s, border-color .12s;
}
.editor-tab:hover { color: var(--color-text); }
.editor-tab--active { color: var(--color-text); border-bottom-color: var(--color-accent); }
.editor-tabs-spacer { flex: 1; }
.editor-tab-meta {
  font-size: 12px; color: var(--color-text-muted);
  display: flex; align-items: center; padding: 0 var(--space-4);
}

/* Code textarea */
.editor-area {
  flex: 1; min-height: 320px;
  padding: var(--space-4);
  background: #1C1B17; color: #E6E3DA;
  font-family: var(--font-mono); font-size: 13px; line-height: 1.7;
  border: none; outline: none; resize: none; tab-size: 2;
}

/* Run bar */
.run-bar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px var(--space-4);
  background: var(--color-bg-surface);
  border-top: 1px solid var(--color-border);
  flex-shrink: 0;
}
.run-bar-info { font-size: 12px; color: var(--color-text-muted); }
.run-bar-actions { display: flex; gap: var(--space-2); }
</style>
