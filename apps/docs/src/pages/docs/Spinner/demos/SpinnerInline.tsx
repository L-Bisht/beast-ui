import { Spinner } from '@beast-ui/core';

export default function SpinnerInline() {
  return (
    <button
      disabled
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 16px',
        borderRadius: '8px',
        border: 'none',
        background: 'var(--beast-color-primary)',
        color: 'white',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'not-allowed',
        opacity: 0.8,
      }}
    >
      <Spinner size="sm" color="inherit" label="Saving" />
      Saving…
    </button>
  );
}
