import { Skeleton } from '@beast-ui/core';

export default function SkeletonBasic() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '280px' }}>
      <Skeleton shape="circular" width={48} height={48} />
      <Skeleton shape="text" lines={3} />
    </div>
  );
}
