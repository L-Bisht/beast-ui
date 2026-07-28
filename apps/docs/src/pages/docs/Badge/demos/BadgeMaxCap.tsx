import { Badge, Avatar } from '@beast-ui/core';

export default function BadgeMaxCap() {
  return (
    <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Badge content={5} max={10} color="primary">
          <Avatar fallback="A" />
        </Badge>
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>content=5, max=10</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Badge content={42} max={10} color="danger">
          <Avatar fallback="B" />
        </Badge>
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>content=42, max=10 → "10+"</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <Badge content={999} max={99} color="warning">
          <Avatar fallback="C" />
        </Badge>
        <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>content=999, max=99 → "99+"</span>
      </div>
    </div>
  );
}
