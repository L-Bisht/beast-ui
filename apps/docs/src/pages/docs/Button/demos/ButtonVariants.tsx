import { Button, Flex } from '@beast-ui/core';

export default function ButtonVariants() {
  return (
    <Flex gap="3" wrap="wrap">
      <Button variant="solid" color="primary">Solid</Button>
      <Button variant="outlined" color="primary">Outlined</Button>
      <Button variant="soft" color="primary">Soft</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="glass" color="primary">Glass</Button>
    </Flex>
  );
}
