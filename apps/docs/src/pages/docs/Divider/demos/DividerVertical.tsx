import { Divider } from '@beast-ui/core';

export default function DividerVertical() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        height: '48px',
        fontFamily: 'system-ui, sans-serif',
        fontSize: '14px',
        color: 'var(--beast-color-text, #111)',
        gap: '4px',
      }}
    >
      <span>Home</span>
      <Divider orientation="vertical" spacing={3} />
      <span>Docs</span>
      <Divider orientation="vertical" spacing={3} />
      <span>Blog</span>
      <Divider orientation="vertical" spacing={3} />
      <span>About</span>
    </div>
  );
}
