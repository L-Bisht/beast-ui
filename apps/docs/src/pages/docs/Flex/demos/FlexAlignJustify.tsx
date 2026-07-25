import { Flex } from '@beast-ui/core';

const Item = ({ children, height }: { children: React.ReactNode; height?: string }) => (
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
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height,
    }}
  >
    {children}
  </div>
);

const surfaceStyle = {
  background: 'var(--beast-color-surface-variant, #f3f4f6)',
  padding: '16px',
  borderRadius: '8px',
  height: '100px',
};

export default function FlexAlignJustify() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px', color: 'var(--beast-color-text-secondary, #666)' }}>
          justify="space-between", align="center"
        </p>
        <Flex justify="space-between" align="center" gap={3} style={surfaceStyle}>
          <Item height="40px">Short</Item>
          <Item height="70px">Tall</Item>
          <Item height="55px">Medium</Item>
        </Flex>
      </div>
      <div>
        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px', color: 'var(--beast-color-text-secondary, #666)' }}>
          justify="center", align="flex-end"
        </p>
        <Flex justify="center" align="flex-end" gap={3} style={surfaceStyle}>
          <Item height="40px">A</Item>
          <Item height="70px">B</Item>
          <Item height="55px">C</Item>
        </Flex>
      </div>
      <div>
        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px', color: 'var(--beast-color-text-secondary, #666)' }}>
          justify="flex-start", align="stretch"
        </p>
        <Flex justify="flex-start" align="stretch" gap={3} style={surfaceStyle}>
          <Item>One</Item>
          <Item>Two</Item>
          <Item>Three</Item>
        </Flex>
      </div>
    </div>
  );
}
