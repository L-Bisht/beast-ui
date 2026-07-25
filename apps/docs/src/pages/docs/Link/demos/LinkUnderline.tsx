import { Link } from '@beast-ui/core';

export default function LinkUnderline() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <span style={{ marginRight: '8px', minWidth: '150px', display: 'inline-block' }}>Hover (default):</span>
        <Link href="#" underline="hover">Only underlines on hover</Link>
      </div>
      <div>
        <span style={{ marginRight: '8px', minWidth: '150px', display: 'inline-block' }}>Always:</span>
        <Link href="#" underline="always">Always underlined</Link>
      </div>
      <div>
        <span style={{ marginRight: '8px', minWidth: '150px', display: 'inline-block' }}>None:</span>
        <Link href="#" underline="none">Never underlined</Link>
      </div>
    </div>
  );
}
