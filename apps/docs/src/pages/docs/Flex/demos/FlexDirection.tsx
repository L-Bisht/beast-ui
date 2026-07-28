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
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {children}
  </div>
);

export default function FlexDirection() {
  const directions = ['row', 'column', 'row-reverse', 'column-reverse'] as const;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {directions.map((dir) => (
        <div key={dir}>
          <p
            style={{
              fontFamily: 'monospace',
              fontSize: '12px',
              marginBottom: '8px',
              color: 'var(--beast-color-text-secondary, #666)',
            }}
          >
            direction="{dir}"
          </p>
          <Flex
            direction={dir}
            gap={3}
            style={{
              border: '1px dashed var(--beast-color-border, #ddd)',
              padding: '12px',
              borderRadius: '8px',
            }}
          >
            <Item>A</Item>
            <Item>B</Item>
            <Item>C</Item>
          </Flex>
        </div>
      ))}
    </div>
  );
}
