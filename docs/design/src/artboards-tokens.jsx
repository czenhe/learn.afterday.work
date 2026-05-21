// Token visualization artboards
// All artboards mount inside .ds-scope to inherit token CSS.

const ColorRow = ({ name, value, token, dark }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
    <div style={{
      width: 56, height: 56, borderRadius: 8, background: value,
      border: dark ? '1px solid var(--color-border)' : '1px solid var(--color-border)',
      flex: '0 0 56px',
    }} />
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontWeight: 700, fontSize: 14 }}>{name}</div>
      <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{token}</div>
    </div>
    <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{value}</div>
  </div>
);

const ArtboardColors = () => (
  <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%', overflow: 'hidden' }}>
    <div className="ds-eyebrow" style={{ marginBottom: 8 }}>01 / Tokens</div>
    <h1 className="ds-h2" style={{ marginBottom: 4 }}>Color</h1>
    <p style={{ color: 'var(--color-text-muted)', fontSize: 14, marginBottom: 24 }}>
      Warm off-white base with a calm indigo accent. Semantic colors muted to avoid screen fatigue during long study sessions.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 32 }}>
      <div>
        <div className="ds-eyebrow" style={{ marginBottom: 4, color: 'var(--color-text)' }}>Surface</div>
        <ColorRow name="背景 / Background"         value="#FAFAF7" token="--color-bg" />
        <ColorRow name="サーフェス / Surface"        value="#FFFFFF" token="--color-bg-surface" />
        <ColorRow name="サブサーフェス / Surface 2"  value="#F4F2EC" token="--color-bg-surface2" />
        <ColorRow name="標準ボーダー / Border"       value="#E6E3DA" token="--color-border" />
        <ColorRow name="強ボーダー / Border Strong"  value="#C9C4B7" token="--color-border-strong" />

        <div className="ds-eyebrow" style={{ marginTop: 24, marginBottom: 4, color: 'var(--color-text)' }}>Text</div>
        <ColorRow name="本文 / Text"        value="#1C1B17" token="--color-text" />
        <ColorRow name="補足 / Muted"        value="#6B6960" token="--color-text-muted" />
        <ColorRow name="非活性 / Disabled"   value="#ABA89D" token="--color-text-disabled" />
      </div>

      <div>
        <div className="ds-eyebrow" style={{ marginBottom: 4, color: 'var(--color-text)' }}>Accent</div>
        <ColorRow name="アクセント / Accent"        value="#3A56C5" token="--color-accent" />
        <ColorRow name="アクセント Hover"            value="#2D44A0" token="--color-accent-hover" />
        <ColorRow name="アクセント Light"            value="#E7EAF7" token="--color-accent-light" />

        <div className="ds-eyebrow" style={{ marginTop: 24, marginBottom: 4, color: 'var(--color-text)' }}>Semantic</div>
        <ColorRow name="正解 / Success"     value="#2F7D58" token="--color-success" />
        <ColorRow name="正解 Light"          value="#E3F0E8" token="--color-success-light" />
        <ColorRow name="不正解 / Error"      value="#B23A3A" token="--color-error" />
        <ColorRow name="不正解 Light"        value="#F5E3E1" token="--color-error-light" />
        <ColorRow name="警告 / Warning"      value="#B57814" token="--color-warning" />
        <ColorRow name="情報 / Info"         value="#2F5BB7" token="--color-info" />
      </div>
    </div>
  </div>
);

const TypeRow = ({ token, size, lh, label, sample, weight = 400 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '120px 80px 80px 1fr', alignItems: 'baseline', gap: 16, padding: '14px 0', borderBottom: '1px solid var(--color-border)' }}>
    <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{token}</div>
    <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{size}</div>
    <div className="ds-mono" style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{lh}</div>
    <div style={{ fontSize: size, lineHeight: lh, fontWeight: weight }}>{sample}</div>
  </div>
);

