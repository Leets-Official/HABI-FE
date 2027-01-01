import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { expect, it } from 'vitest';

import { SelectButton } from './SelectButton';

it('선택 버튼에 연결한 설명을 보조 기술로 읽을 수 있다', () => {
  render(
    <>
      <p id="calendar-help">달력 종류를 선택해 주세요.</p>
      <SelectButton isSelected={false} aria-describedby="calendar-help">
        양력
      </SelectButton>
    </>,
  );

  expect(screen.getByRole('button', { name: '양력' })).toHaveAccessibleDescription('달력 종류를 선택해 주세요.');
});

it('부모에서 ref로 선택 버튼에 초점을 옮길 수 있다', () => {
  const ref = createRef<HTMLButtonElement>();
  render(
    <SelectButton ref={ref} isSelected>
      음력
    </SelectButton>,
  );

  ref.current?.focus();
  expect(screen.getByRole('button', { name: '음력', pressed: true })).toHaveFocus();
});
