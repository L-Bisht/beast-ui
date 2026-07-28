import { useToast, Button } from '@beast-ui/core';

export default function ToastSeverities() {
  const toast = useToast();

  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button onClick={() => toast.default('This is a default toast')}>Default</Button>
      <Button onClick={() => toast.info('New updates available!')}>Info</Button>
      <Button onClick={() => toast.success('Your changes were saved.')}>Success</Button>
      <Button onClick={() => toast.warning('Your session is expiring soon.')}>Warning</Button>
      <Button onClick={() => toast.danger('Failed to save changes.')}>Danger</Button>
    </div>
  );
}
