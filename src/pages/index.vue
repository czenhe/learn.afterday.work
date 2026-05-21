<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <div class="ds-eyebrow" style="margin-bottom: 16px;">information processing · coding practice</div>
        <h1 class="ds-h1 hero-title">勉強に集中できる、<br />落ち着いた学習スペース。</h1>
        <p class="hero-sub">
          情報処理技術者試験 6種類と JavaScript / TypeScript / Python のコーディング問題を、教科書のような静けさで。
        </p>
        <div class="hero-ctas">
          <NuxtLink to="/exam" class="ds-btn ds-btn--primary ds-btn--lg">試験を始める</NuxtLink>
          <NuxtLink to="/coding" class="ds-btn ds-btn--secondary ds-btn--lg">コーディングを始める</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Exams -->
    <section class="section section--surface">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="ds-eyebrow" style="margin-bottom: 8px;">section · 01</div>
            <h2 class="ds-h2">対応試験一覧</h2>
          </div>
          <NuxtLink to="/exam" class="ds-mono section-more">すべて見る →</NuxtLink>
        </div>
        <div class="exam-grid">
          <NuxtLink
            v-for="exam in exams"
            :key="exam.id"
            :to="`/exam/${exam.id}`"
            class="ds-card ds-card--hover exam-card"
          >
            <div class="exam-card-header">
              <span class="ds-badge ds-badge--accent">{{ exam.code }}</span>
              <span class="exam-card-name">{{ exam.name }}</span>
            </div>
            <p class="exam-card-desc">{{ exam.desc }}</p>
            <div class="exam-card-progress-label">
              <span class="ds-muted">進捗</span>
              <span class="ds-mono">{{ getProgress([]) }} %</span>
            </div>
            <div class="ds-progress">
              <div class="ds-progress__fill" style="width: 0%" />
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Coding -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="ds-eyebrow" style="margin-bottom: 8px;">section · 02</div>
            <h2 class="ds-h2">コーディングテスト</h2>
          </div>
          <NuxtLink to="/coding" class="ds-mono section-more">すべて見る →</NuxtLink>
        </div>
        <div class="coding-grid">
          <NuxtLink
            v-for="lang in languages"
            :key="lang.id"
            :to="`/coding?lang=${lang.id}`"
            class="ds-card ds-card--hover coding-card"
          >
            <div class="ds-mono coding-card-lang">{{ lang.label }}</div>
            <p class="coding-card-desc">{{ lang.desc }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Progress notice -->
    <div v-if="expiredAt !== null" class="progress-notice">
      <div class="container">
        <div class="ds-alert ds-alert--info">
          <div class="ds-alert__icon">i</div>
          <div class="ds-alert__body">
            <span class="ds-alert__title">学習データを保存中</span>
            残り {{ daysRemaining }} 日（サイト訪問のたびに延長されます）
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { expiredAt, daysRemaining, refreshExpiry, getProgress } = useExamProgress()
onMounted(() => refreshExpiry())

const exams = [
  { id: 'kihon',     code: 'FE', name: '基本情報技術者試験',         desc: 'IT エンジニアの登竜門。アルゴリズム・データベース・ネットワークの基礎を網羅する。' },
  { id: 'ouyou',     code: 'AP', name: '応用情報技術者試験',         desc: '設計・開発・運用の応用力を問う。FE合格後のステップアップに最適。' },
  { id: 'sc',        code: 'SC', name: '情報処理安全確保支援士',      desc: 'セキュリティ専門家への登竜門。暗号・脆弱性・運用に強くなる。' },
  { id: 'architect', code: 'SA', name: 'システムアーキテクト',        desc: 'システム全体の設計・アーキテクチャを体系的に学ぶ。' },
  { id: 'pm',        code: 'PM', name: 'プロジェクトマネージャ',      desc: 'PMBOK・スケジュール・予算管理・リスク管理を体系的に学ぶ。' },
  { id: 'sm',        code: 'SM', name: 'システムマネージャ',          desc: '情報システムの企画・調達・運用管理を体系的に学ぶ。' },
]

const languages = [
  { id: 'js',     label: 'JavaScript', desc: '配列・オブジェクト・非同期' },
  { id: 'ts',     label: 'TypeScript', desc: '型推論・ジェネリクス' },
  { id: 'python', label: 'Python',     desc: '文字列処理・データ構造' },
]
</script>

<style scoped>
.container { max-width: 1152px; margin: 0 auto; padding: 0 var(--space-5); }
@media (min-width: 1024px) { .container { padding: 0 var(--space-8); } }

/* Hero */
.hero { padding: var(--space-7) 0 var(--space-6); text-align: center; }
@media (min-width: 768px) { .hero { padding: 64px 0 56px; } }
.hero-title { font-size: 26px; margin-bottom: var(--space-4); }
@media (min-width: 768px) { .hero-title { font-size: 44px; } }
.hero-sub {
  color: var(--color-text-muted); font-size: var(--text-sm); line-height: var(--leading-loose);
  max-width: 560px; margin: 0 auto var(--space-6);
}
@media (min-width: 768px) { .hero-sub { font-size: var(--text-base); } }
.hero-ctas { display: flex; flex-direction: column; gap: var(--space-3); }
@media (min-width: 768px) { .hero-ctas { flex-direction: row; justify-content: center; } }

/* Section */
.section { padding: var(--space-6) 0; }
@media (min-width: 768px) { .section { padding: var(--space-7) 0; } }
.section--surface { background: var(--color-bg-surface); border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border); }
.section-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: var(--space-5); }
.section-more { font-size: var(--text-sm); color: var(--color-accent); }

/* Exam grid */
.exam-grid { display: grid; grid-template-columns: 1fr; gap: var(--space-4); }
@media (min-width: 768px) { .exam-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .exam-grid { grid-template-columns: repeat(3, 1fr); } }
.exam-card { padding: var(--space-5); text-decoration: none; color: var(--color-text); }
.exam-card-header { display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-3); }
.exam-card-name { font-size: var(--text-sm); font-weight: var(--weight-bold); }
.exam-card-desc { color: var(--color-text-muted); font-size: var(--text-sm); line-height: var(--leading-normal); margin-bottom: var(--space-4); min-height: 40px; }
.exam-card-progress-label { display: flex; justify-content: space-between; font-size: var(--text-xs); margin-bottom: var(--space-2); }

/* Coding grid */
.coding-grid { display: grid; grid-template-columns: 1fr; gap: var(--space-4); }
@media (min-width: 768px) { .coding-grid { grid-template-columns: repeat(3, 1fr); } }
.coding-card { padding: var(--space-6); text-decoration: none; color: var(--color-text); display: flex; flex-direction: column; gap: var(--space-3); }
.coding-card-lang { font-size: 22px; font-weight: var(--weight-bold); }
.coding-card-desc { color: var(--color-text-muted); font-size: var(--text-sm); }

/* Progress notice */
.progress-notice { padding: var(--space-5) 0; }
</style>
