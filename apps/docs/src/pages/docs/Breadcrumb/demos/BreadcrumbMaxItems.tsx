import { Breadcrumb } from '@beast-ui/core';

export default function BreadcrumbMaxItems() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Max Items = 3</div>
        <Breadcrumb maxItems={3}>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/store">Store</Breadcrumb.Item>
          <Breadcrumb.Item href="/store/electronics">Electronics</Breadcrumb.Item>
          <Breadcrumb.Item href="/store/electronics/phones">Phones</Breadcrumb.Item>
          <Breadcrumb.Item>Smartphones</Breadcrumb.Item>
        </Breadcrumb>
      </div>

      <div>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Max Items = 4</div>
        <Breadcrumb maxItems={4}>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/store">Store</Breadcrumb.Item>
          <Breadcrumb.Item href="/store/electronics">Electronics</Breadcrumb.Item>
          <Breadcrumb.Item href="/store/electronics/phones">Phones</Breadcrumb.Item>
          <Breadcrumb.Item>Smartphones</Breadcrumb.Item>
        </Breadcrumb>
      </div>
    </div>
  );
}
