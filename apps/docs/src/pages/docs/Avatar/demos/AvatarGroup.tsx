import { Avatar } from '@beast-ui/core';

const TEAM = [
  { name: 'Alice Johnson', src: 'https://i.pravatar.cc/150?u=alice' },
  { name: 'Bob Smith', src: 'https://i.pravatar.cc/150?u=bob' },
  { name: 'Carol White', src: undefined },
  { name: 'Dave Brown', src: undefined },
  { name: 'Eve Davis', src: undefined },
];

export default function AvatarGroup() {
  return (
    <div style={{ display: 'flex' }}>
      {TEAM.map((member, i) => (
        <div
          key={member.name}
          title={member.name}
          style={{
            marginLeft: i === 0 ? 0 : '-10px',
            zIndex: TEAM.length - i,
            position: 'relative',
            border: '2px solid var(--beast-color-surface, white)',
            borderRadius: '50%',
          }}
        >
          <Avatar
            src={member.src}
            name={member.name}
            size="md"
          />
        </div>
      ))}
    </div>
  );
}
