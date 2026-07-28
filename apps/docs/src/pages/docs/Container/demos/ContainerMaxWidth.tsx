import { Container } from '@beast-ui/core';

const Content = ({ label }: { label: string }) => (
  <div
    style={{
      background: 'var(--beast-color-primary-soft, #e6f0ff)',
      border: '1px dashed var(--beast-color-primary, #007bff)',
      borderRadius: '6px',
      padding: '12px',
      fontFamily: 'monospace',
      fontSize: '13px',
      color: 'var(--beast-color-primary-dark, #0056b3)',
      textAlign: 'center',
    }}
  >
    {label}
  </div>
);

export default function ContainerMaxWidth() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        background: 'var(--beast-color-surface-variant, #f3f4f6)',
        padding: '16px 0',
        borderRadius: '8px',
      }}
    >
      {(['sm', 'md', 'lg', 'xl', 'full'] as const).map((size) => (
        <Container key={size} maxWidth={size}>
          <Content label={`maxWidth="${size}"`} />
        </Container>
      ))}
    </div>
  );
}
