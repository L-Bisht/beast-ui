import { Alert } from '@beast-ui/core';

export default function AlertBasic() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '480px' }}>
      <Alert severity="info" title="Heads up!">
        Your session will expire in 10 minutes. Save your work.
      </Alert>
      <Alert severity="success" title="Saved!">
        Your changes have been published successfully.
      </Alert>
      <Alert severity="warning" title="Approaching limit">
        You have used 90% of your storage quota.
      </Alert>
      <Alert severity="danger" title="Authentication failed">
        Invalid credentials. Please try again or reset your password.
      </Alert>
    </div>
  );
}
