import { Card, Text } from '@beast-ui/core';

export default function CardClickable() {
  return (
    <div style={{ maxWidth: '300px' }}>
      <Card clickable onClick={() => alert('Card clicked!')}>
        <Text weight="semibold">Interactive Card</Text>
        <Text size="sm" style={{ marginTop: '0.5rem' }}>
          Hover over me to see the interaction state, and click me to trigger an action.
        </Text>
      </Card>
    </div>
  );
}
