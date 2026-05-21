<template>
  <div class="page">
    <div class="page-header">
      <div class="ds-eyebrow" style="margin-bottom: 8px;">コーディング / coding</div>
      <h1 class="ds-h2" style="margin-bottom: 8px;">コーディングテスト</h1>
      <p class="page-desc">JS / TS / Python でアルゴリズム問題をブラウザ上で解く</p>
    </div>

    <div class="filter-bar">
      <div class="ds-tabs" style="border-bottom: none;">
        <button
          v-for="cat in categories"
          :key="cat"
          class="ds-tabs__item"
          :class="{ 'ds-tabs__item--active': selectedCategory === cat }"
          @click="selectedCategory = cat"
        >{{ cat }}</button>
      </div>
    </div>

    <div v-if="pending" class="list-loading">
      <div v-for="i in 5" :key="i" class="ds-card ds-skel-row">
        <div class="ds-skel" style="width: 40px; height: 12px;" />
        <div style="flex: 1;">
          <div class="ds-skel" style="width: 70%; height: 14px; margin-bottom: 6px;" />
          <div class="ds-skel" style="width: 30%; height: 10px;" />
        </div>
        <div class="ds-skel" style="width: 60px; height: 22px; border-radius: 999px;" />
      </div>
    </div>

    <div v-else-if="filteredProblems.length > 0" class="problem-list">
      <NuxtLink
        v-for="p in filteredProblems"
        :key="p.id"
        :to="`/coding/${p.id}`"
        class="ds-card ds-card--hover problem-row"
      >
        <div class="p-body">
          <div class="p-title">{{ p.title }}</div>
          <div class="p-meta">
            <span class="ds-badge" style="height: 18px; font-size: 10px;">{{ p.category }}</span>
          </div>
        </div>
        <span
          class="ds-badge ds-badge--difficulty"
          :class="`ds-badge--${p.difficulty === 'easy' ? 'success' : p.difficulty === 'medium' ? 'warning' : 'error'}`"
        >{{ p.difficulty }}</span>
      </NuxtLink>
    </div>

    <div v-else class="empty">まだ問題がありません</div>
  </div>
</template>

<script setup lang="ts">
import type { CodingProblem } from '~/types'

const { data: problems, pending } = await useAsyncData<CodingProblem[]>(
  'coding-problems',
  async () => {
    try {
      return await $fetch('/data/coding/index.json')
    } catch {
      return []
    }
  },
  { lazy: true, default: () => [] }
)

const categories = computed(() => ['すべて', ...[...new Set((problems.value ?? []).map(p => p.category))]])
const selectedCategory = ref('すべて')
const filteredProblems = computed(() =>
  selectedCategory.value === 'すべて'
    ? (problems.value ?? [])
    : (problems.value ?? []).filter(p => p.category === selectedCategory.value)
)
</script>

<style scoped>
.page { max-width: 900px; margin: 0 auto; padding: var(--space-6) var(--space-5); }
@media (min-width: 1024px) { .page { padding: var(--space-7) var(--space-8); } }

.page-header { margin-bottom: var(--space-5); }
.page-desc { color: var(--color-text-muted); font-size: var(--text-sm); margin-top: var(--space-2); }

.filter-bar { margin-bottom: var(--space-5); overflow-x: auto; }

.problem-list { display: flex; flex-direction: column; gap: var(--space-2); }
.problem-row {
  padding: var(--space-4); display: flex; align-items: center; gap: var(--space-4);
  text-decoration: none; color: var(--color-text);
}
.p-body { flex: 1; min-width: 0; }
.p-title { font-size: var(--text-sm); font-weight: var(--weight-medium); margin-bottom: 4px; }
.p-meta { display: flex; gap: var(--space-2); flex-wrap: wrap; margin-top: 4px; }

.list-loading { display: flex; flex-direction: column; gap: var(--space-2); }
.ds-skel-row { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-4); }

.empty { padding: var(--space-7); text-align: center; color: var(--color-text-muted); }
</style>
