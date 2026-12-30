import axios from 'axios';

import { parseEnv } from '~/lib/env';

// 서버에서는 여러 사용자가 같은 instance를 쓰므로 사용자별 쿠키나 토큰을 저장하지 않는다.
export const api = axios.create({
  baseURL: parseEnv(import.meta.env).VITE_API_BASE_URL,
});
