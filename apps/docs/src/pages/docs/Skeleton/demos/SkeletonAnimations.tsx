import { Skeleton } from '@beast-ui/core';

const ANIMATIONS = ['pulse', 'wave', 'none'] as const;

export default function SkeletonAnimations() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '280px' }}>
      {ANIMATIONS.map((animation) => (
        <div key={animation} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>
            animation="{animation}"
          </span>
          <Skeleton shape="text" lines={2} animation={animation} />
        </div>
      ))}
    </div>
  );
}
