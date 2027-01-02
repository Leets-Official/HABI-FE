import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

import { IconButton } from '../common/IconButton';

export type HeaderVariant = 'back' | 'close';

interface HeaderProps extends Omit<ComponentProps<'header'>, 'children'> {
  /** 이전 화면으로 가면 `back`, 흐름을 닫으면 `close` */
  variant?: HeaderVariant;
  onLeave: () => void;
  /** 넘기면 오른쪽에 메뉴 버튼이 나온다. */
  onMenuOpen?: () => void;
}

export function Header({ variant = 'back', onLeave, onMenuOpen, className, ...props }: HeaderProps) {
  const isBack = variant === 'back';

  return (
    <header {...props} className={cn('flex w-full justify-between px-4 pt-4', className)}>
      <IconButton icon={isBack ? 'back' : 'closeLeft'} aria-label={isBack ? '뒤로' : '닫기'} onClick={onLeave} />
      {onMenuOpen && <IconButton icon="menu" aria-label="메뉴 열기" onClick={onMenuOpen} />}
    </header>
  );
}
