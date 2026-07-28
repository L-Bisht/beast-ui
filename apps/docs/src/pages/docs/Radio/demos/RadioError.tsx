import { RadioGroup, Radio } from '@beast-ui/core';

export default function RadioError() {
  return (
    <RadioGroup
      label="Preferred contact method"
      error="Please select a contact method to continue."
    >
      <Radio value="email" label="Email" />
      <Radio value="phone" label="Phone" />
      <Radio value="sms" label="SMS" />
    </RadioGroup>
  );
}
