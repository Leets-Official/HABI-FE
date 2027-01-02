import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

import { Button } from './Button';

export type StoryNavDirection = 'previous' | 'next';

interface StoryNavProps extends Omit<ComponentProps<typeof Button>, 'children' | 'variant' | 'size' | 'className'> {
  direction: StoryNavDirection;
  className?: string;
}

export function StoryNav({ direction, className, ...props }: StoryNavProps) {
  const isNext = direction === 'next';

  return (
    <Button
      variant={isNext ? 'default' : 'ghost'}
      size="icon-lg"
      aria-label={isNext ? '다음' : '이전'}
      {...props}
      className={cn(
        'rounded-full',
        !isNext && 'text-foreground not-data-disabled:active:bg-secondary-pressed',
        className,
      )}
    >
      {isNext ? <ChevronRight aria-hidden="true" /> : <ChevronLeft aria-hidden="true" />}
    </Button>
  );
}
