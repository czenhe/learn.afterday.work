// PC wireframes (1280px wide)
// Each artboard is a full page mock at 1:1 scale, rendered inside .ds-scope.

const Header = ({ active }) => (
  <header className="ds-header">
    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
      <div className="ds-header__logo">learn<span>.</span>afterday</div>
      <nav className="ds-header__nav">
        <a className={active === 'exam' ? 'is-active' : ''}>試験</a>
        <a className={active === 'coding' ? 'is-active' : ''}>コーディング</a>
        <a className={active === 'guide' ? 'is-active' : ''}>ガイド</a>
      </nav>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <input className="ds-input" placeholder="問題を検索…" style={{ width: 240, height: 36, fontSize: 13 }} />
      <button className="ds-btn ds-btn--secondary ds-btn--sm">ログイン</button>
    </div>
  </header>
);

const Footer = () => (
  <div className="ds-footer">
    <div>© 2026 learn.afterday.work</div>
    <div style={{ display: 'flex', gap: 24 }}>
      <a className="ds-muted">利用規約</a>
      <a className="ds-muted">プライバシー</a>
      <a className="ds-muted">お問い合わせ</a>
    </div>
  </div>
);

// ─── Page 1: Top ──────────────────────────────────────────────────────
const PCTop = () => (
  <div className="ds-scope" data-screen-label="01 Top" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <Header active="top" />

    {/* Hero */}
    <section style={{ padding: '64px 64px 56px', textAlign: 'center', background: 'var(--color-bg)' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 16 }}>information processing · coding practice</div>
      <h1 className="ds-h1" style={{ fontSize: 44, marginBottom: 16 }}>勉強に集中できる、<br />落ち着いた学習スペース。</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 16, maxWidth: 560, margin: '0 auto 32px' }}>
        情報処理技術者試験 6種類と JavaScript / TypeScript / Python のコーディング問題を、教科書のような静けさで。
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button className="ds-btn ds-btn--primary ds-btn--lg">試験を始める</button>
        <button className="ds-btn ds-btn--secondary ds-btn--lg">コーディングを始める</button>
      </div>
    </section>

    {/* Exams */}
    <section style={{ padding: '48px 64px', background: 'var(--color-bg-surface)', borderTop: '1px solid var(--color-border)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div className="ds-eyebrow" style={{ marginBottom: 8 }}>section · 01</div>
          <h2 className="ds-h2">対応試験一覧</h2>
        </div>
        <a className="ds-mono" style={{ fontSize: 13 }}>すべて見る →</a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {[
          ['FE', '基本情報技術者試験',     'IT エンジニアの登竜門。',           35, '28 / 80'],
          ['AP', '応用情報技術者試験',     '設計・運用の応用力を問う。',         0,  '0 / 80'],
          ['SC', '情報処理安全確保支援士',  'セキュリティ専門家への登竜門。',     12, '6 / 50'],
          ['DB', 'データベーススペシャリスト','SQL・正規化・設計を網羅。',         0,  '0 / 60'],
          ['NW', 'ネットワークスペシャリスト','プロトコル・設計を深く問う。',       0,  '0 / 60'],
          ['PM', 'プロジェクトマネージャ',  'PMBOK・スケジュール・予算管理。',    0,  '0 / 50'],
        ].map(([code, name, desc, prog, x]) => (
          <div key={code} className="ds-card ds-card--hover" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="ds-badge ds-badge--accent" style={{ height: 22 }}>{code}</span>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{name}</div>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: 14, minHeight: 22 }}>{desc}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
              <span style={{ color: 'var(--color-text-muted)' }}>進捗</span>
              <span className="ds-mono">{x}</span>
            </div>
            <div className="ds-progress"><div className="ds-progress__fill" style={{ width: `${prog}%` }} /></div>
          </div>
        ))}
      </div>
    </section>

    {/* Coding */}
    <section style={{ padding: '48px 64px', background: 'var(--color-bg)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div className="ds-eyebrow" style={{ marginBottom: 8 }}>section · 02</div>
          <h2 className="ds-h2">コーディングテスト</h2>
        </div>
        <a className="ds-mono" style={{ fontSize: 13 }}>すべて見る →</a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {[
          ['JavaScript', '配列・オブジェクト・非同期', 42],
          ['TypeScript', '型推論・ジェネリクス',       28],
          ['Python',     '文字列処理・データ構造',     56],
        ].map(([lang, desc, n]) => (
          <div key={lang} className="ds-card ds-card--hover" style={{ padding: 24 }}>
            <div className="ds-mono" style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>{lang}</div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: 16 }}>{desc}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="ds-mono" style={{ fontSize: 13 }}>{n} 問</span>
              <span className="ds-mono" style={{ fontSize: 13, color: 'var(--color-accent)' }}>→ 始める</span>
            </div>
          </div>
        ))}
      </div>
    </section>

    <Footer />
  </div>
);

