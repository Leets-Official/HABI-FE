import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';

import { Keypad } from './Keypad';

it('숫자를 누른 순서대로 0과 반복 입력까지 전달한다', async () => {
  const user = userEvent.setup();
  const onDigit = vi.fn();
  render(<Keypad onDigit={onDigit} onDelete={vi.fn()} />);

  const digits = '012345678900'.split('');
  for (const digit of digits) {
    await user.click(screen.getByRole('button', { name: digit }));
  }
  expect(onDigit.mock.calls.flat()).toEqual(digits);
});

it('지우기를 누르면 삭제만 요청하고 폼을 제출하지 않는다', async () => {
  const user = userEvent.setup();
  const onDigit = vi.fn();
  const onDelete = vi.fn();
  const onSubmit = vi.fn();
  render(
    <form onSubmit={onSubmit}>
      <Keypad onDigit={onDigit} onDelete={onDelete} />
    </form>,
  );

  await user.click(screen.getByRole('button', { name: '지우기' }));
  expect(onDelete).toHaveBeenCalledTimes(1);
  expect(onDigit).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
});
