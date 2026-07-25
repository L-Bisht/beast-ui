import { Button, Flex } from '@beast-ui/core';

export default function ButtonStates() {
  return (
    <Flex gap="3" wrap="wrap">
      <Button variant="solid" color="primary" loading>Saving…</Button>
      <Button variant="solid" color="primary" disabled>Disabled</Button>
      <Button variant="solid" color="primary" fullWidth>Full Width</Button>
    </Flex>
  );
}
