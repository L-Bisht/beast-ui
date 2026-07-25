import { Text } from '@beast-ui/core';

export default function TextBasic() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Text size="lg" weight="semibold">Welcome to Beast UI</Text>
      <Text color="muted">
        A flexible text primitive that maps to any HTML element with full size, weight, color, and alignment control via design tokens.
      </Text>
    </div>
  );
}
