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

export function BirthDateInput({ value, onChange }: BirthDateInputProps) {
  const id = useId();

  function handleChange(name: DateField, input: string) {
    const digits = input.replace(/\D/g, '');
    onChange({ ...value, [name]: digits });
  }

  function handlePaste(name: DateField, event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const input = event.currentTarget;
    const { selectionStart, selectionEnd } = input;
    if (selectionStart === null || selectionEnd === null) return;

    const available = input.maxLength - input.value.length + (selectionEnd - selectionStart);
    if (available <= 0) return;

    const digits = event.clipboardData.getData('text/plain').replace(/\D/g, '').slice(0, available);
    if (!digits) return;

    input.setRangeText(digits, selectionStart, selectionEnd, 'end');
    onChange({ ...value, [name]: input.value });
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
            onChange={(event) => handleChange(name, event.currentTarget.value)}
            onPaste={(event) => handlePaste(name, event)}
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
