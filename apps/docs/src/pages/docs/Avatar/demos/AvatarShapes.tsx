import { Avatar } from '@beast-ui/core';

export default function AvatarShapes() {
  return (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Avatar size="lg" name="Circular" shape="circular" />
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>circular</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Avatar size="lg" name="Rounded" shape="rounded" />
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>rounded</span>
      </div>
    </div>
  );
}
