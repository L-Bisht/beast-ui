import { Button, Flex } from '@beast-ui/core';

export default function ButtonColors() {
  return (
    <Flex gap="3" wrap="wrap">
      <Button variant="solid" color="default">Default</Button>
      <Button variant="solid" color="primary">Primary</Button>
      <Button variant="solid" color="danger">Danger</Button>
      <Button variant="solid" color="warning">Warning</Button>
      <Button variant="solid" color="success">Success</Button>
    </Flex>
  );
}
