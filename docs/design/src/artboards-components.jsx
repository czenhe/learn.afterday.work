// Component visual artboards

const Section = ({ title, sub, children, style }) => (
  <div style={{ marginBottom: 28, ...style }}>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 12 }}>
      <div className="ds-h4" style={{ fontSize: 15 }}>{title}</div>
      {sub && <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{sub}</div>}
    </div>
    {children}
  </div>
);

// ─── Buttons / Badges / Alerts ─────────────────────────────────────────
const ArtboardButtons = () => (
  <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%' }}>
    <div className="ds-eyebrow" style={{ marginBottom: 8 }}>02 / Components</div>
    <h1 className="ds-h2" style={{ marginBottom: 24 }}>Buttons</h1>

    <Section title="Variants" sub="primary · secondary · ghost · danger">
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="ds-btn ds-btn--primary">回答する</button>
        <button className="ds-btn ds-btn--secondary">スキップ</button>
        <button className="ds-btn ds-btn--ghost">キャンセル</button>
        <button className="ds-btn ds-btn--danger">削除する</button>
        <button className="ds-btn ds-btn--primary" disabled>Disabled</button>
      </div>
    </Section>

    <Section title="Sizes" sub="sm 32 · base 40 · lg 48">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <button className="ds-btn ds-btn--primary ds-btn--sm">Small</button>
        <button className="ds-btn ds-btn--primary">Default</button>
        <button className="ds-btn ds-btn--primary ds-btn--lg">Large CTA</button>
      </div>
    </Section>

    <Section title="With icon" sub="文字のみ / icon + 文字">
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="ds-btn ds-btn--primary"><span className="ds-mono" style={{ fontSize: 12 }}>▶</span>実行する</button>
        <button className="ds-btn ds-btn--secondary">次の問題へ<span className="ds-mono" style={{ fontSize: 12 }}>→</span></button>
        <button className="ds-btn ds-btn--ghost"><span className="ds-mono" style={{ fontSize: 12 }}>↗</span>解説を見る</button>
      </div>
    </Section>
  </div>
);

const ArtboardBadges = () => (
  <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%' }}>
    <div className="ds-eyebrow" style={{ marginBottom: 8 }}>02 / Components</div>
    <h1 className="ds-h2" style={{ marginBottom: 24 }}>Badges</h1>

    <Section title="Difficulty" sub="problem cards · question header">
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <span className="ds-badge ds-badge--difficulty ds-badge--success">easy</span>
        <span className="ds-badge ds-badge--difficulty ds-badge--warning">medium</span>
        <span className="ds-badge ds-badge--difficulty ds-badge--error">hard</span>
      </div>
    </Section>

    <Section title="Status" sub="answer state, list filters">
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <span className="ds-badge ds-badge--accent">解答済み</span>
        <span className="ds-badge">未着手</span>
        <span className="ds-badge ds-badge--success">正解</span>
        <span className="ds-badge ds-badge--error">不正解</span>
        <span className="ds-badge ds-badge--info">復習</span>
      </div>
    </Section>

    <Section title="Category / Tag" sub="exam category · coding category">
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <span className="ds-badge">ネットワーク</span>
        <span className="ds-badge">データベース</span>
        <span className="ds-badge">セキュリティ</span>
        <span className="ds-badge">アルゴリズム</span>
        <span className="ds-badge">文字列処理</span>
      </div>
    </Section>

    <Section title="Exam type" sub="header · sidebar">
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <span className="ds-badge ds-badge--accent">FE</span>
        <span className="ds-badge ds-badge--accent">AP</span>
        <span className="ds-badge ds-badge--accent">SC</span>
        <span className="ds-badge ds-badge--accent">DB</span>
        <span className="ds-badge ds-badge--accent">NW</span>
        <span className="ds-badge ds-badge--accent">PM</span>
      </div>
    </Section>
  </div>
);

const ArtboardAlerts = () => (
  <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%' }}>
    <div className="ds-eyebrow" style={{ marginBottom: 8 }}>02 / Components</div>
    <h1 className="ds-h2" style={{ marginBottom: 24 }}>Alerts</h1>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="ds-alert ds-alert--info">
        <div className="ds-alert__icon">i</div>
        <div className="ds-alert__body">
          <div className="ds-alert__title">情報</div>
          <div>この試験は2024年度版です。最新の出題傾向に基づいて出題されます。</div>
        </div>
      </div>
      <div className="ds-alert ds-alert--success">
        <div className="ds-alert__icon">✓</div>
        <div className="ds-alert__body">
          <div className="ds-alert__title">正解</div>
          <div>素晴らしい！TCPは信頼性のあるストリーム通信を提供するプロトコルです。</div>
        </div>
      </div>
      <div className="ds-alert ds-alert--warning">
        <div className="ds-alert__icon">!</div>
        <div className="ds-alert__body">
          <div className="ds-alert__title">ヒント</div>
          <div>OSI 参照モデルとTCP/IPモデルの層の対応を整理してから再挑戦してみましょう。</div>
        </div>
      </div>
      <div className="ds-alert ds-alert--error">
        <div className="ds-alert__icon">✕</div>
        <div className="ds-alert__body">
          <div className="ds-alert__title">不正解</div>
          <div>正解は B です。UDPはコネクションレスのため、信頼性は保証されません。</div>
        </div>
      </div>
    </div>
  </div>
);

