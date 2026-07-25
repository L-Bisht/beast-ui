import { Progress } from '@beast-ui/core';
import { useState, useEffect } from 'react';

export default function ProgressAnimated() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setValue((v) => (v >= 100 ? 0 : v + 5));
    }, 300);
    return () => { clearInterval(timer); };
  }, []);

  return (
    <Progress
      value={value}
      color={value < 40 ? 'primary' : value < 80 ? 'warning' : 'success'}
      label="Auto-advancing progress"
      showValue
    />
  );
}
