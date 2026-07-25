import { Spinner } from '@beast-ui/core';

export default function SpinnerColors() {
  return (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Spinner color="primary" />
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>primary</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Spinner color="on-surface" />
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>on-surface</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <div style={{ color: 'var(--beast-color-success)', display: 'inline-flex' }}>
          <Spinner color="inherit" />
        </div>
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>inherit (success)</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <div style={{ color: 'var(--beast-color-danger)', display: 'inline-flex' }}>
          <Spinner color="inherit" />
        </div>
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>inherit (danger)</span>
      </div>
    </div>
  );
}
