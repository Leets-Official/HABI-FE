import { ChevronRight } from 'lucide-react';
import { Link, type LinkProps } from 'react-router';

import { cn } from '~/lib/utils';

interface ContentRowProps extends Omit<LinkProps, 'children' | 'title'> {
  imageSrc: string;
  title: string;
  description: string;
  /** `1,000원`처럼 화면에 보일 글자 그대로 넘긴다. */
  price?: string;
  hasChevron?: boolean;
}

export function ContentRow({
  imageSrc,
  title,
  description,
  price,
  hasChevron = false,
  className,
  ...props
}: ContentRowProps) {
  return (
    <Link
      {...props}
      className={cn(
        'relative flex w-full items-center gap-4 text-foreground outline-none select-none focus-visible:before:ring-3 focus-visible:before:ring-ring/50',
        'before:absolute before:-inset-2 before:rounded-sm active:before:bg-surface',
        className,
      )}
    >
      <img src={imageSrc} alt="" className="relative size-16 shrink-0 rounded-sm object-cover" />
      <span className="relative flex min-w-0 flex-1 flex-col wrap-anywhere">
        <span className="type-label-16">{title}</span>
        <span className="type-body-14 text-muted-foreground">{description}</span>
      </span>
      {price && <span className="relative shrink-0 type-label-14">{price}</span>}
      {hasChevron && <ChevronRight aria-hidden="true" className="relative size-6 shrink-0 text-muted-foreground" />}
    </Link>
  );
}
