import { useState } from 'react';
import { Drawer, Button } from '@beast-ui/core';

export default function DrawerPositions() {
  const [position, setPosition] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {['left', 'right', 'top', 'bottom'].map((anchor) => (
        <div key={anchor}>
          <Button onClick={() => setPosition(anchor)}>
            {anchor.charAt(0).toUpperCase() + anchor.slice(1)} Drawer
          </Button>
          <Drawer
            open={position === anchor}
            onClose={() => setPosition(null)}
            title={`${anchor.charAt(0).toUpperCase() + anchor.slice(1)} Drawer`}
            anchor={anchor as 'left' | 'right' | 'top' | 'bottom'}
          >
            <p style={{ marginTop: 0 }}>This drawer anchors to the {anchor} edge of the screen.</p>
          </Drawer>
        </div>
      ))}
    </div>
  );
}
