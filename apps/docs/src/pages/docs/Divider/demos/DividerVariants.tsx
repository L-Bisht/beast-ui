import { Divider } from '@beast-ui/core';

export default function DividerVariants() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'system-ui, sans-serif', fontSize: '13px' }}>
      <p style={{ margin: 0, color: 'var(--beast-color-text-secondary, #666)', fontFamily: 'monospace' }}>variant="solid" (default)</p>
      <Divider variant="solid" spacing={2} />

      <p style={{ margin: 0, color: 'var(--beast-color-text-secondary, #666)', fontFamily: 'monospace' }}>variant="dashed"</p>
      <Divider variant="dashed" spacing={2} />

      <p style={{ margin: 0, color: 'var(--beast-color-text-secondary, #666)', fontFamily: 'monospace' }}>color="primary"</p>
      <Divider color="primary" spacing={2} />

      <p style={{ margin: 0, color: 'var(--beast-color-text-secondary, #666)', fontFamily: 'monospace' }}>color="danger" variant="dashed"</p>
      <Divider color="danger" variant="dashed" spacing={2} />
    </div>
  );
}
