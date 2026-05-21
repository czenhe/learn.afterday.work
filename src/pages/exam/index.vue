<template>
  <div class="container">
    <div class="page-header">
      <div class="ds-eyebrow" style="margin-bottom: 8px;">試験 / exam</div>
      <h1 class="ds-h1" style="margin-bottom: 8px;">情報処理技術者試験</h1>
      <p class="page-desc">6種の試験から1つを選択してください。各試験ごとに年度・分野別の問題リストへ進めます。</p>
    </div>

    <div class="exam-grid">
      <NuxtLink
        v-for="exam in exams"
        :key="exam.id"
        :to="`/exam/${exam.id}`"
        class="ds-card ds-card--hover exam-card"
      >
        <div class="exam-card-top">
          <div class="exam-card-title-row">
            <span class="ds-badge ds-badge--accent" style="height: 26px; font-size: 12px; padding: 0 10px;">{{ exam.code }}</span>
            <span class="ds-h4">{{ exam.name }}</span>
          </div>
          <span class="ds-badge">未着手</span>
        </div>
        <p class="exam-card-desc">{{ exam.desc }}</p>
        <div class="exam-card-progress-row">
          <span class="ds-muted">進捗</span>
          <span class="ds-mono">0 / {{ exam.total }} 問</span>
        </div>
        <div class="ds-progress" style="margin-bottom: 20px;">
          <div class="ds-progress__fill" style="width: 0%" />
        </div>
        <div class="exam-card-footer">
          <span class="ds-mono exam-card-years">2020–2024 · 5年分</span>
          <span class="ds-btn ds-btn--primary ds-btn--sm">問題一覧へ →</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const exams = [
  { id: 'kihon',     code: 'FE', name: '基本情報技術者試験',         desc: 'IT エンジニアの登竜門。アルゴリズム・データベース・ネットワークの基礎を網羅する。', total: 80 },
  { id: 'ouyou',     code: 'AP', name: '応用情報技術者試験',         desc: '設計・開発・運用の応用力を問う。FE合格後のステップアップに最適。',                total: 80 },
  { id: 'sc',        code: 'SC', name: '情報処理安全確保支援士',      desc: 'セキュリティ専門家への登竜門。暗号・脆弱性・運用に強くなる。',                       total: 50 },
  { id: 'architect', code: 'SA', name: 'システムアーキテクト',        desc: 'システム全体の設計・アーキテクチャ決定を体系的に学ぶ。',                             total: 60 },
  { id: 'pm',        code: 'PM', name: 'プロジェクトマネージャ',      desc: 'PMBOK・スケジュール・予算管理・リスク管理を体系的に学ぶ。',                          total: 50 },
  { id: 'sm',        code: 'SM', name: 'システムマネージャ',          desc: '情報システムの企画・調達・運用管理を体系的に学ぶ。',                                   total: 50 },
]
</script>

<style scoped>
.container { max-width: 1152px; margin: 0 auto; padding: var(--space-6) var(--space-5); }
@media (min-width: 1024px) { .container { padding: var(--space-7) var(--space-8); } }
.page-header { margin-bottom: var(--space-6); }
.page-desc { color: var(--color-text-muted); max-width: 720px; margin-top: var(--space-2); }
.exam-grid { display: grid; grid-template-columns: 1fr; gap: var(--space-4); }
@media (min-width: 768px) { .exam-grid { grid-template-columns: repeat(2, 1fr); } }
.exam-card { padding: 28px; text-decoration: none; color: var(--color-text); display: flex; flex-direction: column; }
.exam-card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 14px; }
.exam-card-title-row { display: flex; align-items: center; gap: var(--space-3); }
.exam-card-desc { color: var(--color-text-muted); font-size: var(--text-sm); line-height: var(--leading-normal); margin-bottom: var(--space-4); flex: 1; }
.exam-card-progress-row { display: flex; justify-content: space-between; font-size: var(--text-sm); margin-bottom: var(--space-2); }
.exam-card-footer { display: flex; justify-content: space-between; align-items: center; }
.exam-card-years { font-size: var(--text-xs); color: var(--color-text-muted); }
</style>
