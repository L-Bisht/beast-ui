import { RadioGroup, Radio } from '@beast-ui/core';

export default function RadioOrientation() {
  return (
    <RadioGroup label="Payment method" orientation="horizontal" defaultValue="card">
      <Radio value="card" label="Credit card" />
      <Radio value="paypal" label="PayPal" />
      <Radio value="crypto" label="Crypto" />
    </RadioGroup>
  );
}