// ─── Forms / Choices ───────────────────────────────────────────────────
const ArtboardForm = () => (
  <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%' }}>
    <div className="ds-eyebrow" style={{ marginBottom: 8 }}>02 / Components</div>
    <h1 className="ds-h2" style={{ marginBottom: 24 }}>Choice list · Progress · Tabs</h1>

    <Section title="ChoiceList" sub="default · selected · correct · wrong">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 520 }}>
        <div className="ds-choice"><div className="ds-choice__key">A</div><div className="ds-choice__label">FTP（File Transfer Protocol）</div></div>
        <div className="ds-choice ds-choice--selected"><div className="ds-choice__key">B</div><div className="ds-choice__label">TCP（Transmission Control Protocol）</div></div>
        <div className="ds-choice"><div className="ds-choice__key">C</div><div className="ds-choice__label">UDP（User Datagram Protocol）</div></div>
        <div className="ds-choice"><div className="ds-choice__key">D</div><div className="ds-choice__label">ICMP（Internet Control Message Protocol）</div></div>
      </div>
    </Section>

    <Section title="ChoiceList — after answering">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 520 }}>
        <div className="ds-choice"><div className="ds-choice__key">A</div><div className="ds-choice__label">FTP（File Transfer Protocol）</div></div>
        <div className="ds-choice ds-choice--correct"><div className="ds-choice__key">B</div><div className="ds-choice__label">TCP（Transmission Control Protocol） ✓ 正解</div></div>
        <div className="ds-choice ds-choice--wrong"><div className="ds-choice__key">C</div><div className="ds-choice__label">UDP（User Datagram Protocol） — あなたの解答</div></div>
        <div className="ds-choice"><div className="ds-choice__key">D</div><div className="ds-choice__label">ICMP（Internet Control Message Protocol）</div></div>
      </div>
    </Section>

    <Section title="ProgressBar" sub="解答進捗">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 520 }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
            <span style={{ color: 'var(--color-text-muted)' }}>基本情報技術者試験</span>
            <span className="ds-mono" style={{ fontSize: 12 }}>28 / 80</span>
          </div>
          <div className="ds-progress"><div className="ds-progress__fill" style={{ width: '35%' }} /></div>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
            <span style={{ color: 'var(--color-text-muted)' }}>応用情報技術者試験</span>
            <span className="ds-mono" style={{ fontSize: 12 }}>0 / 80</span>
          </div>
          <div className="ds-progress"><div className="ds-progress__fill" style={{ width: '0%' }} /></div>
        </div>
      </div>
    </Section>

    <Section title="Tabs">
      <div className="ds-tabs" style={{ maxWidth: 520 }}>
        <div className="ds-tabs__item ds-tabs__item--active">問題文</div>
        <div className="ds-tabs__item">解答</div>
        <div className="ds-tabs__item">解説</div>
      </div>
    </Section>
  </div>
);

