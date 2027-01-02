import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

import { Bubble, type BubbleVariant } from './Bubble';

interface MessageRowProps extends Omit<ComponentProps<'div'>, 'children'> {
  children: string;
  variant?: BubbleVariant;
}

export function MessageRow({ children, variant = 'received', className, ...props }: MessageRowProps) {
  return (
    <div {...props} className={cn('flex w-full', variant === 'sent' && 'justify-end', className)}>
      <Bubble variant={variant}>{children}</Bubble>
    </div>
  );
}
