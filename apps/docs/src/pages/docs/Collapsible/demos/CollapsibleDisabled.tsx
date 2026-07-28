import { Collapsible, Button, Surface } from '@beast-ui/core';

export default function CollapsibleDisabled() {
  return (
    <Collapsible 
      disabled 
      trigger={<Button disabled>Cannot Toggle</Button>}
    >
      <Surface padding="4" border style={{ marginTop: '8px' }}>
        <p style={{ margin: 0 }}>This content is trapped forever.</p>
      </Surface>
    </Collapsible>
  );
}