// ─── Question card / Exam card ─────────────────────────────────────────
const ArtboardDomain = () => (
  <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%' }}>
    <div className="ds-eyebrow" style={{ marginBottom: 8 }}>02 / Components — Domain</div>
    <h1 className="ds-h2" style={{ marginBottom: 24 }}>Question · Exam · Problem cards</h1>

    <Section title="QuestionCard (list row)">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="ds-card ds-card--hover" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="ds-mono" style={{ width: 48, color: 'var(--color-text-muted)', fontSize: 13 }}>Q01</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>TCP/IPモデルにおいて信頼性のあるストリーム通信を提供するプロトコルはどれか</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: 'var(--color-text-muted)' }}>
              <span>2024年 春期</span><span>·</span><span>ネットワーク</span>
            </div>
          </div>
          <span className="ds-badge ds-badge--difficulty ds-badge--warning">medium</span>
          <span className="ds-badge ds-badge--success">正解</span>
        </div>

        <div className="ds-card ds-card--hover" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="ds-mono" style={{ width: 48, color: 'var(--color-text-muted)', fontSize: 13 }}>Q02</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>共通鍵暗号方式の特徴として適切なものはどれか</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: 'var(--color-text-muted)' }}>
              <span>2024年 春期</span><span>·</span><span>セキュリティ</span>
            </div>
          </div>
          <span className="ds-badge ds-badge--difficulty ds-badge--success">easy</span>
          <span className="ds-badge">未着手</span>
        </div>
      </div>
    </Section>

    <Section title="ExamCard (grid item)">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, maxWidth: 720 }}>
        <div className="ds-card ds-card--hover" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span className="ds-badge ds-badge--accent" style={{ height: 24 }}>FE</span>
            <div className="ds-h4">基本情報技術者試験</div>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: 16 }}>
            IT エンジニアの登竜門。アルゴリズム・データベース・ネットワークの基礎を網羅する。
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontSize: 13 }}>
            <span style={{ color: 'var(--color-text-muted)' }}>進捗</span>
            <span className="ds-mono">28 / 80</span>
          </div>
          <div className="ds-progress"><div className="ds-progress__fill" style={{ width: '35%' }} /></div>
        </div>

        <div className="ds-card ds-card--hover" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span className="ds-badge ds-badge--accent" style={{ height: 24 }}>AP</span>
            <div className="ds-h4">応用情報技術者試験</div>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: 16 }}>
            設計・開発・運用の応用力を問う。FE合格後のステップアップに最適。
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontSize: 13 }}>
            <span style={{ color: 'var(--color-text-muted)' }}>進捗</span>
            <span className="ds-mono ds-muted">未着手</span>
          </div>
          <div className="ds-progress"><div className="ds-progress__fill" style={{ width: '0%' }} /></div>
        </div>
      </div>
    </Section>

    <Section title="Skeleton">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 720 }}>
        {[1, 2, 3].map(i => (
          <div key={i} className="ds-card" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="ds-skel" style={{ width: 32, height: 12 }} />
            <div style={{ flex: 1 }}>
              <div className="ds-skel" style={{ width: '70%', height: 14, marginBottom: 6 }} />
              <div className="ds-skel" style={{ width: '40%', height: 10 }} />
            </div>
            <div className="ds-skel" style={{ width: 60, height: 20, borderRadius: 999 }} />
          </div>
        ))}
      </div>
    </Section>
  </div>
);

