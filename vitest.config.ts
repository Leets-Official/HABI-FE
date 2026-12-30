import { defineConfig } from 'vitest/config';

const API_BASE_URL = 'https://api.example.com';

// 테스트에서는 React Router의 Vite 플러그인을 쓰지 않으므로 설정을 분리한다.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    // axios가 쓰는 XHR은 jsdom에서 CORS 검사를 받으므로 페이지와 API의 주소를 맞춘다.
    environmentOptions: { jsdom: { url: API_BASE_URL } },
    env: { VITE_API_BASE_URL: API_BASE_URL },
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./test/setup.ts'],
  },
});
