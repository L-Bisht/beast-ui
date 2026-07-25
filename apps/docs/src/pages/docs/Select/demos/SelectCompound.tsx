import { Select, Flex } from '@beast-ui/core';

export default function SelectCompound() {
  return (
    <Flex direction="column" gap="4" style={{ width: '100%', maxWidth: '300px' }}>
      <Select.Root label="Fruit">
        <Select.Trigger>
          <Select.Value placeholder="Select a fruit" />
        </Select.Trigger>
        <Select.Content>
          <Select.Group label="Citrus">
            <Select.Item value="orange">Orange</Select.Item>
            <Select.Item value="lemon">Lemon</Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Group label="Berries">
            <Select.Item value="strawberry">Strawberry</Select.Item>
            <Select.Item value="blueberry">Blueberry</Select.Item>
          </Select.Group>
        </Select.Content>
      </Select.Root>
    </Flex>
  );
}
