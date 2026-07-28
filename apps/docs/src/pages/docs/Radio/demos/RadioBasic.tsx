import { RadioGroup, Radio } from '@beast-ui/core';

export default function RadioBasic() {
  return (
    <RadioGroup label="Notification frequency" defaultValue="daily">
      <Radio value="realtime" label="Real-time" />
      <Radio value="daily" label="Daily digest" />
      <Radio value="weekly" label="Weekly summary" />
      <Radio value="never" label="Never" disabled />
    </RadioGroup>
  );
}
