import { Card, Text } from '@beast-ui/core';

export default function CardVariants() {
  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      {['elevated', 'outlined', 'glass'].map((variant) => (
        <Card key={variant} variant={variant as 'elevated' | 'outlined' | 'glass'} style={{ flex: 1, ...(variant === 'glass' ? { background: 'var(--beast-color-primary-100)' } : {}) }}>
          <Text as="h3" weight="semibold">
            {variant.charAt(0).toUpperCase() + variant.slice(1)} Card
          </Text>
          <Text size="sm" style={{ marginTop: '0.5rem' }}>
            This is a card using the {variant} variant.
          </Text>
        </Card>
      ))}
    </div>
  );
}
