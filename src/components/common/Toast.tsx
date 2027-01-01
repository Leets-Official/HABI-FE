import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

interface ToastProps extends ComponentProps<'div'> {
  message: string;
}

export function Toast({ message, className, ...props }: ToastProps) {
  return (
    <div
      {...props}
      role="status"
      className={cn(
        'pointer-events-none mx-auto w-full max-w-80 rounded-lg bg-foreground p-4 type-body-14 wrap-anywhere text-primary-foreground empty:hidden',
        className,
      )}
    >
      {message}
    </div>
  );
}
