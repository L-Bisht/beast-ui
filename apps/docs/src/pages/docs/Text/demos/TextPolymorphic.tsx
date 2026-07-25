import { Text } from '@beast-ui/core';

export default function TextPolymorphic() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Text as="h1" size="2xl" weight="bold">Heading 1 — as="h1"</Text>
      <Text as="h2" size="xl" weight="semibold">Heading 2 — as="h2"</Text>
      <Text as="h3" size="lg" weight="semibold">Heading 3 — as="h3"</Text>
      <Text as="span" size="sm" color="muted">Inline span — as="span"</Text>
      <Text
        as="blockquote"
        size="md"
        color="primary"
        style={{
          borderLeft: '3px solid var(--beast-color-primary)',
          paddingLeft: '16px',
          fontStyle: 'italic',
          margin: 0,
        }}
      >
        "Design is not just what it looks like, design is how it works." — Steve Jobs
      </Text>
    </div>
  );
}
