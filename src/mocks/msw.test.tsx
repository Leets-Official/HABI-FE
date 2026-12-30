import { QueryClientProvider, useQuery } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { expect, test } from 'vitest';

import { createQueryClient } from '~/lib/query-client';

import { server } from './node';

const URL = 'https://api.example.com/ping';

function Ping() {
  const { data } = useQuery({
    queryKey: ['ping'],
    queryFn: async () => (await fetch(URL)).json() as Promise<{ ok: string }>,
  });
  return <p>{data?.ok ?? '로딩'}</p>;
}

test('TanStack Query 요청이 MSW 가상 응답을 받는다', async () => {
  server.use(http.get(URL, () => HttpResponse.json({ ok: '성공' })));

  render(
    <QueryClientProvider client={createQueryClient()}>
      <Ping />
    </QueryClientProvider>,
  );

  expect(await screen.findByText('성공')).toBeInTheDocument();
});
