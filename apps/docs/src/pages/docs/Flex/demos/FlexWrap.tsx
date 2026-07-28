import { Flex } from '@beast-ui/core';

const Item = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      background: 'var(--beast-color-primary-soft, #e6f0ff)',
      border: '1px solid var(--beast-color-primary, #007bff)',
      borderRadius: '6px',
      padding: '10px 16px',
      fontFamily: 'monospace',
      fontSize: '13px',
      fontWeight: 500,
      color: 'var(--beast-color-primary-dark, #0056b3)',
      width: '110px',
      textAlign: 'center',
    }}
  >
    {children}
  </div>
);

export default function FlexWrap() {
  return (
    <div style={{ maxWidth: '380px' }}>
      <p
        style={{
          fontFamily: 'monospace',
          fontSize: '12px',
          marginBottom: '8px',
          color: 'var(--beast-color-text-secondary, #666)',
        }}
      >
        wrap="wrap" constrained to 380px
      </p>
      <Flex wrap="wrap" gap={3}>
        {Array.from({ length: 8 }, (_, i) => (
          <Item key={i}>Item {i + 1}</Item>
        ))}
      </Flex>
    </div>
  );
}
