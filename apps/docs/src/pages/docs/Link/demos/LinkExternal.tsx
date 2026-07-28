import { Link } from '@beast-ui/core';

export default function LinkExternal() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Link href="https://github.com/bisht/beast-ui" external>
        Visit Beast UI GitHub Repository
      </Link>
    </div>
  );
}
