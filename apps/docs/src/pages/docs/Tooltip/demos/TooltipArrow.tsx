import { Tooltip, Button } from '@beast-ui/core';

export default function TooltipArrow() {
  return (
    <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
      <Tooltip content="Tooltip with an arrow pointer" arrow position="top">
        <Button>Hover for Arrow</Button>
      </Tooltip>
    </div>
  );
}
