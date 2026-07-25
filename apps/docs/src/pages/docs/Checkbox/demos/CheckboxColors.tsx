import { Checkbox, Flex } from '@beast-ui/core';

export default function CheckboxColors() {
  return (
    <Flex gap="4" wrap="wrap">
      <Checkbox label="Primary" color="primary" defaultChecked />
      <Checkbox label="Danger" color="danger" defaultChecked />
      <Checkbox label="Success" color="success" defaultChecked />
    </Flex>
  );
}
