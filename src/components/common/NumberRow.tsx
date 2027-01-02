import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

interface NumberRowProps extends Omit<ComponentProps<'div'>, 'children'> {
  children: string;
  number: number;
}

export function NumberRow({ children, number, className, ...props }: NumberRowProps) {
  return (
    <div {...props} className={cn('flex w-full gap-2', className)}>
      <span className="min-w-4 shrink-0 type-label-16 text-picture-point tabular-nums">{number}</span>
      <span className="min-w-0 flex-1 type-body-16 wrap-anywhere text-foreground">{children}</span>
    </div>
  );
}
