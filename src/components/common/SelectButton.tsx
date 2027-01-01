import { Check } from 'lucide-react';
import type { ComponentProps } from 'react';

import { Button } from './Button';

interface SelectButtonProps extends Omit<
  ComponentProps<typeof Button>,
  'children' | 'type' | 'variant' | 'aria-pressed'
> {
  children: string;
  isSelected: boolean;
}

export function SelectButton({ children, isSelected, ...props }: SelectButtonProps) {
  return (
    <Button {...props} type="button" variant={isSelected ? 'secondary' : 'neutral'} aria-pressed={isSelected}>
      {isSelected && <Check aria-hidden="true" />}
      {children}
    </Button>
  );
}
