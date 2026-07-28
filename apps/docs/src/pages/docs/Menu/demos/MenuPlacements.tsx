import { Menu, Button } from '@beast-ui/core';

export default function MenuPlacements() {
  return (
    <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
      <Menu trigger={<Button>Top</Button>} placement="top">
        <Menu.Item key="1">One</Menu.Item>
        <Menu.Item key="2">Two</Menu.Item>
      </Menu>
      
      <Menu trigger={<Button>Bottom</Button>} placement="bottom">
        <Menu.Item key="1">One</Menu.Item>
        <Menu.Item key="2">Two</Menu.Item>
      </Menu>
      
      <Menu trigger={<Button>Right</Button>} placement="right">
        <Menu.Item key="1">One</Menu.Item>
        <Menu.Item key="2">Two</Menu.Item>
      </Menu>

      <Menu trigger={<Button>Left</Button>} placement="left">
        <Menu.Item key="1">One</Menu.Item>
        <Menu.Item key="2">Two</Menu.Item>
      </Menu>
    </div>
  );
}
