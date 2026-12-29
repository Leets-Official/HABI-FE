import { QueryClient } from "@tanstack/react-query";

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // SSR 직후 브라우저에서 같은 요청을 바로 반복하지 않게 한다.
        staleTime: 60 * 1000,
        retry: 1,
      },
    },
  });
}