// ─── Code editor / Test results ────────────────────────────────────────
const ArtboardCode = () => (
  <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%' }}>
    <div className="ds-eyebrow" style={{ marginBottom: 8 }}>02 / Components — Coding</div>
    <h1 className="ds-h2" style={{ marginBottom: 24 }}>CodeEditor · TestResultPanel</h1>

    <Section title="CodeEditor — language tabs + editor surface">
      <div style={{ background: '#1C1B17', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--color-border-strong)' }}>
        {/* tabs */}
        <div style={{ display: 'flex', background: '#26241F', borderBottom: '1px solid #3A3833' }}>
          {[['JavaScript', true], ['TypeScript', false], ['Python', false]].map(([t, a]) => (
            <div key={t} style={{
              padding: '10px 18px', fontSize: 13, fontWeight: 500,
              color: a ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
              background: a ? '#1C1B17' : 'transparent',
              borderRight: '1px solid #3A3833',
              borderBottom: a ? '2px solid #3A56C5' : '2px solid transparent',
              marginBottom: -1,
            }}>{t}</div>
          ))}
        </div>
        {/* editor */}
        <div style={{ display: 'flex', minHeight: 220, fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.7, color: '#E6E3DA' }}>
          <div style={{ padding: '16px 12px', background: '#1C1B17', color: '#6B6960', textAlign: 'right', userSelect: 'none', borderRight: '1px solid #2A2823' }}>
            {[1,2,3,4,5,6,7,8].map(n => <div key={n}>{n}</div>)}
          </div>
          <div style={{ padding: 16, flex: 1 }}>
            <div><span style={{ color: '#8DA9F5' }}>function</span> <span style={{ color: '#F5C66B' }}>twoSum</span>(nums, target) {'{'}</div>
            <div>{'  '}<span style={{ color: '#8DA9F5' }}>const</span> map = <span style={{ color: '#8DA9F5' }}>new</span> Map();</div>
            <div>{'  '}<span style={{ color: '#8DA9F5' }}>for</span> (<span style={{ color: '#8DA9F5' }}>let</span> i = 0; i {'<'} nums.length; i++) {'{'}</div>
            <div>{'    '}<span style={{ color: '#8DA9F5' }}>const</span> diff = target - nums[i];</div>
            <div>{'    '}<span style={{ color: '#6B6960' }}>// 補完を探す</span></div>
            <div>{'    '}<span style={{ color: '#8DA9F5' }}>if</span> (map.has(diff)) <span style={{ color: '#8DA9F5' }}>return</span> [map.get(diff), i];</div>
            <div>{'    '}map.set(nums[i], i);</div>
            <div>{'  }'}</div>
          </div>
        </div>
        {/* footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', background: '#26241F', color: 'rgba(255,255,255,0.55)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
          <span>UTF-8 · LF · JavaScript</span>
          <span>Ln 4, Col 22</span>
        </div>
      </div>
    </Section>

    <Section title="TestResultPanel">
      <div style={{ border: '1px solid var(--color-border)', borderRadius: 12, overflow: 'hidden', background: 'var(--color-bg-surface)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg-surface2)' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>テスト結果</div>
            <span className="ds-badge ds-badge--success">3 / 4 passed</span>
          </div>
          <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>実行時間: 18ms</div>
        </div>
        {[
          { name: 'Case 1: [2,7,11,15], target=9', pass: true, time: '2ms' },
          { name: 'Case 2: [3,2,4], target=6',     pass: true, time: '3ms' },
          { name: 'Case 3: [3,3], target=6',       pass: true, time: '2ms' },
          { name: 'Case 4: 大規模入力 (10,000要素)', pass: false, time: '11ms' },
        ].map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: i < 3 ? '1px solid var(--color-border)' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className={`ds-badge ds-badge--difficulty ${c.pass ? 'ds-badge--success' : 'ds-badge--error'}`}>{c.pass ? 'PASS ✓' : 'FAIL ✕'}</span>
              <span className="ds-mono" style={{ fontSize: 13 }}>{c.name}</span>
            </div>
            <span className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{c.time}</span>
          </div>
        ))}
      </div>
    </Section>
  </div>
);

// ─── Navigation ────────────────────────────────────────────────────────
const ArtboardNav = () => (
  <div className="ds-scope" style={{ padding: 0, width: '100%', height: '100%', overflow: 'hidden' }}>
    <div style={{ padding: 32, paddingBottom: 16 }}>
      <div className="ds-eyebrow" style={{ marginBottom: 8 }}>02 / Components — Navigation</div>
      <h1 className="ds-h2" style={{ marginBottom: 16 }}>Header · Sidebar</h1>
    </div>

    <div style={{ padding: '0 32px', marginBottom: 24 }}>
      <div className="ds-eyebrow" style={{ marginBottom: 8, color: 'var(--color-text)' }}>Global header (PC)</div>
      <div style={{ border: '1px solid var(--color-border)', borderRadius: 12, overflow: 'hidden' }}>
        <header className="ds-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <div className="ds-header__logo">learn<span>.</span>afterday</div>
            <nav className="ds-header__nav">
              <a className="is-active">試験</a>
              <a>コーディング</a>
              <a>ガイド</a>
            </nav>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <input className="ds-input" placeholder="問題を検索…" style={{ width: 240, height: 36, fontSize: 13 }} />
            <button className="ds-btn ds-btn--secondary ds-btn--sm">ログイン</button>
          </div>
        </header>
      </div>
    </div>

    <div style={{ padding: '0 32px', marginBottom: 24 }}>
      <div className="ds-eyebrow" style={{ marginBottom: 8, color: 'var(--color-text)' }}>Mobile header (SP) — burger</div>
      <div style={{ width: 390, border: '1px solid var(--color-border)', borderRadius: 12, overflow: 'hidden' }}>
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
      </div>
    </div>

    <div style={{ padding: '0 32px 32px' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 8, color: 'var(--color-text)' }}>Sidebar (exam pages)</div>
      <div style={{ width: 280, border: '1px solid var(--color-border)', borderRadius: 12, background: 'var(--color-bg-surface)', padding: 16 }}>
        <div className="ds-eyebrow" style={{ marginBottom: 10 }}>試験種別</div>
        {[
          { code: 'FE', name: '基本情報技術者', prog: 35, active: true },
          { code: 'AP', name: '応用情報技術者', prog: 0 },
          { code: 'SC', name: '情報セキュリティ', prog: 12 },
          { code: 'DB', name: 'データベース', prog: 0 },
          { code: 'NW', name: 'ネットワーク', prog: 0 },
          { code: 'PM', name: 'プロジェクトマネージャ', prog: 0 },
        ].map(e => (
          <div key={e.code} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px',
            borderRadius: 8, background: e.active ? 'var(--color-accent-light)' : 'transparent',
            color: e.active ? 'var(--color-accent)' : 'var(--color-text)',
            cursor: 'pointer', marginBottom: 2,
          }}>
            <span className="ds-mono" style={{ fontSize: 11, fontWeight: 700, width: 28 }}>{e.code}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: e.active ? 700 : 500 }}>{e.name}</div>
              <div className="ds-progress" style={{ marginTop: 4, height: 4 }}>
                <div className="ds-progress__fill" style={{ width: `${e.prog}%`, background: e.active ? 'var(--color-accent)' : 'var(--color-text-muted)' }} />
              </div>
            </div>
            <span className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{e.prog}%</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

Object.assign(window, { ArtboardButtons, ArtboardBadges, ArtboardAlerts, ArtboardForm, ArtboardDomain, ArtboardCode, ArtboardNav });
