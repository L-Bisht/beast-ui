import { Checkbox, Flex } from '@beast-ui/core';

export default function CheckboxBasic() {
  return (
    <Flex direction="column" gap="3">
      <Checkbox label="Accept terms and conditions" />
      <Checkbox label="Subscribe to newsletter" defaultChecked />
      <Checkbox label="Disabled option" disabled />
    </Flex>
  );
}
