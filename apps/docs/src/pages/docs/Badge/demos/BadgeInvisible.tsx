import { Badge, Avatar } from '@beast-ui/core';
import { useState } from 'react';

export default function BadgeInvisible() {
  const [hidden, setHidden] = useState(false);

  return (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <Badge content={7} color="primary" invisible={hidden}>
        <Avatar fallback="JD" />
      </Badge>
      <button
        onClick={() => { setHidden((h) => !h); }}
        style={{
          padding: '6px 14px',
          borderRadius: '6px',
          border: '1px solid var(--beast-color-border, #ccc)',
          background: 'var(--beast-color-surface)',
          color: 'var(--beast-color-on-surface)',
          cursor: 'pointer',
          fontSize: '13px',
        }}
      >
        {hidden ? 'Show badge' : 'Hide badge'}
      </button>
    </div>
  );
}
