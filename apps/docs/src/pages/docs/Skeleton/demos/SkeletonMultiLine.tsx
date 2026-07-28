import { Skeleton } from '@beast-ui/core';

export default function SkeletonMultiLine() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '280px' }}>
      <Skeleton shape="text" lines={2} />
      <Skeleton shape="text" lines={4} />
      <Skeleton shape="text" lines={6} />
    </div>
  );
}
