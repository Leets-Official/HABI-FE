import { z } from 'zod';

export const nicknameSchema = z.object({
  nickname: z.string().trim().min(1, '닉네임을 입력해 주세요'),
});
