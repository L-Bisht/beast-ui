import { Progress } from '@beast-ui/core';

export default function ProgressSizes() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Progress value={55} size="sm" color="primary" label="Small (sm)" />
      <Progress value={55} size="md" color="primary" label="Medium (md)" />
      <Progress value={55} size="lg" color="primary" label="Large (lg)" />
    </div>
  );
}
