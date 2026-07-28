import { BeastProvider } from '@beast-ui/core';

export default function BeastProviderColorMode() {
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <BeastProvider colorMode="light" style={{ flex: 1, minWidth: '200px' }}>
        <div
          style={{
            background: 'var(--beast-color-surface, #fff)',
            color: 'var(--beast-color-text, #111)',
            border: '1px solid var(--beast-color-border, #e0e0e0)',
            borderRadius: '8px',
            padding: '16px',
            fontFamily: 'system-ui, sans-serif',
            fontSize: '14px',
          }}
        >
          <strong>colorMode="light"</strong>
          <p style={{ margin: '8px 0 0' }}>Forced light theme regardless of OS preference.</p>
        </div>
      </BeastProvider>

      <BeastProvider colorMode="dark" style={{ flex: 1, minWidth: '200px' }}>
        <div
          style={{
            background: 'var(--beast-color-surface, #1a1a1a)',
            color: 'var(--beast-color-text, #f0f0f0)',
            border: '1px solid var(--beast-color-border, #333)',
            borderRadius: '8px',
            padding: '16px',
            fontFamily: 'system-ui, sans-serif',
            fontSize: '14px',
          }}
        >
          <strong>colorMode="dark"</strong>
          <p style={{ margin: '8px 0 0' }}>Forced dark theme via the <code>beast-dark</code> class.</p>
        </div>
      </BeastProvider>
    </div>
  );
}
