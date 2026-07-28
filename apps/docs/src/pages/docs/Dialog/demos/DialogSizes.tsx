import { useState } from 'react';
import { Dialog, Button } from '@beast-ui/core';

export default function DialogSizes() {
  const [openSize, setOpenSize] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      {['sm', 'md', 'lg', 'fullscreen'].map((size) => (
        <div key={size}>
          <Button onClick={() => setOpenSize(size)}>
            Open {size}
          </Button>
          <Dialog
            open={openSize === size}
            onClose={() => setOpenSize(null)}
            title={`Dialog Size: ${size}`}
            size={size as 'sm' | 'md' | 'lg' | 'fullscreen'}
          >
            <p style={{ marginTop: 0 }}>This is a {size} dialog. It adjusts its width (or takes up the whole screen for fullscreen) to accommodate different content scales.</p>
          </Dialog>
        </div>
      ))}
    </div>
  );
}
