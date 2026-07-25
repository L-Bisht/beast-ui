import { Breadcrumb } from '@beast-ui/core';

export default function BreadcrumbSeparators() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Slash Separator</div>
        <Breadcrumb separator="/">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/products">Products</Breadcrumb.Item>
          <Breadcrumb.Item>Shoes</Breadcrumb.Item>
        </Breadcrumb>
      </div>
      <div>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Arrow Separator</div>
        <Breadcrumb separator="→">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/docs">Docs</Breadcrumb.Item>
          <Breadcrumb.Item>API</Breadcrumb.Item>
        </Breadcrumb>
      </div>
      <div>
        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Dash Separator</div>
        <Breadcrumb separator={<span style={{ color: 'var(--beast-color-red-500)' }}>-</span>}>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/blog">Blog</Breadcrumb.Item>
          <Breadcrumb.Item>Article</Breadcrumb.Item>
        </Breadcrumb>
      </div>
    </div>
  );
}