// ─── Page 2: Exam list ────────────────────────────────────────────────
const PCExamList = () => (
  <div className="ds-scope" data-screen-label="02 Exam list" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <Header active="exam" />

    <section style={{ padding: '48px 64px 24px' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 8 }}>試験 / exam</div>
      <h1 className="ds-h1" style={{ marginBottom: 8 }}>情報処理技術者試験</h1>
      <p style={{ color: 'var(--color-text-muted)', maxWidth: 720 }}>
        6種の試験から1つを選択してください。各試験ごとに年度・分野別の問題リストへ進めます。
      </p>
    </section>

    <section style={{ padding: '0 64px 56px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {[
          ['FE', '基本情報技術者試験',         'IT エンジニアの登竜門。アルゴリズム・データベース・ネットワークの基礎を網羅する。', 35, 28, 80, true],
          ['AP', '応用情報技術者試験',         '設計・開発・運用の応用力を問う。FE合格後のステップアップに最適。',                0,  0,  80, false],
          ['SC', '情報処理安全確保支援士',      'セキュリティ専門家への登竜門。暗号・脆弱性・運用に強くなる。',                       12, 6,  50, false],
          ['DB', 'データベーススペシャリスト',  'SQL・正規化・トランザクション・設計を深く問う。',                                   0,  0,  60, false],
          ['NW', 'ネットワークスペシャリスト',  'プロトコル・ルーティング・設計を深く問う。',                                         0,  0,  60, false],
          ['PM', 'プロジェクトマネージャ',      'PMBOK・スケジュール・予算管理・リスク管理を体系的に学ぶ。',                          0,  0,  50, false],
        ].map(([code, name, desc, prog, done, total, has]) => (
          <div key={code} className="ds-card ds-card--hover" style={{ padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="ds-badge ds-badge--accent" style={{ height: 26, fontSize: 12, padding: '0 10px' }}>{code}</span>
                <div>
                  <div className="ds-h4" style={{ fontSize: 18 }}>{name}</div>
                </div>
              </div>
              {has ? <span className="ds-badge ds-badge--success">学習中</span> : <span className="ds-badge">未着手</span>}
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 14, marginBottom: 18, lineHeight: 1.7 }}>{desc}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span style={{ color: 'var(--color-text-muted)' }}>進捗</span>
              <span className="ds-mono">{done} / {total} 問</span>
            </div>
            <div className="ds-progress" style={{ marginBottom: 20 }}><div className="ds-progress__fill" style={{ width: `${prog}%` }} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>2020–2024 · 5年分</span>
              <button className="ds-btn ds-btn--primary ds-btn--sm">問題一覧へ →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// ─── Page 3: Question list (per exam) ─────────────────────────────────
const PCQuestionList = () => (
  <div className="ds-scope" data-screen-label="03 Question list" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <Header active="exam" />

    {/* breadcrumb + title */}
    <section style={{ padding: '32px 64px 16px' }}>
      <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 8 }}>
        試験 / <span style={{ color: 'var(--color-text)' }}>基本情報技術者試験</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <span className="ds-badge ds-badge--accent" style={{ height: 26, fontSize: 12 }}>FE</span>
        <h1 className="ds-h2">基本情報技術者試験</h1>
      </div>
    </section>

    {/* layout */}
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24, padding: '0 64px 64px' }}>
      {/* sidebar */}
      <aside style={{ border: '1px solid var(--color-border)', borderRadius: 12, background: 'var(--color-bg-surface)', padding: 20, height: 'fit-content' }}>
        <div className="ds-eyebrow" style={{ marginBottom: 10 }}>年度</div>
        {['2024 春期','2024 秋期','2023 春期','2023 秋期','2022 春期'].map((y, i) => (
          <div key={y} style={{
            padding: '8px 10px', borderRadius: 6, fontSize: 13,
            background: i === 0 ? 'var(--color-accent-light)' : 'transparent',
            color: i === 0 ? 'var(--color-accent)' : 'var(--color-text)',
            fontWeight: i === 0 ? 700 : 400, marginBottom: 2, cursor: 'pointer',
          }}>{y}</div>
        ))}
        <div className="ds-eyebrow" style={{ marginTop: 20, marginBottom: 10 }}>分野</div>
        {[
          ['ネットワーク', 12, 4],
          ['データベース', 10, 2],
          ['セキュリティ', 8,  3],
          ['アルゴリズム', 14, 6],
          ['ソフトウェア', 8,  2],
        ].map(([name, total, done]) => (
          <div key={name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 10px', cursor: 'pointer' }}>
            <span>{name}</span>
            <span className="ds-mono ds-muted">{done}/{total}</span>
          </div>
        ))}
        <div style={{ borderTop: '1px solid var(--color-border)', marginTop: 16, paddingTop: 16 }}>
          <div className="ds-eyebrow" style={{ marginBottom: 8 }}>進捗</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
            <span style={{ color: 'var(--color-text-muted)' }}>2024 春期</span>
            <span className="ds-mono">17 / 80</span>
          </div>
          <div className="ds-progress"><div className="ds-progress__fill" style={{ width: '21%' }} /></div>
        </div>
      </aside>

      {/* main */}
      <main>
        {/* filter bar */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center' }}>
          <select className="ds-input" style={{ width: 160 }}><option>2024 春期</option></select>
          <select className="ds-input" style={{ width: 160 }}><option>すべての分野</option></select>
          <select className="ds-input" style={{ width: 140 }}><option>すべての難易度</option></select>
          <div style={{ flex: 1 }} />
          <div className="ds-tabs" style={{ borderBottom: 'none' }}>
            <div className="ds-tabs__item ds-tabs__item--active">すべて</div>
            <div className="ds-tabs__item">未着手</div>
            <div className="ds-tabs__item">復習</div>
          </div>
        </div>

        {/* question list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { n: '01', t: 'TCP/IPモデルにおいて信頼性のあるストリーム通信を提供するプロトコルはどれか', cat: 'ネットワーク', d: 'medium', state: '正解' },
            { n: '02', t: '共通鍵暗号方式の特徴として適切なものはどれか',                                   cat: 'セキュリティ', d: 'easy',   state: '正解' },
            { n: '03', t: 'リレーショナルデータベースの正規化に関する次の記述のうち、第3正規形の条件は',     cat: 'データベース', d: 'medium', state: '不正解' },
            { n: '04', t: 'マージソートの計算量はどれか',                                                  cat: 'アルゴリズム', d: 'easy',   state: '未着手' },
            { n: '05', t: 'OSI参照モデルにおける第3層 (ネットワーク層) の役割として適切なものはどれか',    cat: 'ネットワーク', d: 'medium', state: '未着手' },
            { n: '06', t: 'プロセスとスレッドの違いに関する記述として正しいものはどれか',                  cat: 'ソフトウェア', d: 'hard',   state: '未着手' },
            { n: '07', t: 'SQLにおけるJOIN句のうち、左外部結合を表すのはどれか',                          cat: 'データベース', d: 'easy',   state: '未着手' },
          ].map(q => (
            <div key={q.n} className="ds-card ds-card--hover" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div className="ds-mono" style={{ width: 40, color: 'var(--color-text-muted)', fontSize: 13 }}>Q{q.n}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{q.t}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{q.cat}</div>
              </div>
              <span className={`ds-badge ds-badge--difficulty ${q.d === 'easy' ? 'ds-badge--success' : q.d === 'medium' ? 'ds-badge--warning' : 'ds-badge--error'}`}>{q.d}</span>
              <span className={`ds-badge ${q.state === '正解' ? 'ds-badge--success' : q.state === '不正解' ? 'ds-badge--error' : ''}`} style={{ minWidth: 64, justifyContent: 'center' }}>{q.state}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 24 }}>
          {[1,2,3,4,5,6,'…',10].map((p, i) => (
            <div key={i} style={{
              minWidth: 32, height: 32, padding: '0 10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: 6, fontSize: 13, cursor: 'pointer',
              background: p === 1 ? 'var(--color-accent)' : 'transparent',
              color: p === 1 ? '#fff' : 'var(--color-text)',
              border: p === 1 ? 'none' : '1px solid var(--color-border)',
            }}>{p}</div>
          ))}
        </div>
      </main>
    </div>
  </div>
);

// ─── Page 4: Question detail ──────────────────────────────────────────
const PCQuestionDetail = () => (
  <div className="ds-scope" data-screen-label="04 Question detail" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <Header active="exam" />

    {/* question nav bar */}
    <div style={{
      padding: '16px 64px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg-surface)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div className="ds-mono" style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
        FE / 2024 春期 / <span style={{ color: 'var(--color-text)' }}>Q05</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="ds-btn ds-btn--ghost ds-btn--sm">← 前の問題</button>
        <div className="ds-mono" style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>05 / 80</div>
        <button className="ds-btn ds-btn--secondary ds-btn--sm">次の問題 →</button>
      </div>
    </div>

    <div style={{ padding: '48px 96px', maxWidth: 880, margin: '0 auto' }}>
      {/* question header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div className="ds-mono" style={{ fontSize: 14, color: 'var(--color-text-muted)' }}>問題 05</div>
        <span className="ds-badge ds-badge--difficulty ds-badge--warning">medium</span>
        <span className="ds-badge">ネットワーク</span>
        <span className="ds-badge">OSI参照モデル</span>
      </div>

      {/* question body */}
      <h1 className="ds-h3" style={{ marginBottom: 20, lineHeight: 1.5 }}>
        OSI参照モデルにおける第3層 (ネットワーク層) の役割として適切なものはどれか。
      </h1>
      <p style={{ fontSize: 16, lineHeight: 2.0, color: 'var(--color-text)', marginBottom: 32 }}>
        OSI参照モデルは7層からなる通信プロトコルの体系であり、各層が独立した役割を持つ。
        本問では特に第3層が担当する責務について、隣接層との関係を踏まえて理解しているかが問われる。
      </p>

      {/* choices */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
        <div className="ds-choice"><div className="ds-choice__key">A</div><div className="ds-choice__label">物理的な信号の電気的特性を規定する。</div></div>
        <div className="ds-choice"><div className="ds-choice__key">B</div><div className="ds-choice__label">隣接ノード間でフレーム単位の通信を行う。</div></div>
        <div className="ds-choice ds-choice--selected"><div className="ds-choice__key">C</div><div className="ds-choice__label">エンドツーエンドの経路選択（ルーティング）を行う。</div></div>
        <div className="ds-choice"><div className="ds-choice__key">D</div><div className="ds-choice__label">アプリケーション間のセッションを管理する。</div></div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48 }}>
        <button className="ds-btn ds-btn--ghost">解答をスキップ</button>
        <button className="ds-btn ds-btn--primary ds-btn--lg">回答する</button>
      </div>

      {/* explanation */}
      <div style={{
        border: '1px solid var(--color-success)', borderRadius: 12, padding: 28,
        background: 'var(--color-success-light)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <span className="ds-badge ds-badge--success" style={{ fontSize: 12, height: 24 }}>✓ 正解</span>
          <div style={{ fontSize: 16, fontWeight: 700 }}>正解は <span className="ds-mono">C</span>: エンドツーエンドの経路選択（ルーティング）を行う。</div>
        </div>
        <div className="ds-eyebrow" style={{ marginTop: 16, marginBottom: 8 }}>解説</div>
        <p style={{ fontSize: 15, lineHeight: 2.0, color: 'var(--color-text)' }}>
          OSI参照モデルの第3層（ネットワーク層）は、複数のネットワークを越えてパケットをエンドツーエンドで届けるために
          経路選択（ルーティング）と論理アドレス（IPアドレス）の管理を担当する。
          選択肢 A は第1層、B は第2層、D は第5層の責務にあたる。
        </p>
        <div className="ds-eyebrow" style={{ marginTop: 16, marginBottom: 8 }}>関連</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="ds-badge">OSI参照モデル</span>
          <span className="ds-badge">ルーティング</span>
          <span className="ds-badge">IPアドレス</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
          <button className="ds-btn ds-btn--ghost ds-btn--sm">この問題を復習に追加</button>
          <button className="ds-btn ds-btn--primary">次の問題へ →</button>
        </div>
      </div>
    </div>
  </div>
);

// ─── Page 5: Coding problem ───────────────────────────────────────────
const PCCoding = () => (
  <div className="ds-scope" data-screen-label="05 Coding" style={{ width: '100%', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
    <Header active="coding" />

    {/* breadcrumb / actions */}
    <div style={{
      padding: '12px 32px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg-surface)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div className="ds-mono" style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
        コーディング / アルゴリズム / <span style={{ color: 'var(--color-text)' }}>Two Sum</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="ds-btn ds-btn--ghost ds-btn--sm">問題リストへ</button>
        <button className="ds-btn ds-btn--secondary ds-btn--sm">次の問題 →</button>
      </div>
    </div>

    {/* split layout */}
    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '45% 55%', minHeight: 0 }}>
      {/* LEFT — Problem */}
      <div style={{ padding: 32, borderRight: '1px solid var(--color-border)', overflow: 'auto', background: 'var(--color-bg)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <span className="ds-badge ds-badge--difficulty ds-badge--success">easy</span>
          <span className="ds-badge">アルゴリズム</span>
          <span className="ds-badge">配列</span>
        </div>
        <h1 className="ds-h3" style={{ marginBottom: 16 }}>Two Sum — 二数の和</h1>
        <p style={{ fontSize: 15, lineHeight: 2.0, marginBottom: 24 }}>
          整数の配列 <span className="ds-mono">nums</span> と整数 <span className="ds-mono">target</span> が与えられたとき、
          配列の中から足して <span className="ds-mono">target</span> になる2つの要素の添字を返す関数を実装してください。
          解は1つだけ存在し、同じ要素を2回使うことはできません。
        </p>

        <div className="ds-eyebrow" style={{ marginBottom: 8 }}>制約</div>
        <ul style={{ fontSize: 14, lineHeight: 1.9, marginBottom: 24, paddingLeft: 18, listStyle: 'disc' }}>
          <li>2 ≤ nums.length ≤ 10⁴</li>
          <li>−10⁹ ≤ nums[i] ≤ 10⁹</li>
          <li>−10⁹ ≤ target ≤ 10⁹</li>
          <li>解は必ず1つだけ存在する。</li>
        </ul>

        <div className="ds-eyebrow" style={{ marginBottom: 8 }}>入出力例</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
          <div className="ds-card" style={{ padding: 16, background: 'var(--color-bg-surface2)' }}>
            <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 6 }}>Example 1</div>
            <div className="ds-mono" style={{ fontSize: 13, lineHeight: 1.8 }}>
              <div>Input:  nums = [2, 7, 11, 15], target = 9</div>
              <div>Output: [0, 1]</div>
              <div style={{ color: 'var(--color-text-muted)' }}>// nums[0] + nums[1] == 9</div>
            </div>
          </div>
          <div className="ds-card" style={{ padding: 16, background: 'var(--color-bg-surface2)' }}>
            <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 6 }}>Example 2</div>
            <div className="ds-mono" style={{ fontSize: 13, lineHeight: 1.8 }}>
              <div>Input:  nums = [3, 2, 4], target = 6</div>
              <div>Output: [1, 2]</div>
            </div>
          </div>
        </div>

        <button className="ds-btn ds-btn--ghost ds-btn--sm">解説を見る</button>
      </div>

      {/* RIGHT — Editor + tests */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {/* language tabs */}
        <div style={{ display: 'flex', background: 'var(--color-bg-surface)', borderBottom: '1px solid var(--color-border)' }}>
          {[['JavaScript', true], ['TypeScript', false], ['Python', false]].map(([t, a]) => (
            <div key={t} style={{
              padding: '12px 20px', fontSize: 13, fontWeight: 500,
              color: a ? 'var(--color-text)' : 'var(--color-text-muted)',
              borderBottom: a ? '2px solid var(--color-accent)' : '2px solid transparent',
              marginBottom: -1, cursor: 'pointer',
            }}>{t}</div>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px' }}>
            <select className="ds-input" style={{ height: 32, fontSize: 12, width: 100, padding: '0 8px' }}><option>vs-dark</option></select>
          </div>
        </div>

        {/* editor */}
        <div style={{ flex: 1, background: '#1C1B17', color: '#E6E3DA', fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.7, display: 'flex', minHeight: 220 }}>
          <div style={{ padding: '16px 12px', color: '#6B6960', textAlign: 'right', userSelect: 'none', borderRight: '1px solid #2A2823' }}>
            {[1,2,3,4,5,6,7,8,9].map(n => <div key={n}>{n}</div>)}
          </div>
          <div style={{ padding: 16, flex: 1 }}>
            <div><span style={{ color: '#8DA9F5' }}>function</span> <span style={{ color: '#F5C66B' }}>twoSum</span>(nums, target) {'{'}</div>
            <div>{'  '}<span style={{ color: '#8DA9F5' }}>const</span> map = <span style={{ color: '#8DA9F5' }}>new</span> Map();</div>
            <div>{'  '}<span style={{ color: '#8DA9F5' }}>for</span> (<span style={{ color: '#8DA9F5' }}>let</span> i = 0; i {'<'} nums.length; i++) {'{'}</div>
            <div>{'    '}<span style={{ color: '#8DA9F5' }}>const</span> diff = target - nums[i];</div>
            <div>{'    '}<span style={{ color: '#8DA9F5' }}>if</span> (map.has(diff)) <span style={{ color: '#8DA9F5' }}>return</span> [map.get(diff), i];</div>
            <div>{'    '}map.set(nums[i], i);</div>
            <div>{'  }'}</div>
            <div>{'}'}</div>
          </div>
        </div>

        {/* run bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', background: 'var(--color-bg-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
          <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>JavaScript · Node 20</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="ds-btn ds-btn--secondary ds-btn--sm">リセット</button>
            <button className="ds-btn ds-btn--primary">▶ 実行する</button>
          </div>
        </div>

        {/* test results */}
        <div style={{ background: 'var(--color-bg-surface)', padding: 16, maxHeight: 280, overflow: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>テスト結果</div>
            <span className="ds-badge ds-badge--success">3 / 4 passed</span>
            <div style={{ flex: 1 }} />
            <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>実行時間: 18ms</div>
          </div>
          {[
            { name: 'Case 1: nums=[2,7,11,15], target=9',  pass: true,  time: '2ms' },
            { name: 'Case 2: nums=[3,2,4], target=6',       pass: true,  time: '3ms' },
            { name: 'Case 3: nums=[3,3], target=6',         pass: true,  time: '2ms' },
            { name: 'Case 4: 大規模入力 (10,000要素)',      pass: false, time: '11ms' },
          ].map((c, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 12px', borderBottom: i < 3 ? '1px solid var(--color-border)' : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className={`ds-badge ds-badge--difficulty ${c.pass ? 'ds-badge--success' : 'ds-badge--error'}`}>{c.pass ? 'PASS ✓' : 'FAIL ✕'}</span>
                <span className="ds-mono" style={{ fontSize: 13 }}>{c.name}</span>
              </div>
              <span className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{c.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { PCTop, PCExamList, PCQuestionList, PCQuestionDetail, PCCoding });
