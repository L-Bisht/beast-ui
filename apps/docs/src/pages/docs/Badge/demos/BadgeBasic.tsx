import { Badge, Avatar } from '@beast-ui/core';

export default function BadgeBasic() {
  return (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <Badge content={3}>
        <Avatar fallback="JD" />
      </Badge>
      <Badge content="!" color="danger">
        <Avatar fallback="AB" />
      </Badge>
      <Badge variant="dot" color="success">
        <Avatar fallback="CD" />
      </Badge>
    </div>
  );
}
