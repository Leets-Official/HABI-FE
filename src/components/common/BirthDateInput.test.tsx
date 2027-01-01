import { fireEvent, render, screen } from '@testing-library/react';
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

it.each(['년', '월', '일'])('%s에 붙여 넣고 모두 지운 뒤 다른 칸을 입력해도 빈칸이 유지된다', async (name) => {
  const user = userEvent.setup();
  render(<DateForm />);
  const field = screen.getByRole('textbox', { name });
  const digits = name === '년' ? '1234' : '12';
  await user.click(field);
  await user.paste(digits);
  expect(field).toHaveValue(digits);

  await user.keyboard('{Control>}a{/Control}{Backspace}');
  expect(field).toHaveValue('');
  const otherField = screen.getByRole('textbox', { name: name === '월' ? '일' : '월' });
  await user.type(otherField, '9');
  expect(otherField).toHaveValue('9');
  expect(field).toHaveValue('');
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

it('선택한 숫자 위에 문자를 입력해도 기존 숫자가 지워지지 않는다', async () => {
  const user = userEvent.setup();
  render(<DateForm />);
  const year = screen.getByRole<HTMLInputElement>('textbox', { name: '년' });
  await user.type(year, '1234');
  year.setSelectionRange(1, 2);
  await user.keyboard('a');
  expect(year).toHaveValue('1234');
  await user.keyboard('5');
  expect(year).toHaveValue('1534');
});

it('중간에서 문자를 입력해도 다음 숫자가 원래 커서 위치에 들어간다', async () => {
  const user = userEvent.setup();
  render(<DateForm />);
  const year = screen.getByRole<HTMLInputElement>('textbox', { name: '년' });
  await user.type(year, '14');
  year.setSelectionRange(1, 1);
  await user.keyboard('a2');
  expect(year).toHaveValue('124');
});

it('브라우저가 자릿수 제한보다 긴 값을 전달해도 각 칸의 최대 길이를 지킨다', () => {
  render(<DateForm />);
  const month = screen.getByRole('textbox', { name: '월' });
  fireEvent.input(month, { target: { value: '123' } });
  expect(month).toHaveValue('12');
});

it('월을 고쳐도 일에 입력한 숫자가 유지된다', async () => {
  const user = userEvent.setup();
  render(<DateForm />);
  const day = screen.getByRole('textbox', { name: '일' });
  await user.type(day, '123');
  await user.type(screen.getByRole('textbox', { name: '월' }), '9');
  expect(day).toHaveValue('12');
});
