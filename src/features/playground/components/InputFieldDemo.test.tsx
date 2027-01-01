import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';

import { InputFieldDemo } from './InputFieldDemo';

it.each(['', '   '])('빈 값이나 공백만 입력하면 다음을 눌렀을 때 처음 오류가 나타난다 (%j)', async (value) => {
  const user = userEvent.setup();
  render(<InputFieldDemo />);
  const input = screen.getByRole('textbox', { name: '닉네임' });
  await user.click(input);
  if (value) await user.keyboard(value);
  await user.tab();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: '다음' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('닉네임을 입력해 주세요');
});

it('오류가 표시된 뒤 글자를 입력하면 다시 제출하지 않아도 오류가 사라진다', async () => {
  const user = userEvent.setup();
  render(<InputFieldDemo />);
  await user.click(screen.getByRole('button', { name: '다음' }));
  await screen.findByRole('alert');
  await user.type(screen.getByRole('textbox', { name: '닉네임' }), 'abc');
  await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
});
