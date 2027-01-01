import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

import { Skeleton } from './Skeleton';

interface SkeletonRowProps extends ComponentProps<'div'> {
  children?: never;
}

export function SkeletonRow({ className, ...props }: SkeletonRowProps) {
  return (
    <div {...props} aria-hidden="true" className={cn('flex w-full items-center gap-4', className)}>
      <Skeleton variant="box" className="size-16 shrink-0" />
      <div className="flex w-40 min-w-0 flex-col gap-2">
        <Skeleton className="w-28 max-w-full" />
        <Skeleton className="w-full" />
      </div>
    </div>
  );
}
