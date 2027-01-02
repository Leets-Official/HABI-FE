import { BookOpen, House, type LucideIcon, User } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Link } from 'react-router';

import { cn } from '~/lib/utils';

export type TabBarTab = 'home' | 'premium' | 'my';

const TABS: { id: TabBarTab; label: string; to: string; icon: LucideIcon }[] = [
  { id: 'home', label: '홈', to: '/', icon: House },
  { id: 'premium', label: '심층풀이', to: '/premium', icon: BookOpen },
  { id: 'my', label: 'MY', to: '/my', icon: User },
];

interface TabBarProps extends Omit<ComponentProps<'nav'>, 'children'> {
  active: TabBarTab;
}

export function TabBar({ active, className, ...props }: TabBarProps) {
  return (
    <nav
      aria-label="하단 메뉴"
      {...props}
      className={cn('flex h-16 w-full rounded-lg bg-background px-4 shadow-tab-bar', className)}
    >
      {TABS.map(({ id, label, to, icon: Icon }) => {
        const isActive = id === active;

        return (
          <Link
            key={id}
            to={to}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'flex flex-1 flex-col items-center justify-center rounded-sm outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50',
              isActive ? 'type-caption-12-medium text-primary' : 'type-caption-12 text-muted-foreground',
            )}
          >
            {/* 안쪽 선이 가려지지 않게 불투명한 accent 대신 비슷한 색을 옅게 채운다. */}
            <Icon aria-hidden="true" className={cn('size-6', isActive && 'fill-primary/6')} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
