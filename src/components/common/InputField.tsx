import { CircleAlert } from 'lucide-react';
import { type ComponentProps, useId } from 'react';

import { cn } from '~/lib/utils';

interface InputFieldProps extends Omit<ComponentProps<'input'>, 'type' | 'children'> {
  label: string;
  error?: string;
}

export function InputField({
  label,
  error,
  id,
  className,
  'aria-describedby': describedBy,
  ...props
}: InputFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${generatedId}-error`;

  return (
    <div className={cn('flex min-w-0 flex-col gap-2 text-foreground', className)}>
      <label htmlFor={inputId} className="type-label-14">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type="text"
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={error ? [describedBy, errorId].filter(Boolean).join(' ') : describedBy}
        className="w-full rounded-lg bg-surface p-4 type-body-16 outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring aria-invalid:bg-destructive-soft"
      />
      {error && (
        <p id={errorId} role="alert" className="flex items-start gap-2 type-body-14 break-words text-destructive">
          <CircleAlert aria-hidden="true" className="size-6 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
