import { Menu, Button } from '@beast-ui/core';

export default function MenuGroups() {
  return (
    <div style={{ display: 'flex', gap: '32px' }}>
      <Menu trigger={<Button>New Document</Button>}>
        <Menu.Group title="Create">
          <Menu.Item key="text">Text Document</Menu.Item>
          <Menu.Item key="spreadsheet">Spreadsheet</Menu.Item>
          <Menu.Item key="presentation">Presentation</Menu.Item>
        </Menu.Group>
        <Menu.Group title="Templates">
          <Menu.Item key="blank">Blank Template</Menu.Item>
          <Menu.Item key="invoice">Invoice</Menu.Item>
        </Menu.Group>
      </Menu>
    </div>
  );
}
