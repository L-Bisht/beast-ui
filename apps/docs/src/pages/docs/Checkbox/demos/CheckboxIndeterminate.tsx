import { Checkbox, Flex } from '@beast-ui/core';

export default function CheckboxIndeterminate() {
  return (
    <Flex direction="column" gap="3">
      <Checkbox label="Select all (indeterminate)" indeterminate />
      <Checkbox label="Select all (checked)" defaultChecked />
      <Checkbox label="Validation error" error="This field is required." />
    </Flex>
  );
}
