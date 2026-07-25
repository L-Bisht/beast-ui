import { Lattice } from '@beast-ui/core';

const Cell = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      background: 'var(--beast-color-primary-soft, #e6f0ff)',
      border: '1px solid var(--beast-color-primary, #007bff)',
      borderRadius: '6px',
      padding: '16px',
      fontFamily: 'system-ui, sans-serif',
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

export default function LatticeBasic() {
  return (
    <Lattice columns={3} gap={4}>
      {Array.from({ length: 6 }, (_, i) => (
        <Cell key={i}>Cell {i + 1}</Cell>
      ))}
    </Lattice>
  );
}
