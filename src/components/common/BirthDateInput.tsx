import { type ClipboardEvent, useId } from 'react';

import { cn } from '~/lib/utils';

const DATE_FIELDS = [
  { name: 'year', label: '년', length: 4 },
  { name: 'month', label: '월', length: 2 },
  { name: 'day', label: '일', length: 2 },
] as const;

type DateField = (typeof DATE_FIELDS)[number]['name'];
export type BirthDate = Record<DateField, string>;

interface BirthDateInputProps {
  value: BirthDate;
  onChange: (value: BirthDate) => void;
}

// 선택 영역이 문자로 덮어써지기 전에 키보드와 모바일의 입력을 차단한다.
function preventNonDigitInput(event: InputEvent) {
  if (event.data && /\D/.test(event.data)) event.preventDefault();
}

function registerDigitInput(input: HTMLInputElement | null) {
  if (!input) return;
  input.addEventListener('beforeinput', preventNonDigitInput);
  return () => input.removeEventListener('beforeinput', preventNonDigitInput);
}

export function BirthDateInput({ value, onChange }: BirthDateInputProps) {
  const id = useId();

  function handleChange(name: DateField, input: HTMLInputElement) {
    if (/\D/.test(input.value)) return;
    onChange({ ...value, [name]: input.value.slice(0, input.maxLength) });
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const input = event.currentTarget;
    const { selectionStart, selectionEnd } = input;
    if (selectionStart === null || selectionEnd === null) return;

    const available = input.maxLength - input.value.length + (selectionEnd - selectionStart);
    if (available <= 0) return;

    const digits = event.clipboardData.getData('text/plain').replace(/\D/g, '').slice(0, available);
    if (!digits) return;

    input.setRangeText(digits, selectionStart, selectionEnd, 'end');
    // setRangeText는 input 이벤트를 발생시키지 않아 React가 이후의 전체 삭제를 놓칠 수 있다.
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  return (
    <fieldset className="flex w-32 flex-col gap-4">
      <legend className="sr-only">생년월일</legend>
      {DATE_FIELDS.map(({ name, label, length }) => (
        <label key={name} htmlFor={`${id}-${name}`} className="flex min-h-12 items-end gap-2">
          <input
            id={`${id}-${name}`}
            type="text"
            inputMode="numeric"
            size={Math.max(1, value[name].length)}
            value={value[name]}
            maxLength={length}
            ref={registerDigitInput}
            onChange={(event) => handleChange(name, event.currentTarget)}
            onPaste={handlePaste}
            className={cn(
              '[field-sizing:content] min-w-[1ch] type-display-32 text-foreground',
              name === 'day' && 'text-picture-point',
            )}
          />
          <span className="type-body-16 text-muted-foreground">{label}</span>
        </label>
      ))}
    </fieldset>
  );
}
