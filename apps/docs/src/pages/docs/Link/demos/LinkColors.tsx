import { Link } from '@beast-ui/core';

export default function LinkColors() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <span style={{ marginRight: '8px', minWidth: '150px', display: 'inline-block' }}>Primary (default):</span>
        <Link href="#" color="primary">Forgot password?</Link>
      </div>
      <div>
        <span style={{ marginRight: '8px', minWidth: '150px', display: 'inline-block' }}>On Surface:</span>
        <Link href="#" color="on-surface">Terms of Service</Link>
      </div>
      <div>
        <span style={{ marginRight: '8px', minWidth: '150px', display: 'inline-block' }}>Neutral:</span>
        <Link href="#" color="neutral">Privacy Policy</Link>
      </div>
      <div style={{ color: 'var(--beast-color-purple-500)' }}>
        <span style={{ marginRight: '8px', minWidth: '150px', display: 'inline-block' }}>Inherit (Purple Parent):</span>
        <Link href="#" color="inherit">Read more</Link>
      </div>
    </div>
  );
}
