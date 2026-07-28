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

export default function ContainerPadding() {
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
      {([1, 3, 6, 10] as const).map((p) => (
        <Container key={p} maxWidth="md" padding={p}>
          <Content label={`padding={${p}} — scale token var(--beast-space-${p})`} />
        </Container>
      ))}
    </div>
  );
}
