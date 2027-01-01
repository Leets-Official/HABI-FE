import { cn } from '~/lib/utils';

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'] as const;

export type KeypadDigit = (typeof DIGITS)[number];

interface KeypadProps {
  onDigit: (digit: KeypadDigit) => void;
  onDelete: () => void;
}

interface KeypadButtonProps {
  digit?: KeypadDigit;
  onClick: () => void;
}

function KeypadButton({ digit, onClick }: KeypadButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'h-14 rounded-lg text-foreground outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-surface',
        digit ? 'type-title-20' : 'type-label-14',
        digit === '0' && 'col-start-2',
      )}
      onClick={onClick}
    >
      {digit ?? '지우기'}
    </button>
  );
}

export function Keypad({ onDigit, onDelete }: KeypadProps) {
  return (
    <div role="group" aria-label="숫자 키패드" className="grid w-full grid-cols-3">
      {DIGITS.map((digit) => (
        <KeypadButton key={digit} digit={digit} onClick={() => onDigit(digit)} />
      ))}
      <KeypadButton onClick={onDelete} />
    </div>
  );
}
