import { Alert } from '@beast-ui/core';

export default function AlertSeverities() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {['default', 'info', 'success', 'warning', 'danger'].map((severity) => (
        <Alert 
          key={severity} 
          severity={severity as 'default' | 'info' | 'success' | 'warning' | 'danger'} 
          title={`${severity.charAt(0).toUpperCase() + severity.slice(1)} Alert`}
        >
          This is an alert with the {severity} severity communicating status.
        </Alert>
      ))}
    </div>
  );
}
