import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

interface ProgressBarProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** 0부터 100까지의 점수 */
  value: number;
}

export function ProgressBar({ value, className, ...props }: ProgressBarProps) {
  const score = Math.min(100, Math.max(0, value));
  // 시안처럼 양끝을 4씩 비워 0점과 100점에서도 매듭이 막대 끝에 걸치게 한다.
  const knotPosition = `calc(4px + (100% - 8px) * ${score / 100})`;

  return (
    <div
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={score}
      {...props}
      className={cn('relative h-2 w-full', className)}
    >
      <div className="absolute inset-x-0 top-[3px] h-0.5 rounded-full bg-border" />
      <div className="absolute top-0.5 left-0 h-1 rounded-l-full thread" style={{ width: knotPosition }} />
      <div
        className="absolute top-1/2 size-2.5 -translate-1/2 rounded-full thread-knot"
        style={{ left: knotPosition }}
      />
    </div>
  );
}
