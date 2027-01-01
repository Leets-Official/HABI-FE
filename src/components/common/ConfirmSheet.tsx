import { AlertDialog } from '@base-ui/react/alert-dialog';
import { useRef, type ReactElement, type ReactNode } from 'react';

import { Button } from './Button';

interface ConfirmSheetProps {
  trigger: ReactElement;
  title: string;
  description: ReactNode;
  cancelLabel: string;
  confirmLabel: string;
  onConfirm: () => void;
}

export function ConfirmSheet({ trigger, title, description, cancelLabel, confirmLabel, onConfirm }: ConfirmSheetProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={trigger} />
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-dim" />
        <AlertDialog.Popup
          initialFocus={cancelRef}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-dvh max-w-[390px] overflow-y-auto rounded-t-lg bg-background px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] outline-none"
        >
          <div aria-hidden="true" className="flex h-6 justify-center pt-2">
            <div className="h-1 w-12 rounded-full bg-border" />
          </div>
          <AlertDialog.Title className="mt-6 type-title-20 wrap-anywhere text-foreground">{title}</AlertDialog.Title>
          <AlertDialog.Description className="mt-2 type-body-14 wrap-anywhere text-muted-foreground">
            {description}
          </AlertDialog.Description>
          <div className="mt-6 grid grid-cols-2 gap-2 [&>button]:h-auto [&>button]:min-h-14 [&>button]:py-2 [&>button]:wrap-anywhere [&>button]:whitespace-normal">
            <AlertDialog.Close render={<Button ref={cancelRef} variant="secondary" size="lg" />}>
              {cancelLabel}
            </AlertDialog.Close>
            <AlertDialog.Close render={<Button size="lg" />} onClick={onConfirm}>
              {confirmLabel}
            </AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
