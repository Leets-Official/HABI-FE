import { act, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { useToast } from './use-toast';

afterEach(() => {
  vi.useRealTimers();
});

it('같은 알림을 다시 띄우면 마지막 요청부터 표시 시간을 센다', () => {
  vi.useFakeTimers();
  const { result } = renderHook(() => useToast(3000));

  act(() => result.current.showToast('저장 요청을 보냈어요.'));
  act(() => vi.advanceTimersByTime(2000));
  act(() => result.current.showToast('저장 요청을 보냈어요.'));
  act(() => vi.advanceTimersByTime(1000));
  expect(result.current.message).toBe('저장 요청을 보냈어요.');

  act(() => vi.advanceTimersByTime(2000));
  expect(result.current.message).toBe('');
});
