import { Frame } from '@beast-ui/core';

export default function FrameBasic() {
  return (
    <Frame
      padding={4}
      style={{
        background: 'var(--beast-color-surface-variant, #f3f4f6)',
        borderRadius: '8px',
        fontFamily: 'system-ui, sans-serif',
        fontSize: '14px',
        color: 'var(--beast-color-text, #111)',
      }}
    >
      A <code>Frame</code> with <code>padding={'{4}'}</code> — resolves to{' '}
      <code>var(--beast-space-4)</code>.
    </Frame>
  );
}
