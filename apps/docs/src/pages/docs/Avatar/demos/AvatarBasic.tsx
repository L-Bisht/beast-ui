import { Avatar } from '@beast-ui/core';

export default function AvatarBasic() {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Avatar src="https://i.pravatar.cc/150?u=beast-ui-user1" alt="User profile" />
      <Avatar name="Jane Doe" />
      <Avatar fallback="AB" />
      <Avatar />
    </div>
  );
}
