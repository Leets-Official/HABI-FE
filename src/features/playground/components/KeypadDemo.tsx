import { useState } from 'react';

import { Keypad } from '~/components';

export function KeypadDemo() {
  const [digits, setDigits] = useState('');

  return (
    <>
      <output aria-label="입력한 숫자" className="rounded-lg bg-surface p-4 type-title-24 break-all">
        {digits || '숫자를 눌러 보세요'}
      </output>
      <Keypad
        onDigit={(digit) => setDigits((current) => current + digit)}
        onDelete={() => setDigits((current) => current.slice(0, -1))}
      />
    </>
  );
}
