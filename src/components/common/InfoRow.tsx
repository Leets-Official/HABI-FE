import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

interface InfoRowProps extends Omit<ComponentProps<'div'>, 'children'> {
  label: string;
  value: string;
}

export function InfoRow({ label, value, className, ...props }: InfoRowProps) {
  return (
    <div {...props} className={cn('flex w-full gap-4', className)}>
      <span className="w-22 shrink-0 type-body-14 wrap-anywhere text-muted-foreground">{label}</span>
      <span className="min-w-0 flex-1 type-label-14 wrap-anywhere text-foreground">{value}</span>
    </div>
  );
}
