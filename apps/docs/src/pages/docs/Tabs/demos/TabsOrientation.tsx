import { Tabs, Card, Text } from '@beast-ui/core';

export default function TabsOrientation() {
  return (
    <div style={{ display: 'flex', height: '200px' }}>
      <Tabs defaultSelectedKey="profile" orientation="vertical" variant="outlined">
        <Tabs.List aria-label="Vertical tabs">
          <Tabs.Tab id="profile">Profile</Tabs.Tab>
          <Tabs.Tab id="settings">Settings</Tabs.Tab>
          <Tabs.Tab id="messages">Messages</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel id="profile">
          <Card style={{ height: '100%', padding: '16px' }}>
            <Text weight="semibold">Profile Panel</Text>
          </Card>
        </Tabs.Panel>
        <Tabs.Panel id="settings">
          <Card style={{ height: '100%', padding: '16px' }}>
            <Text weight="semibold">Settings Panel</Text>
          </Card>
        </Tabs.Panel>
        <Tabs.Panel id="messages">
          <Card style={{ height: '100%', padding: '16px' }}>
            <Text weight="semibold">Messages Panel</Text>
          </Card>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
