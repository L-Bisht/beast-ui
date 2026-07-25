import { Container } from '@beast-ui/core';

const Content = ({ label }: { label: string }) => (
  <div
    style={{
      background: 'var(--beast-color-primary-soft, #e6f0ff)',
      border: '1px dashed var(--beast-color-primary, #007bff)',
      borderRadius: '6px',
      padding: '16px',
      fontFamily: 'monospace',
      fontSize: '13px',
      color: 'var(--beast-color-primary-dark, #0056b3)',
      textAlign: 'center',
    }}
  >
    {label}
  </div>
);

export default function ContainerBasic() {
  return (
    <Container maxWidth="lg">
      <Content label='maxWidth="lg" — auto-centered with default horizontal padding' />
    </Container>
  );
}
