import { BeastProvider } from '@beast-ui/core';

export default function BeastProviderNested() {
  return (
    <BeastProvider theme={{ color: { primary: 'oklch(50% 0.2 240)' } }}>
      <div
        style={{
          border: '2px solid var(--beast-color-primary)',
          borderRadius: '8px',
          padding: '16px',
          fontFamily: 'system-ui, sans-serif',
          fontSize: '14px',
          color: 'var(--beast-color-primary)',
          background: 'var(--beast-color-surface, #fff)',
        }}
      >
        <strong>Outer provider — blue primary</strong>

        <BeastProvider theme={{ color: { primary: 'oklch(50% 0.22 30)' } }}>
          <div
            style={{
              marginTop: '12px',
              border: '2px solid var(--beast-color-primary)',
              borderRadius: '8px',
              padding: '16px',
              color: 'var(--beast-color-primary)',
              background: 'var(--beast-color-surface, #fff)',
            }}
          >
            <strong>Inner provider — orange primary</strong>
            <p style={{ margin: '8px 0 0', opacity: 0.8, fontSize: '13px' }}>
              Inner overrides are scoped to this subtree only.
            </p>
          </div>
        </BeastProvider>
      </div>
    </BeastProvider>
  );
}
