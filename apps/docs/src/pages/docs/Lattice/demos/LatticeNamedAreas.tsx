import { Lattice } from '@beast-ui/core';

const Cell = ({ children, area }: { children: React.ReactNode; area?: string }) => (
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
      ...(area && { gridArea: area }),
    }}
  >
    {children}
  </div>
);

export default function LatticeNamedAreas() {
  return (
    <Lattice
      columns="1fr 2fr 1fr"
      rows="auto 1fr auto"
      areas={`"header header header" "nav main aside" "footer footer footer"`}
      gap={4}
      style={{ minHeight: '280px' }}
    >
      <Cell area="header">Header</Cell>
      <Cell area="nav">Nav</Cell>
      <Cell area="main">Main Content</Cell>
      <Cell area="aside">Aside</Cell>
      <Cell area="footer">Footer</Cell>
    </Lattice>
  );
}
