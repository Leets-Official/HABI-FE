import { useState } from 'react';

import { SelectButton } from '~/components';

export function SelectButtonDemo() {
  const [calendar, setCalendar] = useState('양력');

  return (
    <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
      <h2 className="type-title-20">SelectButton</h2>
      <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
        둘 중 하나를 고르는 버튼입니다. 고른 쪽은 색과 체크를 함께 씁니다.
      </p>
      <div role="group" aria-label="달력 종류" className="grid grid-cols-2 gap-2">
        {['양력', '음력'].map((option) => (
          <SelectButton key={option} isSelected={calendar === option} onClick={() => setCalendar(option)}>
            {option}
          </SelectButton>
        ))}
      </div>
    </section>
  );
}