const ArtboardTypography = () => (
  <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%', overflow: 'hidden' }}>
    <div className="ds-eyebrow" style={{ marginBottom: 8 }}>01 / Tokens</div>
    <h1 className="ds-h2" style={{ marginBottom: 4 }}>Typography</h1>
    <p style={{ color: 'var(--color-text-muted)', fontSize: 14, marginBottom: 24 }}>
      Noto Sans JP for 和文・UI / JetBrains Mono for code, tokens, and numerals. Long-form question text uses <span className="ds-mono">leading-loose</span> (2.0) to ease reading.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 32 }}>
      <div>
        <div className="ds-eyebrow" style={{ marginBottom: 8, color: 'var(--color-text)' }}>Sans · Noto Sans JP</div>
        <TypeRow token="--text-3xl"  size="36px" lh="1.4" sample="情報処理を学ぶ" weight={700} />
        <TypeRow token="--text-2xl"  size="28px" lh="1.4" sample="基本情報技術者試験" weight={700} />
        <TypeRow token="--text-xl"   size="22px" lh="1.4" sample="ネットワークの基礎" weight={700} />
        <TypeRow token="--text-lg"   size="18px" lh="1.4" sample="第3章 OSI参照モデル" weight={500} />
        <TypeRow token="--text-base" size="16px" lh="1.7" sample="この問題では TCP/IP の特徴を問う。" />
        <TypeRow token="--text-sm"   size="13px" lh="1.7" sample="問題ID · FE-2024-AM-Q15" />
        <TypeRow token="--text-xs"   size="11px" lh="1.4" sample="EASY · MEDIUM · HARD" weight={500} />
      </div>

      <div>
        <div className="ds-eyebrow" style={{ marginBottom: 8, color: 'var(--color-text)' }}>Mono · JetBrains Mono</div>
        <div className="ds-mono" style={{ fontSize: 14, lineHeight: 1.7, background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 8, padding: 16, marginBottom: 16 }}>
          <div><span style={{ color: 'var(--color-accent)' }}>function</span> twoSum(nums, target) {'{'}</div>
          <div>{'  '}<span style={{ color: 'var(--color-accent)' }}>const</span> map = <span style={{ color: 'var(--color-accent)' }}>new</span> Map();</div>
          <div>{'  '}<span style={{ color: 'var(--color-accent)' }}>for</span> (<span style={{ color: 'var(--color-accent)' }}>let</span> i = 0; i {'<'} nums.length; i++) {'{'}</div>
          <div>{'    '}<span style={{ color: 'var(--color-text-muted)' }}>// 補完を返す</span></div>
          <div>{'  }'}</div>
          <div>{'}'}</div>
        </div>

        <div className="ds-eyebrow" style={{ marginBottom: 8, color: 'var(--color-text)' }}>Leading</div>
        <div style={{ marginBottom: 12 }}>
          <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 2 }}>--leading-tight · 1.4 — 見出し</div>
          <div style={{ fontSize: 18, lineHeight: 1.4, fontWeight: 700 }}>OSI 参照モデルの第3層は<br />ネットワーク層である。</div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 2 }}>--leading-normal · 1.7 — 本文</div>
          <div style={{ fontSize: 14, lineHeight: 1.7 }}>各層のプロトコル動作を理解することが、ネットワーク設計の基礎となる。</div>
        </div>
        <div>
          <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 2 }}>--leading-loose · 2.0 — 問題文</div>
          <div style={{ fontSize: 14, lineHeight: 2.0 }}>TCP/IP モデルにおいて、信頼性のあるストリーム通信を提供するプロトコルはどれか。</div>
        </div>
      </div>
    </div>
  </div>
);

const ArtboardSpacing = () => {
  const spaces = [
    ['1', 4], ['2', 8], ['3', 12], ['4', 16],
    ['5', 24], ['6', 32], ['7', 48], ['8', 64],
  ];
  return (
    <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%', overflow: 'hidden' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 8 }}>01 / Tokens</div>
      <h1 className="ds-h2" style={{ marginBottom: 4 }}>Spacing · Radius · Shadow</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 14, marginBottom: 24 }}>
        4px grid. Generous spacing — content density matches a textbook spread, not a dashboard.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 40, alignItems: 'start' }}>
        <div>
          <div className="ds-eyebrow" style={{ marginBottom: 12, color: 'var(--color-text)' }}>Space scale</div>
          {spaces.map(([k, v]) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '6px 0' }}>
              <div className="ds-mono" style={{ width: 80, fontSize: 12, color: 'var(--color-text-muted)' }}>--space-{k}</div>
              <div className="ds-mono" style={{ width: 48, fontSize: 12, color: 'var(--color-text-muted)' }}>{v}px</div>
              <div style={{ height: 14, width: v, background: 'var(--color-accent)', borderRadius: 2 }} />
            </div>
          ))}
        </div>

        <div>
          <div className="ds-eyebrow" style={{ marginBottom: 12, color: 'var(--color-text)' }}>Radius</div>
          <div style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
            {[['sm', 4], ['md', 8], ['lg', 12], ['xl', 16]].map(([k, v]) => (
              <div key={k} style={{ textAlign: 'center' }}>
                <div style={{ width: 72, height: 72, background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-strong)', borderRadius: v, marginBottom: 6 }} />
                <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>--radius-{k}</div>
                <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{v}px</div>
              </div>
            ))}
          </div>

          <div className="ds-eyebrow" style={{ marginBottom: 12, color: 'var(--color-text)' }}>Shadow</div>
          <div style={{ display: 'flex', gap: 24 }}>
            <div>
              <div style={{ width: 140, height: 80, background: 'var(--color-bg-surface)', borderRadius: 12, boxShadow: 'var(--shadow-sm)', marginBottom: 8 }} />
              <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>--shadow-sm</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>cards · hover</div>
            </div>
            <div>
              <div style={{ width: 140, height: 80, background: 'var(--color-bg-surface)', borderRadius: 12, boxShadow: 'var(--shadow-md)', marginBottom: 8 }} />
              <div className="ds-mono" style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>--shadow-md</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>popover · modal</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { ArtboardColors, ArtboardTypography, ArtboardSpacing });
