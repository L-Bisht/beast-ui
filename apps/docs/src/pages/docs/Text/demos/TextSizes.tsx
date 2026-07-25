import { Text } from '@beast-ui/core';

export default function TextSizes() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {(['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const).map((size) => (
        <Text key={size} size={size}>
          size="{size}" — The quick brown fox jumps over the lazy dog.
        </Text>
      ))}
    </div>
  );
}
