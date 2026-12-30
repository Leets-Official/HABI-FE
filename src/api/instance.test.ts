import { http, HttpResponse } from 'msw';
import { expect, test } from 'vitest';

import { server } from '~/mocks/node';

import { api } from './instance';

test('환경 변수의 API 주소로 요청하고 응답을 받는다', async () => {
  server.use(http.get('https://api.example.com/ping', () => HttpResponse.json({ ok: true })));

  // 테스트 페이지와 API의 주소가 같아 요청만으로는 baseURL이 빠진 것을 알 수 없다.
  expect(api.getUri({ url: '/ping' })).toBe('https://api.example.com/ping');

  const { data } = await api.get('/ping');

  expect(data).toEqual({ ok: true });
});
