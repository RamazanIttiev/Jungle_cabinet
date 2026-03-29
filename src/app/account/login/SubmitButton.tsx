'use client';

import { Button } from '@mantine/core';
import { useFormStatus } from 'react-dom';

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();

  return (
    <Button fullWidth type='submit' loading={pending}>
      {children}
    </Button>
  );
}
