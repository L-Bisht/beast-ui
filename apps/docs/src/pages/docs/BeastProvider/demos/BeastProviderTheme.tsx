import { BeastProvider } from '@beast-ui/core';

export default function BeastProviderTheme() {
  const customTheme = {
    color: {
      primary: 'oklch(55% 0.22 310)',
      'primary-soft': 'oklch(93% 0.06 310)',
    },
    radius: {
      md: '2px',
    },
  };

  return (
    <BeastProvider theme={customTheme}>
      <div
        style={{
          background: 'var(--beast-color-primary-soft)',
          border: '2px solid var(--beast-color-primary)',
          borderRadius: 'var(--beast-radius-md)',
          padding: '16px',
          fontFamily: 'system-ui, sans-serif',
          fontSize: '14px',
          color: 'var(--beast-color-primary)',
        }}
      >
        <strong>Custom theme applied</strong>
        <p style={{ margin: '8px 0 0', opacity: 0.8 }}>
          Primary color overridden to purple, border-radius to 2px (sharp).
        </p>
      </div>
    </BeastProvider>
  );
}
