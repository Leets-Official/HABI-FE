import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

export type ThreadStepState = 'done' | 'current' | 'upcoming';

const KNOT_CLASS: Record<ThreadStepState, string> = {
  done: 'thread-knot',
  current: 'bg-knot',
  upcoming: 'bg-knot',
};

interface ThreadStepProps extends Omit<ComponentProps<'div'>, 'children'> {
  children: string;
  state?: ThreadStepState;
}

export function ThreadStep({ children, state = 'upcoming', className, ...props }: ThreadStepProps) {
  const isCurrent = state === 'current';

  return (
    <div {...props} aria-current={isCurrent ? 'step' : undefined} className={cn('flex w-full gap-2', className)}>
      <span aria-hidden="true" className="flex size-6 shrink-0 items-center pl-0.5">
        <span className={cn('size-3 rounded-full', KNOT_CLASS[state])} />
      </span>
      <span
        className={cn('min-w-0 flex-1 wrap-anywhere text-foreground', isCurrent ? 'type-label-16' : 'type-body-16')}
      >
        {children}
      </span>
    </div>
  );
}
