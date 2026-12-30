import { expect, test } from 'vitest';

import { parseEnv } from './env';

test('올바른 API 주소를 읽는다', () => {
  const env = { VITE_API_BASE_URL: 'https://api.example.com' };
  expect(parseEnv(env)).toEqual(env);
});

test('API 주소가 없거나 잘못되면 오류를 낸다', () => {
  expect(() => parseEnv({})).toThrow();
  expect(() => parseEnv({ VITE_API_BASE_URL: 'api' })).toThrow();
});
