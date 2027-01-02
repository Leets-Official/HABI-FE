import { ChevronRight, type LucideIcon } from 'lucide-react';
import { Link, type LinkProps } from 'react-router';

import { cn } from '~/lib/utils';

interface ListRowProps extends Omit<LinkProps, 'children'> {
  children: string;
  icon?: LucideIcon;
}

export function ListRow({ children, icon: Icon, className, ...props }: ListRowProps) {
  return (
    <Link
      {...props}
      className={cn(
        'relative flex min-h-14 w-full items-center gap-4 type-body-16 text-foreground outline-none select-none focus-visible:before:ring-3 focus-visible:before:ring-ring/50',
        'before:absolute before:-inset-x-2 before:inset-y-0 before:rounded-sm active:before:bg-surface',
        className,
      )}
    >
      {Icon && <Icon aria-hidden="true" className="relative size-6 shrink-0" />}
      <span className="relative min-w-0 flex-1 wrap-anywhere">{children}</span>
      <ChevronRight aria-hidden="true" className="relative size-6 shrink-0 text-muted-foreground" />
    </Link>
  );
}
