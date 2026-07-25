import { Input, Flex } from '@beast-ui/core';

export default function InputBasic() {
  return (
    <Flex direction="column" gap="4" style={{ maxWidth: '320px', width: '100%' }}>
      <Input label="Email address" placeholder="you@example.com" type="email" />
      <Input label="Password" placeholder="••••••••" type="password" />
    </Flex>
  );
}
