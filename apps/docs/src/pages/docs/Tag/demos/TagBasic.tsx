import { Tag } from '@beast-ui/core';

export default function TagBasic() {
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Tag>Feature</Tag>
      <Tag color="success">Completed</Tag>
      <Tag color="warning">In Progress</Tag>
      <Tag color="danger">Blocked</Tag>
    </div>
  );
}
