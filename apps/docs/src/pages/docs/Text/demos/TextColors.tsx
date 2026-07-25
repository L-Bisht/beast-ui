import { Text } from '@beast-ui/core';

const COLORS = [
  'primary',
  'secondary',
  'danger',
  'warning',
  'success',
  'info',
  'on-surface',
  'muted',
] as const;

export default function TextColors() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {COLORS.map((color) => (
        <Text key={color} color={color} weight="medium">
          color="{color}" — Semantic color mapping
        </Text>
      ))}
    </div>
  );
}
