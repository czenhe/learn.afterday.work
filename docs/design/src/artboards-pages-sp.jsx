// SP wireframes (390px wide)

const SPHeader = () => (
  <header className="ds-header" style={{ height: 56, padding: '0 16px' }}>
    <div className="ds-header__logo" style={{ fontSize: 15 }}>learn<span>.</span>afterday</div>
    <button className="ds-btn ds-btn--ghost ds-btn--sm" style={{ padding: 8, width: 36 }} aria-label="menu">
      <span style={{ display: 'inline-block', width: 16, height: 12, position: 'relative' }}>
        <span style={{ position: 'absolute', left: 0, right: 0, height: 1.5, background: 'currentColor', top: 0 }} />
        <span style={{ position: 'absolute', left: 0, right: 0, height: 1.5, background: 'currentColor', top: 5 }} />
        <span style={{ position: 'absolute', left: 0, right: 0, height: 1.5, background: 'currentColor', top: 10 }} />
      </span>
    </button>
  </header>
);

// ─── SP 01 — Top ──────────────────────────────────────────────────────
const SPTop = () => (
  <div className="ds-scope" data-screen-label="SP 01 Top" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <SPHeader />

    {/* hero */}
    <section style={{ padding: '32px 20px 28px', textAlign: 'center' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 10, fontSize: 10 }}>情報処理 · コーディング</div>
      <h1 className="ds-h2" style={{ fontSize: 26, marginBottom: 12, lineHeight: 1.4 }}>勉強に集中できる、<br />静かな学習スペース。</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 14, marginBottom: 20, lineHeight: 1.8 }}>
        IT 試験 6種と コーディング 3言語を、教科書のような静けさで。
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="ds-btn ds-btn--primary ds-btn--lg" style={{ width: '100%' }}>試験を始める</button>
        <button className="ds-btn ds-btn--secondary ds-btn--lg" style={{ width: '100%' }}>コーディングを始める</button>
      </div>
    </section>

    {/* exams */}
    <section style={{ padding: '24px 20px', borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-surface)' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 6 }}>section · 01</div>
      <h2 className="ds-h3" style={{ marginBottom: 16 }}>対応試験一覧</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          ['FE', '基本情報技術者試験', 35, '28 / 80'],
          ['AP', '応用情報技術者試験', 0,  '0 / 80'],
          ['SC', '情報処理安全確保支援士', 12, '6 / 50'],
          ['DB', 'データベーススペシャリスト', 0, '0 / 60'],
        ].map(([c, n, p, x]) => (
          <div key={c} className="ds-card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="ds-badge ds-badge--accent" style={{ height: 24, fontSize: 11, padding: '0 8px' }}>{c}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{n}</div>
              <div className="ds-progress"><div className="ds-progress__fill" style={{ width: `${p}%` }} /></div>
            </div>
            <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{x}</div>
          </div>
        ))}
        <a className="ds-mono" style={{ fontSize: 12, textAlign: 'center', padding: '12px 0' }}>すべて見る (6) →</a>
      </div>
    </section>

    {/* coding */}
    <section style={{ padding: '24px 20px', borderTop: '1px solid var(--color-border)' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 6 }}>section · 02</div>
      <h2 className="ds-h3" style={{ marginBottom: 16 }}>コーディングテスト</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[['JavaScript', 42], ['TypeScript', 28], ['Python', 56]].map(([l, n]) => (
          <div key={l} className="ds-card" style={{ padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="ds-mono" style={{ fontWeight: 700, fontSize: 16 }}>{l}</div>
            <div className="ds-mono" style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{n} 問</div>
          </div>
        ))}
      </div>
    </section>

    {/* footer */}
    <div style={{ padding: 24, fontSize: 11, color: 'var(--color-text-muted)', textAlign: 'center', borderTop: '1px solid var(--color-border)' }}>
      © 2026 learn.afterday.work
    </div>
  </div>
);

