import { Switch, Flex } from '@beast-ui/core';

export default function SwitchSizes() {
  return (
    <Flex gap="5" wrap="wrap" align="center">
      <Switch label="Small" size="sm" defaultChecked />
      <Switch label="Medium" size="md" defaultChecked />
      <Switch label="Large" size="lg" defaultChecked />
    </Flex>
  );
}
