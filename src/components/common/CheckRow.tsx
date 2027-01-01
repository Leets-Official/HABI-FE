import { Check } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

interface CheckRowProps extends Omit<ComponentProps<'input'>, 'type' | 'children'> {
  children: string;
}

export function CheckRow({ children, className, ...props }: CheckRowProps) {
  return (
    <label
      className={cn(
        'relative flex min-h-12 w-full cursor-pointer items-center gap-2 type-label-16 text-foreground select-none',
        'before:absolute before:-inset-x-2 before:inset-y-0 before:rounded-sm not-has-disabled:active:before:bg-surface has-disabled:cursor-default',
        className,
      )}
    >
      <input {...props} type="checkbox" className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative flex size-6 shrink-0 items-center justify-center rounded-sm bg-check-unchecked text-primary-foreground peer-not-checked:inset-ring peer-not-checked:inset-ring-muted-foreground peer-checked:bg-primary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 [&_svg]:invisible peer-checked:[&_svg]:visible"
      >
        <Check className="size-6" />
      </span>
      <span className="relative min-w-0 flex-1 wrap-anywhere">{children}</span>
    </label>
  );
}
