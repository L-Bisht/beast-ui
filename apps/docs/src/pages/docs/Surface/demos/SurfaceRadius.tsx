import { Surface } from '@beast-ui/core';

export default function SurfaceRadius() {
  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      {['none', 'sm', 'md', 'lg', 'full'].map((radius) => (
        <Surface
          key={radius}
          elevation={1}
          radius={radius as 'none' | 'sm' | 'md' | 'lg' | 'full'}
          padding="4"
          style={{ width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
        >
          {radius}
        </Surface>
      ))}
    </div>
  );
}
