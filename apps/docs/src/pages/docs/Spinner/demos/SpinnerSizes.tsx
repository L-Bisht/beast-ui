import { Spinner } from '@beast-ui/core';

export default function SpinnerSizes() {
  return (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Spinner size="sm" color="primary" />
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>sm</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Spinner size="md" color="primary" />
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>md</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Spinner size="lg" color="primary" />
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>lg</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Spinner size={64} color="primary" />
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>64 (custom)</span>
      </div>
    </div>
  );
}
