import { useState } from 'react';
import { Tabs, Text } from '@beast-ui/core';

export default function TabsControlled() {
  const [selected, setSelected] = useState<string>('tab1');

  return (
    <div>
      <div style={{ marginBottom: '16px' }}>
        <Text>Currently Selected: <strong>{selected}</strong></Text>
      </div>
      <Tabs selectedKey={selected} onSelectionChange={setSelected}>
        <Tabs.List aria-label="Controlled Tabs">
          <Tabs.Tab id="tab1">Tab 1</Tabs.Tab>
          <Tabs.Tab id="tab2">Tab 2</Tabs.Tab>
          <Tabs.Tab id="tab3">Tab 3</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel id="tab1">Content for Tab 1</Tabs.Panel>
        <Tabs.Panel id="tab2">Content for Tab 2</Tabs.Panel>
        <Tabs.Panel id="tab3">Content for Tab 3</Tabs.Panel>
      </Tabs>
    </div>
  );
}
