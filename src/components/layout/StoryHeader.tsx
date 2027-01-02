import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

import { IconButton } from '../common/IconButton';

interface StoryHeaderProps extends Omit<ComponentProps<'header'>, 'children'> {
  /** 지금 보는 장. 1부터 센다. */
  step: number;
  /** 전체 장 수. 2 이상이어야 한다. */
  totalSteps?: number;
  onClose: () => void;
}

export function StoryHeader({ step, totalSteps = 7, onClose, className, ...props }: StoryHeaderProps) {
  // 매듭의 가운데 위치. 지름이 8이라 양끝을 4씩 비운다.
  const getKnotPosition = (knot: number) => `calc(4px + (100% - 8px) * ${(knot - 1) / (totalSteps - 1)})`;

  return (
    <header {...props} className={cn('flex w-full flex-col gap-2', className)}>
      <div aria-hidden="true" className="relative h-2">
        <div className="absolute inset-x-1 top-[3px] h-0.5 bg-border" />
        <div className="absolute top-0.5 left-0 h-1 rounded-l-full thread" style={{ width: getKnotPosition(step) }} />
        {Array.from({ length: totalSteps }, (_, index) => index + 1).map((knot) => (
          <span
            key={knot}
            className={cn(
              'absolute top-1/2 -translate-1/2 rounded-full',
              knot === step ? 'size-2.5' : 'size-2',
              knot <= step ? 'thread-knot' : 'bg-border',
            )}
            style={{ left: getKnotPosition(knot) }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="type-label-14 text-foreground tabular-nums">
          {step} / {totalSteps}
        </span>
        <IconButton icon="close" aria-label="닫기" onClick={onClose} />
      </div>
    </header>
  );
}
