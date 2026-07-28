import { Text } from '@beast-ui/core';

export default function TextTruncate() {
  return (
    <div style={{ maxWidth: '320px', border: '1px dashed var(--beast-color-border, #ccc)', padding: '16px', borderRadius: '8px' }}>
      <Text size="sm" color="muted" style={{ marginBottom: '8px' }}>Container is 320px wide:</Text>
      <Text truncate>
        This is a very long piece of text that will be truncated with an ellipsis because the container is too narrow to display it all in one line.
      </Text>
    </div>
  );
}
