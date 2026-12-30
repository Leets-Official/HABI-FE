import { http, HttpResponse } from 'msw';
import { expect, test } from 'vitest';

import { server } from '~/mocks/node';

import { api } from './instance';

test('환경 변수의 API 주소로 요청하고 응답을 받는다', async () => {
  server.use(http.get('https://api.example.com/ping', () => HttpResponse.json({ ok: true })));

  const { data } = await api.get('/ping');

  expect(data).toEqual({ ok: true });
});
