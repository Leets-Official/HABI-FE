import { defineConfig } from "vitest/config";

// 테스트에서는 React Router의 Vite 플러그인을 쓰지 않으므로 설정을 분리한다.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    include: ["src/app/**/*.test.{ts,tsx}"],
    setupFiles: ["./test/setup.ts"],
  },
});
