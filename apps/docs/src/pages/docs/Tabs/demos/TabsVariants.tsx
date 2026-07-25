import { Tabs } from '@beast-ui/core';

export default function TabsVariants() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Underline (Default)</div>
        <Tabs defaultSelectedKey="1" variant="underline">
          <Tabs.List aria-label="Underline variant">
            <Tabs.Tab id="1">First</Tabs.Tab>
            <Tabs.Tab id="2">Second</Tabs.Tab>
            <Tabs.Tab id="3">Third</Tabs.Tab>
          </Tabs.List>
        </Tabs>
      </div>

      <div>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Filled</div>
        <Tabs defaultSelectedKey="1" variant="filled">
          <Tabs.List aria-label="Filled variant">
            <Tabs.Tab id="1">First</Tabs.Tab>
            <Tabs.Tab id="2">Second</Tabs.Tab>
            <Tabs.Tab id="3">Third</Tabs.Tab>
          </Tabs.List>
        </Tabs>
      </div>

      <div>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Outlined</div>
        <Tabs defaultSelectedKey="1" variant="outlined">
          <Tabs.List aria-label="Outlined variant">
            <Tabs.Tab id="1">First</Tabs.Tab>
            <Tabs.Tab id="2">Second</Tabs.Tab>
            <Tabs.Tab id="3">Third</Tabs.Tab>
          </Tabs.List>
        </Tabs>
      </div>
    </div>
  );
}
