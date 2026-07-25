import { Progress } from '@beast-ui/core';

export default function ProgressIndeterminate() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Progress label="Connecting to server…" />
      <Progress color="success" label="Syncing data…" />
    </div>
  );
}
