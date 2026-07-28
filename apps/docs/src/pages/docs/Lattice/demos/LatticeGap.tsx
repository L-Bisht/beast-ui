import { Lattice } from '@beast-ui/core';

const Cell = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      background: 'var(--beast-color-primary-soft, #e6f0ff)',
      border: '1px solid var(--beast-color-primary, #007bff)',
      borderRadius: '6px',
      padding: '12px',
      fontFamily: 'monospace',
      fontSize: '13px',
      fontWeight: 500,
      color: 'var(--beast-color-primary-dark, #0056b3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {children}
  </div>
);

export default function LatticeGap() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px', color: '#666' }}>
          gap={'{4}'} — uniform gap
        </p>
        <Lattice columns={4} gap={4}>
          {Array.from({ length: 8 }, (_, i) => <Cell key={i}>{i + 1}</Cell>)}
        </Lattice>
      </div>
      <div>
        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px', color: '#666' }}>
          columnGap={'{8}'} rowGap={'{2}'} — asymmetric gaps
        </p>
        <Lattice columns={4} columnGap={8} rowGap={2}>
          {Array.from({ length: 8 }, (_, i) => <Cell key={i}>{i + 1}</Cell>)}
        </Lattice>
      </div>
    </div>
  );
}
