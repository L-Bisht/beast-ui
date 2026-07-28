import { Tooltip, Button } from '@beast-ui/core';

export default function TooltipPositions() {
  return (
    <div style={{ display: 'flex', gap: '1rem', padding: '3rem', justifyContent: 'center' }}>
      {['top', 'bottom', 'left', 'right'].map((pos) => (
        <Tooltip key={pos} content={`Tooltip on the ${pos}`} position={pos as 'top' | 'bottom' | 'left' | 'right'}>
          <Button>{pos.charAt(0).toUpperCase() + pos.slice(1)}</Button>
        </Tooltip>
      ))}
    </div>
  );
}
