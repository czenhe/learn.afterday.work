// design-tokens.json viewer artboard

const TokensJSON = () => {
  const [tokens, setTokens] = React.useState(null);
  React.useEffect(() => {
    fetch('design-tokens.json').then(r => r.json()).then(setTokens).catch(() => {});
  }, []);
  return (
    <div className="ds-scope" style={{ padding: 32, width: '100%', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div className="ds-eyebrow" style={{ marginBottom: 8 }}>05 / Handoff</div>
      <h1 className="ds-h2" style={{ marginBottom: 4 }}>design-tokens.json</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 14, marginBottom: 20 }}>
        Claude Code 引き渡し用の最終トークン。<span className="ds-mono">/design-tokens.json</span> として project root に配置済み。
      </p>
      <div style={{
        flex: 1, minHeight: 0, overflow: 'auto',
        background: '#1C1B17', color: '#E6E3DA',
        borderRadius: 12, padding: 20,
        fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.7,
        whiteSpace: 'pre',
      }}>
        {tokens ? JSON.stringify(tokens, null, 2) : 'loading…'}
      </div>
    </div>
  );
};

Object.assign(window, { TokensJSON });
