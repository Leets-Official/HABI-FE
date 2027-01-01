import { Check } from 'lucide-react';

import { Button } from './Button';

interface SelectButtonProps {
  children: string;
  isSelected: boolean;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export function SelectButton({ children, isSelected, onClick, disabled, className }: SelectButtonProps) {
  return (
    <Button
      type="button"
      variant={isSelected ? 'secondary' : 'neutral'}
      aria-pressed={isSelected}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {isSelected && <Check aria-hidden="true" />}
      {children}
    </Button>
  );
}
