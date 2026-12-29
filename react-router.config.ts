import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src/app",
  // 초대 링크별 미리보기 메타 태그를 서버에서 만들기 위해 SSR을 켠다.
  ssr: true,
} satisfies Config;
