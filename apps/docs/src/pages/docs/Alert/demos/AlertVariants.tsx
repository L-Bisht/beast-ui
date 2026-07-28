import { Alert } from '@beast-ui/core';

export default function AlertVariants() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {['solid', 'outlined', 'soft', 'glass'].map((variant) => (
        <Alert 
          key={variant} 
          variant={variant as 'solid' | 'outlined' | 'soft' | 'glass'} 
          severity="info" 
          title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} Variant`}
        >
          This is an alert with the {variant} variant to match your UI's aesthetic.
        </Alert>
      ))}
    </div>
  );
}
