import { Input, Flex } from '@beast-ui/core';

export default function InputVariants() {
  return (
    <Flex direction="column" gap="4" style={{ maxWidth: '320px', width: '100%' }}>
      <Input variant="outlined" label="Outlined" placeholder="Default style" />
      <Input variant="filled" label="Filled" placeholder="Filled background" />
      <Input variant="glass" label="Glass" placeholder="Glassmorphism style" />
    </Flex>
  );
}
