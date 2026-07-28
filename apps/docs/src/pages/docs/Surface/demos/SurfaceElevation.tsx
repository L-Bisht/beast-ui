import { Surface } from '@beast-ui/core';

export default function SurfaceElevation() {
  return (
    <div style={{ display: 'flex', gap: '1rem', padding: '2rem', background: 'var(--beast-color-gray-100)' }}>
      {[0, 1, 2, 3, 4].map((elevation) => (
        <Surface
          key={elevation}
          elevation={elevation as 0 | 1 | 2 | 3 | 4}
          padding="4"
          radius="md"
          style={{ width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          Level {elevation}
        </Surface>
      ))}
    </div>
  );
}
