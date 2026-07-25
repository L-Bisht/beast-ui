import { Spinner } from '@beast-ui/core';

export default function SpinnerBasic() {
  return (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Spinner color="primary" />
      <Spinner color="on-surface" />
    </div>
  );
}
