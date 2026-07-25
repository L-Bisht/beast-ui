import { Tag } from '@beast-ui/core';
import { useState } from 'react';

const INITIAL_TAGS = [
  { id: 1, label: 'React', color: 'primary' as const },
  { id: 2, label: 'TypeScript', color: 'info' as const },
  { id: 3, label: 'Design System', color: 'success' as const },
  { id: 4, label: 'CSS Tokens', color: 'warning' as const },
];

export default function TagDeletable() {
  const [tags, setTags] = useState(INITIAL_TAGS);

  const remove = (id: number) => {
    setTags((prev) => prev.filter((t) => t.id !== id));
  };

  if (tags.length === 0) {
    return (
      <span style={{ color: 'var(--beast-color-muted)', fontSize: '14px' }}>
        All tags removed. Refresh to reset.
      </span>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {tags.map((tag) => (
        <Tag
          key={tag.id}
          color={tag.color}
          variant="soft"
          onDelete={() => { remove(tag.id); }}
        >
          {tag.label}
        </Tag>
      ))}
    </div>
  );
}