// ─── SP 02 — Exam list ────────────────────────────────────────────────
const SPExamList = () => (
  <div className="ds-scope" data-screen-label="SP 02 Exam list" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <SPHeader />
    <section style={{ padding: '24px 20px 12px' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 6 }}>試験 / exam</div>
      <h1 className="ds-h2" style={{ marginBottom: 8, fontSize: 24 }}>情報処理技術者試験</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 13, lineHeight: 1.8 }}>
        6種から1つを選択。年度・分野別に問題を解けます。
      </p>
    </section>
    <section style={{ padding: '8px 20px 32px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          ['FE', '基本情報技術者試験',         35, 28, 80, true],
          ['AP', '応用情報技術者試験',         0,  0,  80, false],
          ['SC', '情報処理安全確保支援士',      12, 6,  50, false],
          ['DB', 'データベーススペシャリスト',  0,  0,  60, false],
          ['NW', 'ネットワークスペシャリスト',  0,  0,  60, false],
          ['PM', 'プロジェクトマネージャ',      0,  0,  50, false],
        ].map(([c, n, p, d, t, has]) => (
          <div key={c} className="ds-card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="ds-badge ds-badge--accent" style={{ height: 24, fontSize: 11 }}>{c}</span>
              <div style={{ fontSize: 15, fontWeight: 700, flex: 1 }}>{n}</div>
              {has ? <span className="ds-badge ds-badge--success">学習中</span> : <span className="ds-badge">未着手</span>}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
              <span style={{ color: 'var(--color-text-muted)' }}>進捗</span>
              <span className="ds-mono">{d} / {t} 問</span>
            </div>
            <div className="ds-progress"><div className="ds-progress__fill" style={{ width: `${p}%` }} /></div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// ─── SP 03 — Question list ────────────────────────────────────────────
const SPQuestionList = () => (
  <div className="ds-scope" data-screen-label="SP 03 Question list" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <SPHeader />

    <section style={{ padding: '20px 20px 12px' }}>
      <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 6 }}>
        試験 / <span style={{ color: 'var(--color-text)' }}>基本情報</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <span className="ds-badge ds-badge--accent" style={{ height: 24, fontSize: 11 }}>FE</span>
        <h1 className="ds-h3" style={{ fontSize: 18 }}>基本情報技術者試験</h1>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
        <span style={{ color: 'var(--color-text-muted)' }}>2024 春期</span>
        <span className="ds-mono">17 / 80</span>
      </div>
      <div className="ds-progress"><div className="ds-progress__fill" style={{ width: '21%' }} /></div>
    </section>

    {/* sticky filters */}
    <div style={{
      position: 'sticky', top: 0, padding: '12px 20px',
      background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)',
      display: 'flex', gap: 8, overflowX: 'auto',
    }}>
      <select className="ds-input" style={{ height: 36, fontSize: 12, padding: '0 8px', minWidth: 120 }}><option>2024 春期</option></select>
      <select className="ds-input" style={{ height: 36, fontSize: 12, padding: '0 8px', minWidth: 110 }}><option>全分野</option></select>
      <select className="ds-input" style={{ height: 36, fontSize: 12, padding: '0 8px', minWidth: 100 }}><option>全難易度</option></select>
    </div>

    {/* tabs */}
    <div style={{ padding: '0 20px' }}>
      <div className="ds-tabs">
        <div className="ds-tabs__item ds-tabs__item--active">すべて</div>
        <div className="ds-tabs__item">未着手</div>
        <div className="ds-tabs__item">復習</div>
      </div>
    </div>

    {/* list */}
    <section style={{ padding: '16px 20px 32px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { n: '01', t: 'TCP/IPで信頼性のあるストリーム通信を提供するプロトコルは', d: 'medium', state: '正解' },
          { n: '02', t: '共通鍵暗号方式の特徴として適切なものは',                       d: 'easy',   state: '正解' },
          { n: '03', t: 'リレーショナルDBの正規化に関する記述のうち',                  d: 'medium', state: '不正解' },
          { n: '04', t: 'マージソートの計算量はどれか',                                 d: 'easy',   state: '未着手' },
          { n: '05', t: 'OSI参照モデルの第3層の役割として適切なものは',                d: 'medium', state: '未着手' },
        ].map(q => (
          <div key={q.n} className="ds-card" style={{ padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Q{q.n}</div>
              <span className={`ds-badge ds-badge--difficulty ${q.d === 'easy' ? 'ds-badge--success' : q.d === 'medium' ? 'ds-badge--warning' : 'ds-badge--error'}`}>{q.d}</span>
              <div style={{ flex: 1 }} />
              <span className={`ds-badge ${q.state === '正解' ? 'ds-badge--success' : q.state === '不正解' ? 'ds-badge--error' : ''}`}>{q.state}</span>
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.6 }}>{q.t}</div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// ─── SP 04 — Question detail ──────────────────────────────────────────
const SPQuestionDetail = () => (
  <div className="ds-scope" data-screen-label="SP 04 Question detail" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <SPHeader />

    {/* nav */}
    <div style={{
      padding: '10px 16px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg-surface)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12,
    }}>
      <button className="ds-btn ds-btn--ghost ds-btn--sm" style={{ padding: '0 6px' }}>← 前</button>
      <div className="ds-mono" style={{ color: 'var(--color-text-muted)' }}>05 / 80</div>
      <button className="ds-btn ds-btn--ghost ds-btn--sm" style={{ padding: '0 6px' }}>次 →</button>
    </div>

    <div style={{ padding: '20px 20px 32px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        <span className="ds-badge ds-badge--difficulty ds-badge--warning">medium</span>
        <span className="ds-badge">ネットワーク</span>
        <span className="ds-badge">OSI</span>
      </div>

      <h1 className="ds-h3" style={{ fontSize: 18, marginBottom: 14, lineHeight: 1.5 }}>
        OSI参照モデルにおける第3層（ネットワーク層）の役割として適切なものはどれか。
      </h1>
      <p style={{ fontSize: 14, lineHeight: 2.0, marginBottom: 20 }}>
        OSI参照モデルは7層からなる通信プロトコルの体系であり、各層が独立した役割を持つ。
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {[
          ['A', '物理的な信号の電気的特性を規定する。', false],
          ['B', '隣接ノード間でフレーム単位の通信を行う。', false],
          ['C', 'エンドツーエンドの経路選択を行う。', true],
          ['D', 'アプリケーション間のセッションを管理する。', false],
        ].map(([k, l, s]) => (
          <div key={k} className={`ds-choice ${s ? 'ds-choice--selected' : ''}`} style={{ padding: 12 }}>
            <div className="ds-choice__key" style={{ flex: '0 0 24px', height: 24, fontSize: 12 }}>{k}</div>
            <div className="ds-choice__label" style={{ fontSize: 14, lineHeight: 1.6 }}>{l}</div>
          </div>
        ))}
      </div>

      <button className="ds-btn ds-btn--primary ds-btn--lg" style={{ width: '100%', marginBottom: 24 }}>回答する</button>

      {/* explanation */}
      <div style={{ border: '1px solid var(--color-success)', borderRadius: 12, padding: 16, background: 'var(--color-success-light)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span className="ds-badge ds-badge--success">✓ 正解</span>
          <div style={{ fontSize: 14, fontWeight: 700 }}>C: エンドツーエンドの経路選択</div>
        </div>
        <p style={{ fontSize: 13, lineHeight: 2.0 }}>
          ネットワーク層は複数のネットワークを越えてパケットをエンドツーエンドで届けるために
          経路選択（ルーティング）と論理アドレス（IPアドレス）の管理を担当する。
        </p>
        <button className="ds-btn ds-btn--primary" style={{ width: '100%', marginTop: 14 }}>次の問題へ →</button>
      </div>
    </div>
  </div>
);

// ─── SP 05 — Coding (stacked) ─────────────────────────────────────────
const SPCoding = () => (
  <div className="ds-scope" data-screen-label="SP 05 Coding" style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
    <SPHeader />

    <section style={{ padding: '16px 20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
        <span className="ds-badge ds-badge--difficulty ds-badge--success">easy</span>
        <span className="ds-badge">アルゴリズム</span>
      </div>
      <h1 className="ds-h3" style={{ fontSize: 18 }}>Two Sum — 二数の和</h1>
    </section>

    {/* segmented tabs */}
    <div style={{ padding: '0 20px' }}>
      <div style={{ display: 'flex', background: 'var(--color-bg-surface2)', borderRadius: 8, padding: 4, gap: 4 }}>
        <div style={{ flex: 1, textAlign: 'center', padding: '8px 0', fontSize: 13, fontWeight: 700, background: 'var(--color-bg-surface)', borderRadius: 6, boxShadow: 'var(--shadow-sm)' }}>問題文</div>
        <div style={{ flex: 1, textAlign: 'center', padding: '8px 0', fontSize: 13, color: 'var(--color-text-muted)' }}>解答</div>
      </div>
    </div>

    {/* problem statement (active) */}
    <section style={{ padding: '20px' }}>
      <p style={{ fontSize: 14, lineHeight: 2.0, marginBottom: 16 }}>
        整数の配列 <span className="ds-mono">nums</span> と整数 <span className="ds-mono">target</span> が与えられたとき、
        足して <span className="ds-mono">target</span> になる2つの要素の添字を返す関数を実装してください。
      </p>

      <div className="ds-eyebrow" style={{ marginBottom: 6 }}>制約</div>
      <ul style={{ fontSize: 13, lineHeight: 1.9, marginBottom: 16, paddingLeft: 16, listStyle: 'disc' }}>
        <li>2 ≤ nums.length ≤ 10⁴</li>
        <li>−10⁹ ≤ nums[i] ≤ 10⁹</li>
      </ul>

      <div className="ds-eyebrow" style={{ marginBottom: 6 }}>入出力例</div>
      <div className="ds-card" style={{ padding: 12, background: 'var(--color-bg-surface2)', marginBottom: 12 }}>
        <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 4 }}>Example 1</div>
        <div className="ds-mono" style={{ fontSize: 12, lineHeight: 1.8 }}>
          <div>Input:  [2, 7, 11, 15], 9</div>
          <div>Output: [0, 1]</div>
        </div>
      </div>
    </section>

    {/* solve tab preview (below) */}
    <section style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-surface)' }}>
      <div style={{ padding: '12px 20px 0' }}>
        <div className="ds-eyebrow">解答タブ（プレビュー）</div>
      </div>
      <div style={{ padding: '12px 20px' }}>
        <div style={{ display: 'flex', background: 'var(--color-bg-surface2)', borderRadius: 6, padding: 3, gap: 3, marginBottom: 8 }}>
          {['JS', 'TS', 'Py'].map((l, i) => (
            <div key={l} style={{
              flex: 1, textAlign: 'center', padding: '6px 0', fontSize: 12, fontWeight: 500,
              background: i === 0 ? 'var(--color-bg-surface)' : 'transparent',
              color: i === 0 ? 'var(--color-text)' : 'var(--color-text-muted)',
              borderRadius: 4,
            }}>{l}</div>
          ))}
        </div>
        <div style={{ background: '#1C1B17', color: '#E6E3DA', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.7, padding: 12, borderRadius: 8, marginBottom: 10 }}>
          <div><span style={{ color: '#8DA9F5' }}>function</span> twoSum(nums, t) {'{'}</div>
          <div>{'  '}<span style={{ color: '#8DA9F5' }}>const</span> map = <span style={{ color: '#8DA9F5' }}>new</span> Map();</div>
          <div>{'  '}...</div>
          <div>{'}'}</div>
        </div>
        <button className="ds-btn ds-btn--primary" style={{ width: '100%', marginBottom: 10 }}>▶ 実行する</button>
        <div style={{ border: '1px solid var(--color-border)', borderRadius: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg-surface2)' }}>
            <span style={{ fontWeight: 700, fontSize: 13 }}>テスト結果</span>
            <span className="ds-badge ds-badge--success">3 / 4</span>
          </div>
          {[
            ['Case 1', true], ['Case 2', true], ['Case 3', true], ['Case 4', false],
          ].map(([n, p], i) => (
            <div key={n} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', borderBottom: i < 3 ? '1px solid var(--color-border)' : 'none', fontSize: 12 }}>
              <span className="ds-mono">{n}</span>
              <span className={`ds-badge ds-badge--difficulty ${p ? 'ds-badge--success' : 'ds-badge--error'}`}>{p ? 'PASS ✓' : 'FAIL ✕'}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

Object.assign(window, { SPTop, SPExamList, SPQuestionList, SPQuestionDetail, SPCoding });
