import { Skeleton } from '@beast-ui/core';

export default function SkeletonCardPlaceholder() {
  return (
    <div
      style={{
        width: '300px',
        padding: '20px',
        borderRadius: '12px',
        border: '1px solid var(--beast-color-border, #e0e0e0)',
        background: 'var(--beast-color-surface)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Skeleton shape="circular" width={44} height={44} />
        <Skeleton shape="text" lines={2} width={160} />
      </div>
      <Skeleton shape="rectangular" height={140} />
      <Skeleton shape="text" lines={3} />
    </div>
  );
}
