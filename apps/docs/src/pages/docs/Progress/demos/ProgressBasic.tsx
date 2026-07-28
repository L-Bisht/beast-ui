import { Progress } from '@beast-ui/core';

export default function ProgressBasic() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      <Progress value={60} label="Uploading files..." showValue />
      <Progress value={30} color="warning" label="Processing..." />
    </div>
  );
}
