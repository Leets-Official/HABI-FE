import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

export type BubbleVariant = 'received' | 'sent';

const VARIANT_CLASS: Record<BubbleVariant, string> = {
  received: 'bg-surface text-foreground',
  sent: 'bg-primary text-primary-foreground',
};

interface BubbleProps extends Omit<ComponentProps<'p'>, 'children'> {
  children: string;
  variant?: BubbleVariant;
}

export function Bubble({ children, variant = 'received', className, ...props }: BubbleProps) {
  return (
    <p
      {...props}
      className={cn('w-fit max-w-full rounded-lg p-4 type-body-14 wrap-anywhere', VARIANT_CLASS[variant], className)}
    >
      {children}
    </p>
  );
}
