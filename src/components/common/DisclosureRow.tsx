import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { ChevronDown } from 'lucide-react';

import { cn } from '~/lib/utils';

interface DisclosureRowProps extends Omit<ButtonPrimitive.Props, 'type' | 'aria-expanded' | 'children' | 'className'> {
  children: string;
  className?: string;
  isExpanded: boolean;
}

export function DisclosureRow({ children, isExpanded, className, ...props }: DisclosureRowProps) {
  return (
    <ButtonPrimitive
      {...props}
      type="button"
      aria-expanded={isExpanded}
      className={cn(
        'relative flex min-h-12 w-full items-center gap-2 text-left type-label-14 text-foreground outline-none select-none focus-visible:before:ring-3 focus-visible:before:ring-ring/50',
        'before:absolute before:-inset-x-2 before:inset-y-0 before:rounded-sm not-data-disabled:active:before:bg-surface',
        className,
      )}
    >
      <span className="relative min-w-0 flex-1 wrap-anywhere">{children}</span>
      <ChevronDown aria-hidden="true" className={cn('relative size-6 shrink-0', isExpanded && 'rotate-180')} />
    </ButtonPrimitive>
  );
}
