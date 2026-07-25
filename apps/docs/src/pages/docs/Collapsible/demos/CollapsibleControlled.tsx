import { useState } from 'react';
import { Collapsible, Button, Surface } from '@beast-ui/core';

export default function CollapsibleControlled() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div style={{ width: '300px' }}>
      <Collapsible 
        open={isOpen} 
        onOpenChange={setIsOpen}
        trigger={<Button fullWidth variant={isOpen ? 'soft' : 'solid'}>{isOpen ? 'Close' : 'Open'} Settings</Button>}
      >
        <Surface padding="4" border style={{ marginTop: '8px' }}>
          <p style={{ margin: 0 }}>You have opened the settings panel.</p>
        </Surface>
      </Collapsible>
    </div>
  );
}
