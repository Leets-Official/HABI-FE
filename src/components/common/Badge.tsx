import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

interface BadgeProps extends Omit<ComponentProps<'span'>, 'children'> {
  children: string;
}

export function Badge({ children, className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        'inline-flex h-6 items-center rounded-sm bg-badge px-2 type-caption-12-medium whitespace-nowrap text-foreground',
        className,
      )}
    >
      {children}
    </span>
  );
}
