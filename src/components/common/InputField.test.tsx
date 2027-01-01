import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';

import { InputField } from './InputField';

it('라벨을 눌러 해당 입력칸에 글자를 쓰고 지울 수 있다', async () => {
  const user = userEvent.setup();
  render(<InputField label="별명" />);
  const input = screen.getByRole('textbox', { name: '별명' });

  await user.click(screen.getByText('별명'));
  await user.keyboard('abc{Backspace}');
  expect(input).toHaveValue('ab');
});

it('오류 안내가 해당 입력칸에만 연결된다', () => {
  render(
    <>
      <InputField label="닉네임" />
      <InputField label="별명" error="입력 오류" />
    </>,
  );
  const input = screen.getByRole('textbox', { name: '별명' });
  expect(input).toBeInvalid();
  expect(input).toHaveAccessibleDescription('입력 오류');
  expect(screen.getByRole('textbox', { name: '닉네임' })).not.toHaveAccessibleDescription();
});

it('오류가 해소되면 안내 문구와 오류 상태가 사라진다', () => {
  const { rerender } = render(<InputField label="별명" error="입력 오류" />);
  rerender(<InputField label="별명" />);
  expect(screen.getByRole('textbox', { name: '별명' })).toBeValid();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
