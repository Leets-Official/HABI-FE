import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  optimizeDeps: {
    // 첫 접속 때 의존성을 뒤늦게 찾아 504가 나지 않도록 시작할 때 미리 찾는다.
    entries: [
      "src/app/entry.client.tsx",
      "src/app/root.tsx",
      "src/app/routes/**/*.tsx",
    ],
  },
});
