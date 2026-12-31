import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, it } from 'vitest';

import { BirthDateInput } from './BirthDateInput';

function DateForm() {
  const [value, setValue] = useState({ year: '', month: '', day: '' });
  return <BirthDateInput value={value} onChange={setValue} />;
}

it('연도는 숫자 네 자리까지만 입력된다', async () => {
  const user = userEvent.setup();
  render(<DateForm />);
  const year = screen.getByRole('textbox', { name: '년' });
  await user.type(year, 'a12345');
  expect(year).toHaveValue('1234');
});

it('연도에 문자와 숫자를 붙여 넣으면 숫자만 앞에서 네 자리까지 남는다', async () => {
  const user = userEvent.setup();
  render(<DateForm />);
  const year = screen.getByRole('textbox', { name: '년' });
  await user.click(year);
  await user.paste('a2000');
  expect(year).toHaveValue('2000');
});

it('네 자리가 찬 연도 중간에 숫자를 입력해도 기존 값이 유지된다', async () => {
  const user = userEvent.setup();
  render(<DateForm />);
  const year = screen.getByRole('textbox', { name: '년' });
  await user.type(year, '1998');
  (year as HTMLInputElement).setSelectionRange(1, 1);
  await user.keyboard('5');
  expect(year).toHaveValue('1998');
});

it('붙여넣기는 선택한 자리만 바꾸고 뒤쪽 숫자를 유지한다', async () => {
  const user = userEvent.setup();
  render(<DateForm />);
  const year = screen.getByRole('textbox', { name: '년' });
  await user.type(year, '1234');
  (year as HTMLInputElement).setSelectionRange(1, 2);
  await user.paste('a56');
  expect(year).toHaveValue('1534');
});

it('월을 고쳐도 일에 입력한 숫자가 유지된다', async () => {
  const user = userEvent.setup();
  render(<DateForm />);
  const day = screen.getByRole('textbox', { name: '일' });
  await user.type(day, '123');
  await user.type(screen.getByRole('textbox', { name: '월' }), '9');
  expect(day).toHaveValue('12');
});
