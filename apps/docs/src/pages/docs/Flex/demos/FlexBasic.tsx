import { Flex } from '@beast-ui/core';

const Item = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      background: 'var(--beast-color-primary-soft, #e6f0ff)',
      border: '1px solid var(--beast-color-primary, #007bff)',
      borderRadius: '6px',
      padding: '10px 16px',
      fontFamily: 'system-ui, sans-serif',
      fontSize: '13px',
      fontWeight: 500,
      color: 'var(--beast-color-primary-dark, #0056b3)',
    }}
  >
    {children}
  </div>
);

export default function FlexBasic() {
  return (
    <Flex gap={3}>
      <Item>One</Item>
      <Item>Two</Item>
      <Item>Three</Item>
    </Flex>
  );
}
