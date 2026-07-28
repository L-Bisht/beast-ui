import { Progress } from '@beast-ui/core';

export default function ProgressColors() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Progress value={40} color="primary" label="Primary — 40%" showValue />
      <Progress value={75} color="success" label="Success — 75%" showValue />
      <Progress value={60} color="warning" label="Warning — 60%" showValue />
      <Progress value={90} color="danger" label="Danger — 90%" showValue />
    </div>
  );
}
