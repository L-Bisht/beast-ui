import { Text } from '@beast-ui/core';

export default function TextWeights() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {(['normal', 'medium', 'semibold', 'bold'] as const).map((weight) => (
        <Text key={weight} weight={weight} size="lg">
          weight="{weight}" — Typography matters.
        </Text>
      ))}
    </div>
  );
}
