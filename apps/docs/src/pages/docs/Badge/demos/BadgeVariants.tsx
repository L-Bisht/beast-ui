import { Badge, Avatar } from '@beast-ui/core';

const VARIANTS = ['solid', 'outlined', 'soft', 'dot', 'glass'] as const;

export default function BadgeVariants() {
  return (
    <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'center' }}>
      {VARIANTS.map((variant) => (
        <div key={variant} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <Badge content={variant === 'dot' ? undefined : '3'} variant={variant} color="primary">
            <Avatar fallback="JD" />
          </Badge>
          <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--beast-color-muted)' }}>
            {variant}
          </span>
        </div>
      ))}
    </div>
  );
}
