import { useState } from 'react';
import { Drawer, Button } from '@beast-ui/core';

export default function DrawerSizes() {
  const [size, setSize] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      {['sm', 'md', 'lg'].map((s) => (
        <div key={s}>
          <Button onClick={() => setSize(s)}>
            {s} Size
          </Button>
          <Drawer
            open={size === s}
            onClose={() => setSize(null)}
            title={`Drawer Size: ${s}`}
            size={s as 'sm' | 'md' | 'lg'}
          >
            <p style={{ marginTop: 0 }}>This is a {s} size drawer.</p>
          </Drawer>
        </div>
      ))}
    </div>
  );
}
