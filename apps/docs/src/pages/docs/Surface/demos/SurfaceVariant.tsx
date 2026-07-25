import { Surface } from '@beast-ui/core';

export default function SurfaceVariant() {
  return (
    <div style={{ 
      display: 'flex', 
      gap: '1rem', 
      padding: '2rem', 
      background: 'linear-gradient(45deg, var(--beast-color-primary-400), var(--beast-color-secondary-400))',
      borderRadius: 'var(--beast-radius-md)'
    }}>
      <Surface
        variant="solid"
        padding="6"
        radius="lg"
      >
        Solid Surface
      </Surface>
      <Surface
        variant="glass"
        glaze={{ frost: 'md', tint: 'light' }}
        padding="6"
        radius="lg"
        border
      >
        Glass Surface
      </Surface>
    </div>
  );
}
