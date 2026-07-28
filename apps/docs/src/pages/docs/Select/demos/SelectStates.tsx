import { Select, Flex } from '@beast-ui/core';

export default function SelectStates() {
  const options = [
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
  ];

  return (
    <Flex direction="column" gap="4" style={{ width: '100%', maxWidth: '300px' }}>
      <Select 
        label="Disabled Select"
        options={options}
        disabled
      />
      <Select 
        label="Select with Error"
        options={options}
        error="Please select an option to continue."
      />
    </Flex>
  );
}
