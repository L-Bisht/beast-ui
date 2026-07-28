import { Tag } from '@beast-ui/core';

const VARIANTS = ['filled', 'outlined', 'soft', 'glass'] as const;

export default function TagVariants() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {VARIANTS.map((variant) => (
        <div key={variant} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ width: '72px', fontSize: '12px', color: 'var(--beast-color-muted)', fontFamily: 'monospace' }}>
            {variant}
          </span>
          {(['primary', 'danger', 'warning', 'success', 'info'] as const).map((color) => (
            <Tag key={color} variant={variant} color={color}>
              {color}
            </Tag>
          ))}
        </div>
      ))}
    </div>
  );
}
