import { Badge, Avatar } from '@beast-ui/core';

const POSITIONS = ['top-right', 'top-left', 'bottom-right', 'bottom-left'] as const;

export default function BadgePositions() {
  return (
    <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'center' }}>
      {POSITIONS.map((position) => (
        <div key={position} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <Badge content="1" color="primary" position={position}>
            <Avatar fallback="JD" />
          </Badge>
          <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>
            {position}
          </span>
        </div>
      ))}
    </div>
  );
}
