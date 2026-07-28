import { Frame } from '@beast-ui/core';

export default function FrameGlass() {
  return (
    <div
      style={{
        padding: '32px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '12px',
        display: 'flex',
        gap: '16px',
        flexWrap: 'wrap',
      }}
    >
      <Frame
        variant="glass"
        padding={4}
        style={{
          border: '1px solid rgba(255, 255, 255, 0.35)',
          borderRadius: '10px',
          color: '#fff',
          fontFamily: 'system-ui, sans-serif',
          fontSize: '14px',
          minWidth: '160px',
        }}
      >
        <strong>Default glass</strong>
        <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '12px' }}>
          variant="glass"
        </p>
      </Frame>

      <Frame
        variant="glass"
        padding={4}
        glaze={{ frost: 'lg', tint: 'light' }}
        style={{
          border: '1px solid rgba(255, 255, 255, 0.35)',
          borderRadius: '10px',
          color: '#fff',
          fontFamily: 'system-ui, sans-serif',
          fontSize: '14px',
          minWidth: '160px',
        }}
      >
        <strong>Heavy frost</strong>
        <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '12px' }}>
          glaze=&#123;&#123; frost: 'lg', tint: 'light' &#125;&#125;
        </p>
      </Frame>
    </div>
  );
}
