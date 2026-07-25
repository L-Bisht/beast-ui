import { Frame } from '@beast-ui/core';

const boxStyle = {
  background: 'var(--beast-color-primary-soft, #e6f0ff)',
  border: '1px dashed var(--beast-color-primary, #007bff)',
  borderRadius: '6px',
  padding: '12px 16px',
  fontFamily: 'monospace',
  fontSize: '13px',
  color: 'var(--beast-color-primary-dark, #0056b3)',
};

const wrapperStyle = {
  background: 'var(--beast-color-surface-variant, #f3f4f6)',
  padding: '12px',
  borderRadius: '8px',
};

export default function FramePolymorphic() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={wrapperStyle}>
        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px', color: '#666' }}>as="section"</p>
        <Frame as="section" padding={3} style={boxStyle}>
          Rendered as &lt;section&gt;
        </Frame>
      </div>
      <div style={wrapperStyle}>
        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px', color: '#666' }}>as="article"</p>
        <Frame as="article" padding={3} style={boxStyle}>
          Rendered as &lt;article&gt;
        </Frame>
      </div>
      <div style={wrapperStyle}>
        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginBottom: '8px', color: '#666' }}>as="main"</p>
        <Frame as="main" padding={3} style={boxStyle}>
          Rendered as &lt;main&gt;
        </Frame>
      </div>
    </div>
  );
}
