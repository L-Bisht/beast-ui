import { Input, Flex } from '@beast-ui/core';

export default function InputHelperError() {
  return (
    <Flex direction="column" gap="4" style={{ maxWidth: '320px', width: '100%' }}>
      <Input
        label="Username"
        placeholder="john_doe"
        helperText="Only letters, numbers, and underscores."
      />
      <Input
        label="Email"
        defaultValue="not-an-email"
        error="Please enter a valid email address."
      />
    </Flex>
  );
}
