import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

import { ProgressBar } from './ProgressBar';

interface BarRowProps extends Omit<ComponentProps<'div'>, 'children'> {
  label: string;
  /** 0부터 100까지의 점수 */
  value: number;
}

export function BarRow({ label, value, className, ...props }: BarRowProps) {
  return (
    <div {...props} className={cn('flex w-full items-center gap-4', className)}>
      <span className="w-24 shrink-0 type-body-14 wrap-anywhere text-muted-foreground">{label}</span>
      {/* 이름과 숫자를 글자로 읽어 주므로 막대는 화면 낭독기에서 뺀다. */}
      <ProgressBar value={value} aria-hidden="true" className="min-w-0 flex-1" />
      <span className="w-12 shrink-0 text-right type-label-14 text-foreground tabular-nums">{value}</span>
    </div>
  );
}
