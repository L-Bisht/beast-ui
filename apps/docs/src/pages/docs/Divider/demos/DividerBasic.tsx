import { Divider } from '@beast-ui/core';

export default function DividerBasic() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', fontSize: '14px', color: 'var(--beast-color-text, #111)' }}>
      <p style={{ margin: '0 0 12px' }}>Content above the divider.</p>
      <Divider spacing={3} />
      <p style={{ margin: '0' }}>Content below the divider.</p>
    </div>
  );
}
