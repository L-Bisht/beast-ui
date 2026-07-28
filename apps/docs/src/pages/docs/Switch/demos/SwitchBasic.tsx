import { Switch, Flex } from '@beast-ui/core';

export default function SwitchBasic() {
  return (
    <Flex direction="column" gap="4">
      <Switch label="Wi-Fi" defaultChecked />
      <Switch label="Bluetooth" />
      <Switch label="Airplane Mode" disabled />
    </Flex>
  );
}
