import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

type SkeletonVariant = 'line' | 'box' | 'circle';

const VARIANT_CLASS: Record<SkeletonVariant, string> = {
  line: 'h-4 w-40 rounded-sm',
  box: 'h-[72px] w-[109px] rounded-lg',
  circle: 'size-14 rounded-full',
};

interface SkeletonProps extends Omit<ComponentProps<'div'>, 'children'> {
  variant?: SkeletonVariant;
}

export function Skeleton({ variant = 'line', className, ...props }: SkeletonProps) {
  return <div {...props} aria-hidden="true" className={cn('bg-skeleton', VARIANT_CLASS[variant], className)} />;
}
