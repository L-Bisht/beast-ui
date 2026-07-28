import { BeastProvider } from '@beast-ui/core';

export default function BeastProviderBasic() {
  return (
    <BeastProvider>
      <div style={{ padding: '16px', fontFamily: 'system-ui, sans-serif', fontSize: '14px' }}>
        Everything inside this <code>BeastProvider</code> can consume{' '}
        <code>var(--beast-*)</code> CSS tokens.
      </div>
    </BeastProvider>
  );
}
