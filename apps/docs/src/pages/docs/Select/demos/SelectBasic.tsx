import { Select, Flex } from '@beast-ui/core';

export default function SelectBasic() {
  const options = [
    { value: 'us', label: 'United States' },
    { value: 'ca', label: 'Canada' },
    { value: 'mx', label: 'Mexico' },
    { value: 'gb', label: 'United Kingdom' },
  ];

  return (
    <Flex direction="column" gap="4" style={{ width: '100%', maxWidth: '300px' }}>
      <Select 
        label="Country"
        options={options}
        placeholder="Select a country"
      />
    </Flex>
  );
}
