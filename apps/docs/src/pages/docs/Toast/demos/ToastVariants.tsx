import { useToast, Button } from '@beast-ui/core';

export default function ToastVariants() {
  const toast = useToast();

  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {['solid', 'outlined', 'soft', 'glass'].map((variant) => (
        <Button 
          key={variant} 
          onClick={() => toast.info(`Toast using the ${variant} variant`, { variant: variant as 'solid' | 'outlined' | 'soft' | 'glass' })}
        >
          {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </Button>
      ))}
    </div>
  );
}
