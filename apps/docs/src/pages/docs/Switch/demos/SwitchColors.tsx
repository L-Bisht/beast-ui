import { Switch, Flex } from '@beast-ui/core';

export default function SwitchColors() {
  return (
    <Flex gap="5" wrap="wrap">
      <Switch label="Primary" color="primary" defaultChecked />
      <Switch label="Success" color="success" defaultChecked />
    </Flex>
  );
}
