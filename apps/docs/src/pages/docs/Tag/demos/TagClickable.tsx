import { Tag } from '@beast-ui/core';
import { useState } from 'react';

const FILTER_OPTIONS = [
  { label: 'All', color: 'primary' as const },
  { label: 'Active', color: 'success' as const },
  { label: 'Pending', color: 'warning' as const },
  { label: 'Archived', color: 'danger' as const },
];

export default function TagClickable() {
  const [selected, setSelected] = useState('All');

  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {FILTER_OPTIONS.map(({ label, color }) => (
        <Tag
          key={label}
          color={color}
          variant={selected === label ? 'filled' : 'outlined'}
          clickable
          onClick={() => { setSelected(label); }}
        >
          {label}
        </Tag>
      ))}
    </div>
  );
}
