import { Avatar } from '@beast-ui/core';

export default function AvatarFallback() {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      {/* name prop auto-generates initials */}
      <Avatar name="Alice Johnson" />
      <Avatar name="Bob" />
      <Avatar name="Charlie Brown Davis" />
      {/* explicit fallback string */}
      <Avatar fallback="XY" />
      {/* no src, no name, no fallback → default person icon */}
      <Avatar />
    </div>
  );
}
