import { useState } from 'react';
import { Dialog, Button } from '@beast-ui/core';

export default function DialogGlass() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)} variant="solid">
        Open Glass Dialog
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Glass Morphism Dialog"
        variant="glass"
        glaze={{ frost: 'md', tint: 'dark' }}
      >
        <p style={{ marginTop: 0 }}>This dialog uses the glass variant with frosted background blur, suitable for visually rich backgrounds.</p>
      </Dialog>
    </div>
  );
}
